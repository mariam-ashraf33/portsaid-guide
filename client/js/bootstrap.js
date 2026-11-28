// bootstrap.js - load places from the API into window.allData, then load dependent scripts
(function () {
  var me = document.currentScript;
  var then = (me && me.getAttribute('data-then') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.body.appendChild(s);
    });
  }

  fetch('/api/places')
    .then(function (r) { if (!r.ok) throw new Error('places failed'); return r.json(); })
    .then(function (data) {
      window.allData = data;
      document.dispatchEvent(new Event('allDataReady'));
      return then.reduce(function (p, src) { return p.then(function () { return loadScript(src); }); }, Promise.resolve());
    })
    .catch(function (e) {
      console.error('تعذر تحميل البيانات من السيرفر', e);
      window.allData = {};
      document.dispatchEvent(new Event('allDataReady'));
    });
})();
