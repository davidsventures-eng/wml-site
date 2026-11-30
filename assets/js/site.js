/* Wonderfully Made Labs shared helpers */
(function () {
  var WML = window.WML = window.WML || {};

  // Saved on this device only (falls back to memory if storage is blocked)
  var mem = {};
  WML.store = {
    get: function (k, d) {
      try { var v = window.localStorage.getItem('wml:' + k); return v === null ? d : JSON.parse(v); }
      catch (e) { return Object.prototype.hasOwnProperty.call(mem, k) ? JSON.parse(mem[k]) : d; }
    },
    set: function (k, v) {
      mem[k] = JSON.stringify(v);
      try { window.localStorage.setItem('wml:' + k, mem[k]); } catch (e) {}
    }
  };

  WML.toast = function (msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(WML._tt);
    WML._tt = setTimeout(function () { t.classList.remove('show'); }, 2600);
  };

  WML.param = function (k) {
    try { return new URLSearchParams(location.search).get(k); } catch (e) { return null; }
  };

  WML.share = function (data) {
    if (navigator.share) {
      navigator.share(data).catch(function () {});
      return;
    }
    var text = (data.text ? data.text + ' ' : '') + (data.url || '');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { WML.toast('Link copied. Paste it in a text or email.'); },
        function () { WML.toast(text); });
    } else { WML.toast(text); }
  };

  // Lite YouTube embeds: thumbnail first, iframe on tap
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.video-lite');
    if (!b || b.dataset.loaded) return;
    var id = b.dataset.id;
    b.dataset.loaded = '1';
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = b.getAttribute('aria-label') || 'YouTube video';
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    b.appendChild(f);
  });

  // Share buttons: <button data-share data-title data-text data-url>
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-share]');
    if (!b) return;
    WML.share({ title: b.dataset.title || document.title, text: b.dataset.text || '', url: b.dataset.url || location.href });
  });
})();
