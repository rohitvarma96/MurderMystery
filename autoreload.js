// Lightweight auto-reload for local development.
// Polls a list of watched files every ~1s; reloads when their fingerprint changes.
//
// Why this exists: when you git-checkout / git-merge, the .css and .html files
// change on disk. Without this, you'd have to hit F5 every time. With it,
// the page reloads automatically and you see the new state.
//
// Gotchas handled:
//  - 404 is treated as a valid "absent" fingerprint (so adding/removing a
//    reveal file triggers a reload).
//  - cache: 'no-store' + ?t= query param to defeat HTTP cache.
//  - try/catch around fetch so transient errors don't kill the loop.
//  - Disabled when not running locally (be safe if this ever gets deployed).

(function () {
  const isLocal =
    location.protocol === 'file:' ||
    location.hostname === 'localhost' ||
    location.hostname === '127.0.0.1' ||
    location.hostname === '';
  if (!isLocal) return;

  const FILES = [
    'index.html',
    'style.css',
    'reveal-left.css',
    'reveal-right.css',
    'lab.js'
  ];
  const INTERVAL_MS = 1000;

  const fingerprints = new Map();
  let firstPass = true;

  async function fingerprint(url) {
    try {
      const res = await fetch(url + '?t=' + Date.now(), { cache: 'no-store' });
      // Hash by status + body length + a sample of the body. Good enough for our needs.
      const text = res.ok ? await res.text() : '';
      return res.status + '|' + text.length + '|' + text.slice(0, 64) + text.slice(-64);
    } catch (_e) {
      return 'ERR';
    }
  }

  async function tick() {
    let changed = false;
    for (const f of FILES) {
      const fp = await fingerprint(f);
      const prev = fingerprints.get(f);
      fingerprints.set(f, fp);
      if (prev !== undefined && prev !== fp) changed = true;
    }
    if (firstPass) {
      firstPass = false;
      console.log('[autoreload] watching', FILES.join(', '));
    } else if (changed) {
      console.log('[autoreload] change detected — reloading');
      location.reload();
    }
  }

  // Stagger the first run slightly so the page renders first.
  setTimeout(() => {
    tick();
    setInterval(tick, INTERVAL_MS);
  }, 300);
})();
