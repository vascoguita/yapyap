import { readFile } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import {
  createServer as createTcpServer,
  type AddressInfo,
  type Server as NetServer,
} from 'node:net';
import { extname, join, normalize, sep } from 'node:path';

const ROOT = join(import.meta.dirname, '..', 'test', 'fake-whatsapp');
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.mp4': 'video/mp4',
  '.ogg': 'audio/ogg',
  '.png': 'image/png',
};

export interface FakeWhatsApp {
  readonly origin: string;
  close(): Promise<void>;
}

function resolvePath(url: string | undefined, home: string): string | undefined {
  const pathname = new URL(url ?? '/', 'http://127.0.0.1').pathname;
  // WhatsApp Web serves the app on its chat-link route too.
  const app = pathname === '/' || pathname === '/send';
  const file = normalize(join(ROOT, app ? home : pathname));
  return file.startsWith(ROOT + sep) ? file : undefined;
}

async function stop(server: NetServer): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });
  });
}

/** `home` is the page served at `/`, so tests can stage WhatsApp's failure modes. */
export async function startFakeWhatsApp(home = 'index.html'): Promise<FakeWhatsApp> {
  const server: Server = createServer((request, response) => {
    // Lets tests check what WhatsApp would see: the user agent and client hints.
    if (request.url === '/__headers') {
      response
        .writeHead(200, { 'content-type': 'application/json' })
        .end(JSON.stringify(request.headers));
      return;
    }
    // An attachment whose server-suggested name tests choose, hostile or not.
    const url = new URL(request.url ?? '/', 'http://127.0.0.1');
    if (url.pathname === '/__download') {
      const name = url.searchParams.get('name') ?? 'file.bin';
      response
        .writeHead(200, {
          'content-type': 'application/octet-stream',
          'content-disposition': `attachment; filename*=UTF-8''${encodeURIComponent(name)}`,
        })
        .end('attachment body');
      return;
    }
    const file = resolvePath(request.url, home);
    if (file === undefined) {
      response.writeHead(404).end();
      return;
    }
    readFile(file).then(
      (body) =>
        response
          .writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
          .end(body),
      () => response.writeHead(404).end(),
    );
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  return {
    origin: `http://127.0.0.1:${String(port)}`,
    close: () => stop(server),
  };
}

/**
 * A WhatsApp that cannot be reached: every connection is reset before a byte
 * is read. A closed port would do on Linux and macOS, but Windows retries a
 * refused connection, and on a busy runner the load took 10 s or more to fail,
 * past the test's wait (#791). A reset fails it at once on every system.
 */
export async function startUnreachableWhatsApp(): Promise<FakeWhatsApp> {
  const server = createTcpServer((socket) => {
    socket.resetAndDestroy();
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  return {
    origin: `http://127.0.0.1:${String(port)}`,
    close: () => stop(server),
  };
}
