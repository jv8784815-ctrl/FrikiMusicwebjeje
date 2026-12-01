(function () {
  var sw = document.querySelector('[data-lang-switch]');
  if (!sw) return;
  var btn = sw.querySelector('.lang-btn');
  var menu = sw.querySelector('.lang-menu');
  function open(v) {
    sw.classList.toggle('is-open', v);
    btn.setAttribute('aria-expanded', v ? 'true' : 'false');
    if (v) { menu.hidden = false; }
    else { setTimeout(function () { if (!sw.classList.contains('is-open')) menu.hidden = true; }, 200); }
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    open(!sw.classList.contains('is-open'));
  });
  document.addEventListener('click', function (e) { if (!sw.contains(e.target)) open(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sw.classList.contains('is-open')) { open(false); btn.focus(); }
  });
})();
