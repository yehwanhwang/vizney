/* Vizney blog home. www.vizney.com is English and kr.vizney.com is Korean, and the files follow the
   same pattern: home.html is the English home, home.kr.html the Korean one.
   The Ghost "Home" page holds only <div id="vizney-home" data-lang="en|ko"> and this script.
   It loads the matching file from git.vizney.com into that div, sizes the example screen's frame, then fills the featured list from
   the blog's /featured/rss/ (Featured posts whose primary tag is Tips & Tricks or Knowledge Base,
   as set in routes.yaml). If the feed cannot be read, the six posts written in the file stay. */
(function () {
  var root = document.getElementById('vizney-home');
  if (!root || !window.fetch) return;

  var base = 'https://git.vizney.com/home/';
  var kr = /^(ko|kr)$/.test(root.getAttribute('data-lang') || '');
  var fallback = kr
    ? '<p class="vz-fallback"><a href="/blog/">전체 글 보기</a> · <a href="/contact-us/">작업 문의</a></p>'
    : '<p class="vz-fallback"><a href="/blog/">All posts</a> · <a href="/contact-us/">Contact</a></p>';

  fetch(base + (kr ? 'home.kr.html' : 'home.html'), { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
    .then(function (html) {
      root.innerHTML = html;
      root.setAttribute('data-ready', '');
      if (location.hash) {
        var target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
      fitStage(root.querySelector('.vz-stage'));
      fillFeatured(root.querySelector('[data-featured]'));
    })
    .catch(function () {
      root.innerHTML = fallback;
      root.setAttribute('data-ready', '');
    });

  /* The example screen is a live page in a frame. It is laid out at least 1160px wide and scaled down
     to the column, so a narrow home shows the same screen smaller instead of its phone layout.
     The page inside reports its height, which is the same for both of its layouts. */
  function fitStage(box) {
    var frame = box && box.querySelector('iframe');
    if (!frame) return;
    var fit = function () {
      var cw = box.clientWidth;
      if (!cw) return;
      var w = Math.max(1160, cw);
      box.style.setProperty('--vz-stage-w', w + 'px');
      box.style.setProperty('--vz-stage-s', (cw / w).toFixed(4));
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box);
    else window.addEventListener('resize', fit);
    window.addEventListener('message', function (e) {
      var d = e.data;
      if (e.source !== frame.contentWindow || !d || !d.vizneyEmbed || !(d.height > 0)) return;
      box.style.setProperty('--vz-stage-h', Math.ceil(d.height) + 'px');
    });
  }

  function fillFeatured(box) {
    if (!box || !window.DOMParser) return;
    fetch('/featured/rss/')
      .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
      .then(function (text) {
        var xml = new DOMParser().parseFromString(text, 'text/xml');
        var items = Array.prototype.slice.call(xml.querySelectorAll('item'), 0, 6);
        if (!items.length) return;
        box.innerHTML = '';
        items.forEach(function (item) {
          var link = item.querySelector('link');
          var title = item.querySelector('title');
          if (!link || !title) return;
          var a = document.createElement('a');
          a.className = 'vz-post';
          a.href = link.textContent.trim();
          var tag = item.querySelector('category');
          var label = document.createElement('span');
          label.className = 'vz-label';
          label.textContent = tag ? tag.textContent.trim() : '';
          var name = document.createElement('span');
          name.className = 'vz-post-title';
          name.textContent = title.textContent.trim();
          a.appendChild(label);
          a.appendChild(name);
          box.appendChild(a);
        });
      })
      .catch(function () {});
  }
})();
