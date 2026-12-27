# Vizney blog home

The home screen of the Vizney blog. The file names follow the domains: www.vizney.com is English and uses the plain
names, kr.vizney.com is Korean and adds `kr`. The content lives here, not in Ghost, so it can be changed with a commit
instead of editing the Ghost page.

| File | Contents |
|---|---|
| `home.html` | English home for www.vizney.com (hero, example screen, services, open standards, featured posts, contact band) |
| `home.kr.html` | Korean home for kr.vizney.com, same structure and classes as `home.html` |
| `home.css` | Styles, scoped to `#vizney-home`, plus the rules that remove the Ghost page title and padding. Shared by both sites |
| `home.js` | Loads `home.html` or `home.kr.html` into the Ghost page, then fills the featured list from `/featured/rss/` |
| `about.html`, `about.kr.html` | About page (`/about/`) for each site: a short page head, intro with a contact box, services, how we build, what we share, who makes it, contact band |
| `contact.html`, `contact.kr.html` | Contact page (`/contact-us/`) for each site: what to ask about, how it goes, and the Formspree form |
| `changes.kr.html` | 'Ten changes in dashboards' (`kr.vizney.com/10/`, Korean only), the page behind the seminar's QR code: ten example screens, then the subscribe form and the contact link |
| `page.js` | Loads `about`, `contact` or `changes` into a Ghost page, the way `home.js` loads the home (see below) |
| `img/` | Images used by the home content. `og-about(-kr).png` and `og-contact(-kr).png` are those pages' feature images (link previews; `home.css` hides them on the page). English images use the plain name (`styles.png`), Korean ones add `-kr` (`styles-kr.png`) |

These paths are public: the Ghost pages load them by URL. Do not move or rename them without changing `home.js` and both Ghost pages.

When you change one language, make the same change in the other file so the two homes keep the same structure.

## How Ghost uses it

On each site, a Ghost page with the slug `home` holds one HTML card and nothing else. www.vizney.com uses `data-lang="en"`, kr.vizney.com uses `data-lang="ko"`:

```html
<link rel="stylesheet" href="https://git.vizney.com/home/home.css">
<div id="vizney-home" data-lang="en"></div>
<script src="https://git.vizney.com/home/home.js" defer></script>
```

`routes.yaml` (the same file on both sites) points the root address at that page, so the address stays `/` and `/home/` redirects to `/`:

```yaml
routes:
  /:
    data: page.home
    template: page
  /blog/:
    controller: channel
    filter: tag:-hash
  /featured/:
    controller: channel
    filter: 'featured:true+primary_tag:[tips,kb,trends]'
```

- `/blog/` is the full post list that "All posts" and "전체 글 보기" open.
- `/featured/` lists the posts marked Featured whose primary tag is Tips & Tricks (`tips`), Knowledge Base (`kb`) or Trends (`trends`). `home.js` reads its RSS and shows the six newest. To change the featured posts, change the Featured flags in Ghost; to change which kinds of posts appear, change this filter on both sites. If the feed cannot be read, the six posts written in the HTML file are shown.

GitHub Pages caches files for about 10 minutes, so a change shows up on the blog within that time.

## About and Contact

The About and Contact pages work like the home: each Ghost page holds one HTML card and nothing else, and its feature image is used only for link previews.

```html
<link rel="stylesheet" href="https://git.vizney.com/home/home.css">
<div id="vizney-home" data-lang="ko" data-page="about"></div>
<script src="https://git.vizney.com/home/page.js" defer></script>
```

`data-page` is `about` or `contact`, `data-lang` is `en` or `ko`. `page.js` loads `<page>.html` or `<page>.kr.html` into the div. The pages take their base from `home.css` and carry their own rules (`pg-*`) in a `<style>` block at the top of the file, for the cache reason below; all four files carry the same block, so change it in all four. The photo in "who makes it" is the author's profile image on the Ghost site. If the file cannot be read, `page.js` shows a plain form on Contact that posts to the same Formspree address, so a message can always be sent.

The Contact form posts to Formspree (`https://formspree.io/f/xqajpzbk`, the same form on both sites) with the fields `name`, `email` and `message`; `_subject` tells the two sites apart in the mail and `_gotcha` is the spam trap.

## The example screen

The example section shows `gallery/cafe-site-selection/?stage=1` in a frame (`.vz-stage`), not a picture: a fictional café weighing three sites on a street map, with the next steps beside the verdict (since 2026-12-20; before that it showed `gallery/same-data-two-screens/`). The frame is as wide as the column and the page inside lays itself out at that width (it is never scaled, which blurred its text): from 901px the list and the map sit side by side with the next steps under them; narrower, the page shows the verdict, the map and the next steps stacked. Below 768px a link over the frame opens the example screen.

The frame's CSS and its sizing script are written in `home.html` and `home.kr.html`, beside the frame (a `<style>` block and the `onload` of a 1px image, which runs when `home.js` inserts the page). Inside such an attribute a bare `addEventListener` means the image's own, so the script says `window.addEventListener`. They are not in `home.css` or `home.js` on purpose: git.vizney.com sends those with a four-hour browser cache, while the page files are read fresh on every visit, so anything a new section needs must travel with the page. `--vz-h` on `.vz-stage` is the frame's height on a wide screen (Korean 798, English 825) and below 768px the CSS starts from 850px; the page inside reports its real height and the script corrects it.

For the same reason, treat `home.css` and `home.js` changes as reaching returning visitors up to four hours late, and keep each change compatible with the page files of both before and after.

## Ten changes (kr.vizney.com/10/)

The Ghost page with the slug `10` holds one HTML card. The subscribe form is in the card, because Ghost's Portal script connects only the forms that are in the page when it starts. `page.js` then moves it into the yellow box. The `세미나` label marks the people who subscribed here.

```html
<link rel="stylesheet" href="https://git.vizney.com/home/home.css">
<div id="vizney-home" data-lang="ko" data-page="changes"></div>
<form data-vz-move="subscribe" data-members-form="subscribe" hidden>
<input type="hidden" data-members-label value="세미나">
<div class="vz-sub-row">
<input type="email" data-members-email placeholder="이메일 주소" aria-label="이메일 주소" autocomplete="email" required>
<button class="vz-btn" type="submit">메일로 받기</button>
</div>
<p class="vz-sub-note">확인 메일의 링크를 눌러야 구독이 시작됩니다. 언제든 해지할 수 있습니다.</p>
<p class="vz-sub-done" role="status">확인 메일을 보냈습니다. 메일의 링크를 누르면 구독이 시작됩니다.</p>
<p class="vz-sub-error" data-members-error role="alert"></p>
</form>
<script src="https://git.vizney.com/home/page.js" defer></script>
```

The QR code points to `https://kr.vizney.com/10/?utm_source=seminar&utm_medium=qr`. The ten items and their order match the seminar talk. The pictures in `img/changes/` are crops of the example screens each item links to.
