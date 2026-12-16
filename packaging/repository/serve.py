"""Serves the package site for test.sh the way Cloudflare Pages does (#866).

Pages applies the site's `_redirects` before its own files, and answers an
unknown path with 404, so the test reaches the packages and the large Flatpak
objects through the same redirects users do. Each `--mount PREFIX=DIR` serves
another folder under PREFIX, standing in for GitHub Releases.

Usage: python3 -I serve.py <port> <site directory> [--mount PREFIX=DIR]...
"""

import argparse
import functools
import http.server
import os
import re
import urllib.parse

# Where a mounted file is served after its redirect, as GitHub's storage does.
ASSET = "/asset"


def parse_rules(site):
    """The `_redirects` rules as (pattern, target) pairs, in file order."""
    rules = []
    try:
        with open(os.path.join(site, "_redirects"), encoding="utf-8") as lines:
            for line in lines:
                fields = line.split()
                if len(fields) < 2 or fields[0].startswith("#"):
                    continue
                source, target = fields[0], fields[1]
                pattern = "^" + re.sub(r":(\w+)", r"(?P<\1>[^/]+)", re.escape(source)) + "$"
                rules.append((re.compile(pattern), target))
    except FileNotFoundError:
        pass
    return rules


def redirect_for(site, path):
    """Where Pages would send `path`, or None."""
    for pattern, target in parse_rules(site):
        match = pattern.match(path)
        if match:
            for name, value in match.groupdict().items():
                target = target.replace(f":{name}", value)
            return target
    return None


class Handler(http.server.SimpleHTTPRequestHandler):
    site = "."
    mounts = {}

    def log_message(self, *args):
        # Quiet: test.sh prints its own results, and a line per request
        # would bury them.
        return

    def translate_path(self, path):
        clean = urllib.parse.unquote(path.split("?", 1)[0].split("#", 1)[0])
        for prefix, folder in self.mounts.items():
            if clean.startswith(prefix + "/"):
                clean = clean.removesuffix(ASSET)
                parts = [part for part in clean[len(prefix):].split("/") if part not in ("", ".", "..")]
                return os.path.join(folder, *parts)
        return super().translate_path(path)

    def send_head(self):
        target = redirect_for(self.site, self.path.split("?", 1)[0])
        # GitHub sends a release download on to a storage URL that does not
        # end in the file name. pacman then asks the site, which holds the
        # signatures, for the package's signature, rather than the end of
        # the redirects.
        clean = self.path.split("?", 1)[0]
        if (
            target is None
            and not clean.endswith(ASSET)
            and any(clean.startswith(prefix + "/") for prefix in self.mounts)
        ):
            target = clean + ASSET
        if target is not None:
            self.send_response(302)
            self.send_header("Location", target)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None
        return super().send_head()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("port", type=int)
    parser.add_argument("site")
    parser.add_argument("--mount", action="append", default=[])
    args = parser.parse_args()
    Handler.site = os.path.realpath(args.site)
    Handler.mounts = {
        prefix.rstrip("/"): os.path.realpath(folder)
        for prefix, folder in (mount.split("=", 1) for mount in args.mount)
    }
    # No chdir: test.sh replaces the site folder on every publish.
    handler = functools.partial(Handler, directory=Handler.site)
    http.server.ThreadingHTTPServer(("127.0.0.1", args.port), handler).serve_forever()


if __name__ == "__main__":
    main()
