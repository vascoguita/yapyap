import { createServer } from 'node:net';
const listen = () => new Promise((resolve) => { const s = createServer(); s.listen(0, '127.0.0.1', () => resolve(s)); });
const close = (s) => new Promise((resolve) => s.close(resolve));
let same = 0;
const N = 3000;
for (let i = 0; i < N; i++) {
  const a = await listen(); const p = a.address().port; await close(a);
  const b = await listen(); const c = await listen();
  if (b.address().port === p || c.address().port === p) same++;
  await close(b); await close(c);
}
console.log(`[dbg] freed port handed out again within the next two listens: ${same}/${N}`);
