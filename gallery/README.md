# Gallery

Vizney example screens, served at `https://git.vizney.com/gallery/<name>/`. Each folder holds one self-contained HTML screen
(Korean and English in one file, `?lang=ko|en`, English by default).

| Folder | Contents |
|---|---|
| `same-data-two-screens/` | Same data, two screens: a fictional online store's mid-month sales check. The page opens on a familiar dashboard layout and changes, piece by piece, into a layout that starts from the viewer's decision (a verdict line, the running gap to the goal pace with two projections, where the gap comes from, why, and what to do). The shared pieces travel to their new place with the View Transitions API; browsers without it fade. `?view=familiar` or `?view=decision` opens one layout and stays. `?stage=1` shows only the toggle and the screen at one height for both layouts and keeps changing until the viewer picks a layout: the blog home embeds this. The layout toggle and the gap waterfall are Vizney Blocks cards, copied unchanged with only their JSON replaced. |

These paths are public once linked from the blog: do not move or rename them.

`?embed=1` hides the back link, and inside an iframe the page posts its height to the parent (`{ vizneyEmbed: true, height }`).
The page is built by a script kept outside this repository (Vizney project files, `gallery/same-data-two-screens-build/`), which copies the Blocks card code from the vizney-blocks repository; rebuild rather than editing the card code by hand.
