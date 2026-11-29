// Single source of truth for legacy Google Search Console redirect URLs
// and the static stub contract. Consumed by generate-static-redirects.mjs
// (writes the stubs) and verify-export.mjs (asserts stubs and destinations).

export const siteUrl = 'https://www.gateremotesource.com';
export const outputDir = process.cwd() + '/out';

export function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function toAbsoluteUrl(destinationPath) {
  return new URL(destinationPath, siteUrl).toString();
}

// GitHub Pages serves these stubs with HTTP 200. The refresh plus
// location.replace is the redirect, so the check has to look at the target
// rather than a status code.
export function redirectStubPointsAt(html, destinationUrl) {
  const escaped = escapeHtml(destinationUrl);
  return typeof html === 'string'
    && html.includes(`http-equiv="refresh" content="0; url=${escaped}"`)
    && html.includes(`rel="canonical" href="${escaped}"`)
    && html.includes(`window.location.replace(${JSON.stringify(destinationUrl)})`);
}

export const supportedLocales = new Set(['en', 'it', 'pt', 'es', 'ru', 'fr']);

export const redirects = [
  ['/it/', '/it'],
  ['/pt/', '/pt'],
  ['/de/', '/en'],
  ['/it/blog/', '/it/blog'],
  ['/fr/blog/', '/fr/blog'],
  ['/es/oem/', '/es/oem-odm'],
  ['/fr/oem/', '/fr/oem-odm'],
  ['/de/oem/', '/en/oem-odm'],
  ['/oem.html', '/en/oem-odm'],
  ['/catalog/', '/en/request-catalog'],
  ['/es/catalog/', '/es/request-catalog'],
  ['/de/catalog/', '/en/request-catalog'],
  ['/catalog.html', '/en/request-catalog'],
  ['/about/', '/en#contact'],
  ['/de/about/', '/en#contact'],
  ['/es/about/', '/es#contact'],
  ['/fr/about/', '/fr#contact'],
  ['/it/about/', '/it#contact'],
  ['/pt/about/', '/pt#contact'],
  ['/ru/about/', '/ru#contact'],
  ['/about.html', '/en#contact'],
  ['/contact/', '/en#contact'],
  ['/de/contact/', '/en#contact'],
  ['/es/contact/', '/es#contact'],
  ['/fr/contact/', '/fr#contact'],
  ['/it/contact/', '/it#contact'],
  ['/pt/contact/', '/pt#contact'],
  ['/ru/contact/', '/ru#contact'],
  ['/contact.html', '/en#contact'],
  ['/blog', '/en/blog'],
  ['/blog.html', '/en/blog'],
  ['/compatibility-132', '/en/compatibility'],
  ['/compatibility-83', '/en/compatibility'],
  ['/de/blog/nice-came-hormann-compatibility-guide/', '/en/compatibility'],
  ['/blog-post-avoid-public-mold-trap-pcb-quality.html', '/en/blog/same-shell-hidden-downgrade-remote-manufacturing-quality'],
  ['/blog/rf-remote-control-concurrency-anti-collision-48', '/en/blog/rf-remote-control-concurrency-anti-collision'],
  ['/blog/wireless-receiver-controller-factory-testing-4', '/en/blog/wireless-receiver-controller-factory-testing'],
  ['/en/blog/led-bulbs-garage-door-remote-interference', '/en/blog/433mhz-remote-short-range-diagnostics'],
  ['/it/blog/led-bulbs-garage-door-remote-interference', '/en/blog/433mhz-remote-short-range-diagnostics'],
  ['/blog/how-to-identify-a-compatible-gate-remote', '/en/compatibility'],
  ['/en/blog/how-to-identify-a-compatible-gate-remote', '/en/compatibility'],
  ['/es/blog/how-to-identify-a-compatible-gate-remote', '/es/compatibility'],
  ['/fr/blog/how-to-identify-a-compatible-gate-remote', '/fr/compatibility'],
  ['/it/blog/how-to-identify-a-compatible-gate-remote', '/it/compatibility'],
  ['/pt/blog/how-to-identify-a-compatible-gate-remote', '/pt/compatibility'],
  ['/ru/blog/how-to-identify-a-compatible-gate-remote', '/ru/compatibility'],
  ['/blog/when-oem-remote-control-development-is-needed', '/en/oem-odm'],
  ['/en/blog/when-oem-remote-control-development-is-needed', '/en/oem-odm'],
  ['/es/blog/when-oem-remote-control-development-is-needed', '/es/oem-odm'],
  ['/fr/blog/when-oem-remote-control-development-is-needed', '/fr/oem-odm'],
  ['/it/blog/when-oem-remote-control-development-is-needed', '/it/oem-odm'],
  ['/pt/blog/when-oem-remote-control-development-is-needed', '/pt/oem-odm'],
  ['/ru/blog/when-oem-remote-control-development-is-needed', '/ru/oem-odm'],
  ['/blog/rolling-code-vs-fixed-code-remotes', '/en/blog/why-universal-remote-cannot-copy'],
  ['/en/blog/rolling-code-vs-fixed-code-remotes', '/en/blog/why-universal-remote-cannot-copy'],
  ['/es/blog/rolling-code-vs-fixed-code-remotes', '/en/blog/why-universal-remote-cannot-copy'],
  ['/fr/blog/rolling-code-vs-fixed-code-remotes', '/en/blog/why-universal-remote-cannot-copy'],
  ['/it/blog/rolling-code-vs-fixed-code-remotes', '/en/blog/why-universal-remote-cannot-copy'],
  ['/pt/blog/rolling-code-vs-fixed-code-remotes', '/en/blog/why-universal-remote-cannot-copy'],
  ['/ru/blog/rolling-code-vs-fixed-code-remotes', '/en/blog/why-universal-remote-cannot-copy'],
  ['/blog/what-buyers-should-send-before-rf-matching', '/en/request-catalog'],
  ['/en/blog/what-buyers-should-send-before-rf-matching', '/en/request-catalog'],
  ['/es/blog/what-buyers-should-send-before-rf-matching', '/es/request-catalog'],
  ['/fr/blog/what-buyers-should-send-before-rf-matching', '/fr/request-catalog'],
  ['/it/blog/what-buyers-should-send-before-rf-matching', '/it/request-catalog'],
  ['/pt/blog/what-buyers-should-send-before-rf-matching', '/pt/request-catalog'],
  ['/ru/blog/what-buyers-should-send-before-rf-matching', '/ru/request-catalog'],
];
