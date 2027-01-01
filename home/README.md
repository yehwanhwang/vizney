# Vizney blog home

The home screen of the Vizney blog. The file names follow the domains: www.vizney.com is English and uses the plain
names, kr.vizney.com is Korean and adds `kr`. The content lives here, not in Ghost, so it can be changed with a commit
instead of editing the Ghost page.

| File | Contents |
|---|---|
| `home.html` | English home for www.vizney.com (hero, example screens, Trends with the subscribe row, services, contact band) |
| `home.kr.html` | Korean home for kr.vizney.com, same structure and classes as `home.html` |
| `home.css` | Styles, scoped to `#vizney-home`, plus the rules that remove the Ghost page title and padding. Shared by both sites |
| `home.js` | Loads `home.html` or `home.kr.html` into the Ghost page, then fills the Trends section from `/trends/rss/` (and a `[data-gallery]` box from `/gallery/rss/` if a page has one; none does now) |
| `about.html`, `about.kr.html` | About page (`/about/`) for each site: a short page head, intro with a contact box, services, how we build, what we share, who makes it, contact band |
| `contact.html`, `contact.kr.html` | Contact page (`/contact-us/`) for each site: what to ask about, how it goes, and the Formspree form |
| `page.js` | Loads `about` or `contact` into a Ghost page, the way `home.js` loads the home (see below) |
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

- `/blog/` is the full post list. The home no longer links to it (only the fallback line in `home.js` does).
- `/featured/` lists the posts marked Featured. The home showed the six newest until 2026-12-28; nothing reads it now.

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

## Trends and the subscribe buttons

The Trends section shows the four newest posts of `/trends/rss/`: the first large with its excerpt, the other three as a list. `home.js` fills it on every visit, so a new Trends post appears without a commit. The four posts written in `home.html` and `home.kr.html` are what a visitor sees if the feed cannot be read. Its CSS is in the page files, for the cache reason in the next section.

The home had a Gallery section of the three newest `/gallery/rss/` posts from 2027-01-01 (it took the place of the Chart Guide, Blocks and Gallery cards when Gallery moved up before Contact in the top menu). It was removed the same day: the newest gallery posts were the screens already shown in the example tabs, so the same screens appeared twice on one page. A 'See the gallery' link now sits beside the link under the example frame (`.vz-example-links`). `home.js` still knows how to fill a `[data-gallery]` box and skips it when there is none. Vizney Blocks was retired the same day, so the footer and the About page no longer link to it.

The subscribe buttons are plain links to `#/portal/signup`, which opens Ghost's own subscribe window. A `data-members-form` form would not work here, because Ghost connects only the forms that are in the page before `home.js` runs.

## The example screen

The example section shows live screens in one frame (`.vz-stage`), not pictures, with a row of tabs above it that name where the screen sits at work (since 2027-01-01; before that it showed `gallery/cafe-site-selection/` alone, and before 2026-12-20 `gallery/same-data-two-screens/`):

| Tab | Folder | Phone height (ko / en) |
|---|---|---|
| Meeting | `gallery/one-decision/` | 1002 / 1005 |
| Approval | `gallery/discount-approval/` | 941 / 964 |
| Team chat | `gallery/sales-chat/` | 868 / 911 |
| To-do | `gallery/finish-today/` | 1033 / 1063 |

Each tab is a `<button role="tab">` that carries the screen's address (`data-src`, with `stage=1`), the link under the frame (`data-open`), the one-line description (`data-sub`), the frame's title (`data-title`) and the frame's first height on a phone (`data-hm`). Choosing a tab replaces the frame with a new one for that screen, so only the chosen screen is loaded and the browser's Back button is not filled with frame history. Left and right arrows move between tabs. Nothing plays or advances by itself. To add a screen, add its folder under `gallery/` and one button; the first button's values are also written on the frame, the description and the link, which is what shows before anyone chooses.

The frame is as wide as the column and the page inside lays itself out at that width (it is never scaled, which blurred its text). Every screen is 740px tall from 768px up and reports its own height below that. Nothing lies over the frame, so the screens can be used on a phone too; the link under it opens the full page.

The frame's CSS and its sizing script are written in `home.html` and `home.kr.html`, beside the frame (a `<style>` block and the `onload` of a 1px image, which runs when `home.js` inserts the page). Inside such an attribute a bare `addEventListener` means the image's own, so the script says `window.addEventListener`. They are not in `home.css` or `home.js` on purpose: git.vizney.com sends those with a four-hour browser cache, while the page files are read fresh on every visit, so anything a new section needs must travel with the page. `--vz-h` on `.vz-stage` is the frame's height on a wide screen (740); below 768px the CSS starts from `--vz-hm` (the chosen tab's `data-hm`), and the page inside reports its real height and the script corrects it.

For the same reason, treat `home.css` and `home.js` changes as reaching returning visitors up to four hours late, and keep each change compatible with the page files of both before and after.
