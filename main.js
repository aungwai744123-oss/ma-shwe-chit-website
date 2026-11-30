(function () {
  var C = window.CONTACT || CONTACT;
  var icons = {
    phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>',
    viber: '<path d="M11.4 2C6.9 2.1 3.2 3.6 3 9.6c-.1 3.5.3 6.4 2.8 7.9v3.3c0 .6.7.9 1.1.5l2.4-2.5c.7.1 1.5.1 2.3.1 5.9-.1 8.3-2.3 8.4-8.1.1-6.2-3-8.9-8.6-8.8zm4.3 12.4c-.4.6-1.1 1.2-1.9 1.1-2.9-.6-5.9-3.4-6.8-6.4-.2-.8.5-1.5 1.1-1.9.5-.3 1 0 1.2.4l.8 1.3c.2.4.1.9-.3 1.1l-.4.3c.4 1.4 1.6 2.6 3 3.1l.3-.4c.3-.4.7-.5 1.1-.3l1.3.8c.5.3.8.6.6.9z"/>',
    telegram: '<path d="M21.5 4.1 2.9 11.3c-1.3.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.8-1.4-1.4zM8.6 14l9.2-5.8c.4-.3.8-.1.5.2l-7.6 6.9-.3 3.2z"/>',
    tiktok: '<path d="M16.6 3c.4 2.3 1.8 3.8 4.1 4v3.1c-1.5 0-2.9-.4-4.1-1.2v6.4c0 3.6-2.7 5.7-5.6 5.7A5.6 5.6 0 0 1 5.4 15c0-3.4 3-5.9 6.5-5.4v3.2c-1.6-.4-3.3.6-3.3 2.3 0 1.4 1.1 2.4 2.4 2.4 1.4 0 2.4-1 2.4-2.7V3z"/>',
    kakao: '<path d="M12 3.5c-5 0-9 3.1-9 7 0 2.5 1.7 4.7 4.2 6l-.9 3.4c-.1.3.3.6.6.4l4-2.6h1.1c5 0 9-3.1 9-7s-4-7.2-9-7.2z"/>',
    facebook: '<path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/>'
  };
  function svg(n) { return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">' + icons[n] + '</svg>'; }

  var items = [];
  if (C.phone) items.push({ k: 'phone', title: 'ဖုန်းခေါ်ရန်', sub: C.phoneLabel || C.phone, href: 'tel:' + C.phone });
  if (C.viber) items.push({ k: 'viber', title: 'Viber', sub: 'Viber ဖြင့် စာပို့ရန်', href: 'viber://chat?number=' + encodeURIComponent(C.viber) });
  if (C.telegram) items.push({ k: 'telegram', title: 'Telegram', sub: '@' + C.telegram.replace(/^@/, ''), href: 'https://t.me/' + C.telegram.replace(/^@/, ''), ext: true });
  if (C.kakao) items.push({ k: 'kakao', title: 'KakaoTalk', sub: 'ID: ' + C.kakao + ' · နှိပ်၍ copy ယူပါ', copy: C.kakao });
  if (C.tiktok) items.push({ k: 'tiktok', title: 'TikTok', sub: '@ma_shwe_chit_', href: C.tiktok, ext: true });
  if (C.facebook) items.push({ k: 'facebook', title: 'Facebook', sub: 'Ma Shwe Chit', href: C.facebook, ext: true });

  function render(el, cls) {
    el.innerHTML = items.map(function (it, i) {
      var tag = it.copy ? 'button type="button" data-copy="' + it.copy + '"' : 'a href="' + it.href + '"' + (it.ext ? ' target="_blank" rel="noopener"' : '');
      var end = it.copy ? 'button' : 'a';
      return '<' + tag + ' class="' + cls + ' ' + cls + '--' + it.k + '"><span class="ci">' + svg(it.k) + '</span><span class="ct"><strong>' + it.title + '</strong><small>' + it.sub + '</small></span></' + end + '>';
    }).join('');
  }
  render(document.getElementById('contactGrid'), 'cbtn');
  render(document.getElementById('sheetList'), 'cbtn');

  var emailEl = document.querySelector('[data-contact-email]');
  if (emailEl) { if (C.email) { emailEl.href = 'mailto:' + C.email; emailEl.textContent = C.email; } else emailEl.parentNode.hidden = true; }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    var v = b.getAttribute('data-copy');
    var done = function () { var s = b.querySelector('small'); var old = s.textContent; s.textContent = 'Copy ယူပြီးပါပြီ — KakaoTalk မှာ ID ဖြင့် ရှာပါ'; setTimeout(function () { s.textContent = old; }, 2200); };
    if (navigator.clipboard) navigator.clipboard.writeText(v).then(done, done); else done();
  });

  // floating contact sheet (mobile)
  var fab = document.getElementById('fab'), sheet = document.getElementById('sheet');
  fab.addEventListener('click', function (e) {
    if (window.matchMedia('(max-width: 760px)').matches) { e.preventDefault(); sheet.hidden = false; document.body.classList.add('lock'); }
  });
  sheet.addEventListener('click', function (e) {
    if (e.target === sheet || e.target.closest('[data-close-sheet]') || e.target.closest('a')) { sheet.hidden = true; document.body.classList.remove('lock'); }
  });
  var contact = document.getElementById('contact');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { fab.classList.toggle('fab--hide', en[0].isIntersecting); }, { threshold: 0.15 }).observe(contact);
  }

  // program detail modal
  var modal = document.getElementById('modal'), body = document.getElementById('modalBody');
  document.querySelectorAll('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var t = document.getElementById(btn.getAttribute('data-open'));
      body.innerHTML = '';
      body.appendChild(t.content.cloneNode(true));
      var cta = document.createElement('a');
      cta.className = 'btn btn--primary modal__cta'; cta.href = '#contact'; cta.textContent = 'ဒီကျောင်းအကြောင်း မေးမြန်းရန်';
      cta.addEventListener('click', function () { modal.close(); });
      body.appendChild(cta);
      if (modal.showModal) modal.showModal(); else modal.setAttribute('open', '');
      document.body.classList.add('lock');
    });
  });
  modal.addEventListener('close', function () { document.body.classList.remove('lock'); });
  modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('[data-close-modal]')) modal.close(); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
