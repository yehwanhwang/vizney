# Gallery

Vizney example screens, served at `https://git.vizney.com/gallery/<name>/`. Each folder holds one self-contained HTML screen
(Korean and English in one file, `?lang=ko|en`, English by default).

| Folder | Contents |
|---|---|
| `same-data-two-screens/` | Same data, two screens: a fictional online store's mid-month sales check. The page opens on a familiar dashboard layout and changes, piece by piece, into a layout that starts from the viewer's decision (a verdict line, the running gap to the goal pace with two projections, where the gap comes from, why, and what to do). The shared pieces travel to their new place with the View Transitions API; browsers without it fade. `?view=familiar` or `?view=decision` opens one layout and stays. `?stage=1` shows only the toggle and the screen at one height for both layouts and keeps changing until the viewer picks a layout: the blog home embeds this. The layout toggle and the gap waterfall are Vizney Blocks cards, copied unchanged with only their JSON replaced. |
| `cafe-site-selection/` | Is the busiest corner the best one?: a fictional café weighing three sites for a new store. A street map drawn in code (SVG, no image files) shows the cafés within 150 m of each site; only the site that clears its break-even is in colour, and each site carries one number, expected cups a day minus break-even. Break-even comes from each site's rent. The list beside it cuts the day's demand by the number of cafés nearby, and the next steps follow the verdict. The viewer can open a café in any building within 150 m of a site, or close one: the count of cafés splits the demand again, and the verdict, its reason, the numbers and the next steps change with it (each of the three sites, or none, can come out on top). `?stage=1` shows the one-screen version, the map with the verdict and the next steps over it (740 tall from 901px wide): the blog home embeds this. Edit the HTML file directly; there is no build script. |
| `store-month-check/` | From the verdict to the next step: a fictional shop's mid-month sales check for the store manager. The verdict line comes first, then a model of the shop drawn in code where each department sits in its real place at its real floor area, coloured by its month-end estimate against its goal (red warning, yellow behind goal), with the gap per square metre on each label. Next to it, the month-end estimate and two next steps the viewer can assign, notify and note without leaving the screen; the full page adds the evidence (shelf availability, the gap to the goal pace). `?stage=1` shows the one-screen version at 1160 × 655. |
| `one-decision/` | One decision at a time: a fictional clothing shop's weekly meeting. The screen asks the three things to settle one by one, shows what each answer changes, and ends as the minutes. The blog home's Meeting tab (`?stage=1`). Blog post: `one-decision`; `cover-en.png` and `cover-ko.png` are the originals of its feature images. |
| `discount-approval/` | An approval request you can try before signing: a fictional shop asks to lower next week's sale discount. Whoever signs drags the discount inside the document, sees the profit, and approves; a stamp lands on the approval line. The home's Approval tab. |
| `sales-chat/` | Weekly sales, asked in the team chat: a fictional chain of 24 stores asks a data bot in a channel and gets a message back with one answer, one chart and a next step. It answers four set questions and says so when asked anything else. The home's Team chat tab. |
| `finish-today/` | Three things to finish today: a fictional store's morning stock screen. Of 145 items only three come up; approving one clears its red stretch and the big number counts down. The home's To-do tab. |

These paths are public once linked from the blog: do not move or rename them.

`?embed=1` hides the back link, and inside an iframe the page posts its height to the parent (`{ vizneyEmbed: true, height }`).
`same-data-two-screens/` is built by a script kept outside this repository (Vizney project files, `gallery/same-data-two-screens-build/`), which copies the Blocks card code from the vizney-blocks repository; rebuild rather than editing the card code by hand.
`one-decision/`, `discount-approval/`, `sales-chat/` and `finish-today/` are single files with their fonts embedded, built outside this repository (Vizney project files `gallery/home-concepts/dev-19`, `dev-02` and `home-replan/draft/`); rebuild there rather than editing the embedded file by hand.
`store-month-check/` is built by the script in Vizney project files `gallery/same-data-two-screens-build/v12/` (`python3 build.py <output folder>`); its picture is SVG drawn in code, with no image files besides the viewer's portrait.

## Brand style screens

Moved here from Vizney Styles (styles.vizney.com) in January 2027. Each folder holds `index.html` and the two covers
(`cover-en.png`, `cover-ko.png`), the originals of the feature images of the blog posts `style-<name>`. Upload a changed cover to Ghost as the post's feature image;
do not point the post at the file here, because Ghost only makes the smaller list sizes for its own uploads and the 2880px file breaks up in the list. They are reference screens read from
public websites and places, not official designs, and every company and number in them is fictional.

| Folder | Contents |
|---|---|
| `anthropic/` | Anthropic style: a fictional logistics company's delivery operations report. |
| `notion/` | Notion style: a fictional coffee chain's store operations report. |
| `netflix/` | Netflix style: a fictional promoter's weekly ticket sales report. |
| `costco/` | Costco style: a fictional warehouse club's weekly report. |
| `singapore-airlines/` | Singapore Airlines style: a fictional airline's monthly operating statistics. |
| `shell/` | Shell style: a fictional fuel retailer's mobility weekly. |
| `f1/` | F1 style: a fictional racing team's race debrief. |
| `lego/` | LEGO® style: a fictional toy maker's Black Friday plan. |
| `nasa/` | NASA style: a fictional space company's launch readiness review. |
| `dyson/` | Dyson style: a fictional appliance maker's prototype review. |
| `seoul/` | Seoul style: a fictional city's monthly policy report. |
| `starbucks/` | Starbucks style: a fictional roaster's rewards monthly report. |
| `nintendo/` | Nintendo style: a fictional game company's holiday season report. |
| `ikea/` | IKEA style: a fictional home store's delivery and assembly weekly. |
| `mcdonalds/` | McDonald's style: a fictional burger chain's lunch rush report. |
| `toyota/` | Toyota style: a fictional car maker's paint quality improvement report. |
| `new-york/` | New York style: a fictional hotel group's weekly performance report. |
| `highway-sign/` | Highway sign style: a fictional expressway operator's holiday-eve traffic board. |

These screens load `lib/embed.js` and the posts load `lib/embed-host.js`, which sets the iframe to the height of the screen
(`{ type: 'vizney:embed-height', height }`). Published posts depend on both files: keep their paths and behaviour.
