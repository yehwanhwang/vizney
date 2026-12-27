/* Vizney blog pages other than the home: About (/about/), Contact (/contact-us/) and
   Ten changes in dashboards (/10/ on kr.vizney.com, data-page="changes", Korean only).
   The Ghost page holds only an HTML card:
     <link rel="stylesheet" href="https://git.vizney.com/home/home.css">
     <div id="vizney-home" data-lang="en|ko" data-page="about|contact|changes"></div>
     <script src="https://git.vizney.com/home/page.js" defer></script>
   This script loads <page>.html (English) or <page>.kr.html (Korean) from git.vizney.com into that div.
   home.css hides the Ghost title and feature image and styles the shared parts; each page file carries
   its own extra rules, because home.css and this file stay in a browser's cache for hours.
   If the file cannot be read, a short fallback is shown. For Contact it is a plain form that posts to
   the same Formspree address, so a message can always be sent.
   A form with data-vz-move="subscribe" in the Ghost card is moved into the page's data-slot="subscribe".
   Ghost's Portal script connects only the forms it finds when it starts, so that form has to be in the
   card from the beginning; moving it keeps the connection. */
(function () {
  var root = document.getElementById('vizney-home');
  if (!root) return;
  var page = root.getAttribute('data-page') || '';
  if (!/^[a-z-]+$/.test(page)) return;

  var base = 'https://git.vizney.com/home/';
  var kr = /^(ko|kr)$/.test(root.getAttribute('data-lang') || '');

  function placeForms() {
    Array.prototype.forEach.call(document.querySelectorAll('form[data-vz-move]'), function (form) {
      var slot = root.querySelector('[data-slot="' + form.getAttribute('data-vz-move') + '"]');
      if (slot) slot.appendChild(form);
      form.hidden = false;
    });
  }

  function fallback() {
    if (page === 'contact') {
      var t = kr
        ? { name: '이름', email: '이메일', message: '내용', send: '문의 보내기' }
        : { name: 'Name', email: 'Email', message: 'Message', send: 'Send message' };
      return '<form class="vz-fallback vz-fallback-form" action="https://formspree.io/f/xqajpzbk" method="POST" style="max-width:640px">' +
        '<p><label>' + t.name + '<br><input type="text" name="name" required style="width:100%"></label></p>' +
        '<p><label>' + t.email + '<br><input type="email" name="email" required style="width:100%"></label></p>' +
        '<p><label>' + t.message + '<br><textarea name="message" rows="8" required style="width:100%"></textarea></label></p>' +
        '<p><button type="submit">' + t.send + '</button></p></form>';
    }
    return kr
      ? '<p class="vz-fallback"><a href="/">홈</a> · <a href="/contact-us/">작업 문의</a></p>'
      : '<p class="vz-fallback"><a href="/">Home</a> · <a href="/contact-us/">Contact</a></p>';
  }

  if (!window.fetch) {
    root.innerHTML = fallback();
    placeForms();
    root.setAttribute('data-ready', '');
    return;
  }

  fetch(base + page + (kr ? '.kr' : '') + '.html', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
    .then(function (html) {
      root.innerHTML = html;
      placeForms();
      root.setAttribute('data-ready', '');
      if (location.hash) {
        var target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    })
    .catch(function () {
      root.innerHTML = fallback();
      placeForms();
      root.setAttribute('data-ready', '');
    });
})();
