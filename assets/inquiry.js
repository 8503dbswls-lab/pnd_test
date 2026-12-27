/* Retain a catalog product's name when moving to telephone consultation. */
(function () {
  'use strict';
  const panel = document.querySelector('[data-inquiry-context]');
  if (!panel) return;
  const products = Object.freeze({
    'ahu': ['공기조화기 · AHU', 'Air Handling Unit · AHU'],
    'air-sterilizer': ['공기 살균기', 'Air Sterilizer'],
    'metal-detector': ['금속 검출기', 'Metal Detector'],
    'foreign-matter-extractor': ['이물질 흡입기', 'Foreign Matter Extractor'],
    'total-cleaning-system': ['위생관리구역 구성', 'Hygiene Zone Layout']
  });
  const key = new URLSearchParams(location.search).get('product');
  if (!Object.prototype.hasOwnProperty.call(products, key)) return;
  const label = panel.querySelector('[data-inquiry-product-name]');
  if (!label) return;
  label.textContent = products[key][document.documentElement.lang === 'en' ? 1 : 0];
  panel.hidden = false;
})();
