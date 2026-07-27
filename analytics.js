// GoatCounter. No cookies and no personal data, so no consent banner is needed.
// Set GC_SITE to the subdomain you picked at goatcounter.com and analytics turn on.
// Left empty it does nothing at all: no script, no request, no console noise.
(function () {
  var GC_SITE = 'shashank-bhatotia';

  if (!GC_SITE) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GC_SITE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
