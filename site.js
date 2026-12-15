// Language: English / Arabic. Remembers the choice; Arabic phones start in Arabic.
(function () {
  var html = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var lang = saved || ((navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en');
  function apply(l) {
    html.setAttribute('data-lang', l);
    html.setAttribute('lang', l);
    html.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
  }
  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.lang-btn');
    if (btn) btn.addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      apply(lang);
      try { localStorage.setItem('lang', lang); } catch (e) {}
    });

    // Tap a gallery picture to see it big.
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<img alt="">';
    document.body.appendChild(box);
    box.addEventListener('click', function () { box.classList.remove('open'); });
    document.querySelectorAll('.gallery img').forEach(function (img) {
      img.addEventListener('click', function () {
        box.querySelector('img').src = img.src;
        box.classList.add('open');
      });
    });

    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  });
})();
