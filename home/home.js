/* Vizney blog home. www.vizney.com is English and kr.vizney.com is Korean, and the files follow the
   same pattern: home.html is the English home, home.kr.html the Korean one.
   The Ghost "Home" page holds only <div id="vizney-home" data-lang="en|ko"> and this script.
   It loads the matching file from git.vizney.com into that div, then fills the Trends section with
   the four newest posts of the blog's /trends/rss/. If the feed cannot be read, or has a post
   without a cover, the four posts written in the file stay. */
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
      fillTrends(root.querySelector('[data-trends]'));
    })
    .catch(function () {
      root.innerHTML = fallback;
      root.setAttribute('data-ready', '');
    });

  function fillTrends(box) {
    if (!box || !window.DOMParser) return;
    fetch('/trends/rss/')
      .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
      .then(function (text) {
        var xml = new DOMParser().parseFromString(text, 'text/xml');
        var posts = Array.prototype.slice.call(xml.querySelectorAll('item'), 0, 4).map(function (item) {
          var cover = item.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'content')[0];
          return {
            link: read(item, 'link'),
            title: read(item, 'title'),
            desc: read(item, 'description'),
            cover: cover ? cover.getAttribute('url') : ''
          };
        });
        if (posts.length < 4 || !posts.every(function (p) { return p.link && p.title && p.cover; })) return;
        var list = document.createDocumentFragment();
        posts.forEach(function (p, i) { list.appendChild(card(p, i === 0)); });
        box.innerHTML = '';
        box.appendChild(list);
      })
      .catch(function () {});
  }

  function read(item, name) {
    var node = item.querySelector(name);
    return node ? node.textContent.trim() : '';
  }

  function card(post, top) {
    var a = document.createElement('a');
    a.className = top ? 'vz-tr-top' : 'vz-tr-item';
    a.href = post.link;
    var img = document.createElement('img');
    img.alt = '';
    // Ghost keeps smaller copies of every uploaded picture under /size/
    img.src = post.cover.replace('/content/images/', '/content/images/size/' + (top ? 'w1000' : 'w600') + '/');
    var body = document.createElement('span');
    body.appendChild(line('vz-post-title', post.title));
    body.appendChild(line('vz-desc', post.desc));
    a.appendChild(img);
    a.appendChild(body);
    return a;
  }

  function line(name, text) {
    var span = document.createElement('span');
    span.className = name;
    span.textContent = text;
    return span;
  }
})();
