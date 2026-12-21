# Claude Project Guide — Bhaktapur Homestay

Read this file first. It is the compact project map; do not reread the whole tree without a concrete reason.

## Goal and non-negotiable design rules

This is a static Newari homestay website. Preserve its existing design, copy, photographs, colours, typography and section order. **Do not alter the hero markup, hero composition, loading screen or segmented loader-to-hero transition.** Do not introduce a framework, database, build system or remote image dependency.

## Stack and entry points

- `index.html`: all sections, header links, full-gallery overlay and lightbox markup.
- `css/style.css`: foundational design, loader, hero, navigation, carved arch frames, gallery and responsive rules.
- `css/overrides.css`: later editorial sections, family/volunteer layouts, responsive refinements and stability fixes.
- `js/main.js`: image key map, loader transition, split-text reveals, menu, room slideshow, experience image swapper, gallery overlay, lightbox, progress bar, header and parallax loop.
- `js/animations.js`: one family-story scroll controller, IntersectionObserver photo reveals and limited parallax.
- `js/gsap.min.js`: local GSAP dependency used by the existing loader transition.
- `assets/images/`: active website image assets. `assets/extra/` retains source photographs.

## Current page sections and IDs

`top` (hero), `story`, `family`, `daily-life`, `culture`, quote, `food`, `community`, `rooms`, `experience`, `places`, `gallery`, guest, `booking`.

Header links should resolve to these IDs. The full gallery is an overlay opened by the `#photos` hash route in `main.js`, not a normal section. Do not remove this route.

## Critical implementation facts

1. Keep `js/main.js` and `js/animations.js` responsibilities separate. Main handles site interactions and the loader; animations handles family storytelling and supporting photo reveals.
2. Do not add a second scroll controller for `.family-3d`, `.family-story-step` or `.family-3d-card`. The controller in `js/animations.js` owns those transforms/opacities.
3. Keep exactly three `.family-story-step` elements and three `.family-3d-card` elements in matching order.
4. `IMG` in `js/main.js` maps `data-img` keys to local `assets/images/` paths. Update this map whenever a new `data-img` key is introduced.
5. Arch images are clipped inside `.arch > .pane > .sc`. Do not put overflow clipping on an outer section that cuts off captions or shadows.
6. The family and volunteer photo compositions use absolutely positioned figures; their parent gallery containers need a defined `min-height`.
7. The gallery's horizontal track is pinned on desktop and becomes horizontally scrollable on mobile. Preserve both behaviours.
8. `#photos` opens the full-gallery overlay through `hashchange`; it intentionally has no ordinary section target.
9. `prefers-reduced-motion` must leave content visible and usable.
10. Keep all existing local photographs. Do not invent or substitute imagery.

## Recent stability work

- Removed repeated gallery entries.
- Added image-loaded state tracking to prevent reveal effects from exposing empty image boxes.
- Made reveal observation fall back safely when IntersectionObserver is unavailable.
- Corrected family story text so inactive steps do not remain visibly ghosted over the active paragraph.
- Added room for split-word descenders to reduce clipped heading glyphs.
- Added the remaining section anchors to the header.
- Added defensive guards around optional gallery and animation elements.
- Removed stale, unused CSS/JS files from the old page structure (`css/responsive.css`, `css/animations.css`, `js/loader.js`).

- Supporting-photo reveals now observe each item's unclipped parent: a fully clipped `[data-story-reveal]` element never reports as intersecting, so those photos used to stay hidden.
- Family story is pinned on desktop (sticky `.family-3d-stage`, scroll room from `.family-3d::after`) so the three stacked steps play through.
- Gallery section text set to light colours on its dark background; intro arch caption sits below the arch.
- Footer Explore list mirrors every header link.
- Contact details live in the `CONTACT` object at the top of `js/main.js`; the booking section shows only filled fields. With no WhatsApp number, "Plan your stay" opens the Google Maps listing (cid 14803012370755236457).
- Explore's second photo is Bhaktapur Durbar Square (`bhaktapur-pigeons.webp`); the old one was Swayambhunath in Kathmandu.
- Head has a meta description, Open Graph tags and LodgingBusiness structured data.
- Experience switcher is scoped to `#experience` (the Food section also uses `.xi`; the unscoped switcher hid the Food photo). Its images load eagerly and keep their clip-path wipe.
- Phone gallery counter follows the horizontal swipe. Escape closes the mobile menu.
- `js/animations.js` checks the desktop media query live, so resizing across 900px keeps the family story layout correct.

## Safe workflow

1. Read this guide.
2. Inspect only the relevant selector/function and its callers.
3. Preserve the hero and all original image assets.
4. Make the smallest root-cause fix; avoid piling on overrides.
5. Run `node --check js/main.js` and `node --check js/animations.js`.
6. Verify every local image path and anchor target.
7. Test desktop, tablet, mobile and reduced-motion states.
8. Report modified files and any browser-only checks that could not be completed.
