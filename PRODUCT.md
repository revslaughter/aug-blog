# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Local neighbours (primary).** People in the Northland of Kansas City, near 2727 NE 44th St. They check sale days, hours, directions, and what is in season. Many visit on a phone, often just before they leave the house.
- **Workshop learners (primary).** People who want to learn hands-on growing: soil and compost, seed starting, preserving, keeping birds, season extension. They need dates, times, and what to bring.
- **The client (editor).** The farm writes all pages, posts and recipes itself through the CMS at `/admin`, with no developer involved. Design must survive content the client writes and changes.

## Product Purpose

The site brings people to the farm and keeps them connected to it. Antioch Urban Growers is an urban farm in Kansas City, MO. The farm grows produce, raises animals, makes compost, and teaches.

Success means, in this order:

1. Visitors come to the farm in person: the Spring Plant Sale, the Saturday Produce Sale, the Summer Faire, workshops, the Mindful Movement Series.
2. Visitors read the blog posts and recipes, and come back for more.
3. Visitors follow the farm on Facebook or phone the farm.

The Square store link exists, but online sales are not a primary success measure.

## Positioning

A real working farm in a city neighbourhood, run as a community. The soil is the centre of everything: the farm grows its starts in its own compost, made from what the neighbourhood brings. Visitors can walk with ducks, geese, goats, pigs, bunnies and a turkey, and grow Mediterranean grapes and figs in Kansas City. A garden centre or a farmers' market stall cannot truthfully claim this.

## Operating Context

- Static Next.js site, exported to Netlify. No server at runtime.
- Content is Markdown: section pages in `_nav/`, posts in `_posts/`, recipes in `_recipes/`. The client edits them in Sveltia CMS at `/admin`.
- Upcoming events come from a public Google Calendar at build time. Only events with the `[PUBLIC]` prefix show. A daily rebuild keeps them current.
- Address, phone, map link, Facebook link and store link come only from `util/siteMeta.js`.
- Facebook is the main channel for news, videos and events outside the site.

## Capabilities and Constraints

- Section pages: About, Contact, and six program pages (Plant Sale, Produce Sale, Summer Faire, Workshops, Mindful Movement, Compost). Frontmatter switches on structured blocks: schedule, store link, contact details, note.
- Program pages with `in_nav: false` are live and indexed, but not in the header until the client signs off their copy.
- Page slugs are permanent. The CMS cannot add or remove section pages.
- Home page: logo, tagline, address, phone, store link, Facebook link, and the event feed.
- Every page has Playwright screenshot baselines at four viewports. Visual changes need a rebaseline.
- **Undecided:** many program details (hours, sign-up, series length) are still "coming soon". Do not invent them.

## Brand Commitments

- Name: **Antioch Urban Growers**.
- Tagline: "Taking over the world, one back yard at a time."
- Logo: `public/AUG-logo-transparent-background-1.png`. Existing decorative assets: `vine-divider.svg`, `grape-cluster.svg`, `public/plants/`.
- **Voice (binding): the client's own playful voice.** Warm, enthusiastic, a little cheeky, community first ("get your hands soily", "walk with the ducks, geese, bunnies… and about 100 trillion microbes"). New copy follows this voice.
- Community commitments, stated on the About page: Empower & Honor Each Other; Everyone has Complete Body Autonomy; Listen Fully & Generously.

## Evidence on Hand

- Real copy for About and the six program pages in `_nav/`.
- Logo and plant/vine illustrations in `public/`.
- Real address, phone, map, Facebook and store links in `util/siteMeta.js`.
- The client has a photo album (mentioned on About), but it is not in the repo.
- **Absent, do not fabricate:** testimonials, visitor numbers, prices, exact sale hours, workshop dates, staff names, press.

## Product Principles

1. **Get people to the farm.** When, where, and what to bring must be easy to find on a phone.
2. **The client owns the words.** Layouts must hold any content the client writes in the CMS, including empty, short and long content.
3. **Sound like the farm.** Keep the client's playful, community voice. Do not make it sound corporate.
4. **Never invent facts.** If a detail is not decided, say it is coming soon.
5. **One source of truth.** Contact details and links come from `util/siteMeta.js` only.

## Accessibility & Inclusion

- Target WCAG 2.2 AA. (Inferred from WP-6, which fixed link contrast to meet AA. Confirm if a different standard applies.)
- Audience includes all ages, from young people to older neighbours. Children are welcome at the farm.
