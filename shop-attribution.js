/* Carry approved campaign tags from a Tinman's landing page to its Square checkout links. */
(() => {
  'use strict';
  const input = new URLSearchParams(window.location.search);
  const source = input.get('utm_source');
  const approved = new Set(['tiktok', 'facebook', 'instagram', 'barbershop', 'qr', 'email']);
  if (!approved.has(source)) return;
  const tags = { utm_source: source };
  for (const key of ['utm_medium', 'utm_campaign']) {
    const value = input.get(key);
    if (value && /^[a-z0-9_-]{1,64}$/.test(value)) tags[key] = value;
  }
  for (const link of document.querySelectorAll('a[href]')) {
    const url = new URL(link.href, window.location.href);
    const internalShop = url.origin === window.location.origin && url.pathname === '/shop.html';
    const squareShop = url.origin === 'https://tinman-beard-care.square.site'
      && (url.pathname.startsWith('/product/') || url.pathname === '/s/shop');
    if (!internalShop && !squareShop) continue;
    for (const [key, value] of Object.entries(tags)) url.searchParams.set(key, value);
    link.href = url.href;
  }
})();
