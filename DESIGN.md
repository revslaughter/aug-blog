---
name: Antioch Urban Growers
description: A sunlit greenhouse for a Kansas City urban farm — cream paper, vine green, date amber and grape.
colors:
  greenhouse-cream: "#f3ecd9"
  seed-paper: "#faf6ea"
  sprout-wash: "#eef1de"
  bark: "#46352a"
  vine-green: "#4c6a30"
  vine-green-soft: "#57703a"
  deep-vine: "#3f5827"
  date-amber: "#8f5115"
  grape: "#6d3c82"
  trellis-line: "#cdd8ab"
  leaf-band: "#c1cf9c"
typography:
  display:
    fontFamily: "Vollkorn, Georgia, Times, 'Times New Roman', serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Vollkorn, Georgia, Times, 'Times New Roman', serif"
    fontSize: "2em"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.01em"
  title:
    fontFamily: "Vollkorn, Georgia, Times, 'Times New Roman', serif"
    fontSize: "1.5em"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.01em"
  card-title:
    fontFamily: "Vollkorn, Georgia, Times, 'Times New Roman', serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "Vollkorn, Georgia, Times, 'Times New Roman', serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  tagline:
    fontFamily: "Vollkorn, Georgia, Times, 'Times New Roman', serif"
    fontSize: "1.15rem"
    fontWeight: 400
  call-to-action:
    fontFamily: "Vollkorn, Georgia, Times, 'Times New Roman', serif"
    fontSize: "1.5rem"
    fontWeight: 400
  label:
    fontFamily: "Vollkorn, Georgia, Times, 'Times New Roman', serif"
    fontSize: "0.9rem"
    fontWeight: 700
  mono:
    fontFamily: "VT323, monospace"
rounded:
  card: "1.75rem"
  dialog: "0.9rem"
  panel: "0.75rem"
  round: "50%"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "1.5rem"
  xl: "1.75rem"
  split: "2.5rem"
components:
  page-card:
    backgroundColor: "{colors.seed-paper}"
    textColor: "{colors.bark}"
    rounded: "{rounded.card}"
    padding: "clamp(2rem, 6vw, 4.5rem) clamp(1.5rem, 6vw, 4rem)"
    width: "72rem"
  nav-bar:
    backgroundColor: "{colors.leaf-band}"
    textColor: "{colors.bark}"
    padding: "0.5rem 0.75rem"
  nav-link-current:
    textColor: "{colors.deep-vine}"
  text-link:
    textColor: "{colors.date-amber}"
  text-link-hover:
    textColor: "{colors.grape}"
  store-link:
    textColor: "{colors.date-amber}"
    typography: "{typography.call-to-action}"
  event-card:
    backgroundColor: "{colors.sprout-wash}"
    textColor: "{colors.bark}"
    rounded: "{rounded.card}"
    padding: "1.25rem 1.5rem"
  event-dialog:
    backgroundColor: "{colors.sprout-wash}"
    textColor: "{colors.bark}"
    rounded: "{rounded.card}"
    padding: "1.75rem 1.5rem 1.5rem"
    width: "32rem"
  schedule-panel:
    backgroundColor: "{colors.sprout-wash}"
    textColor: "{colors.bark}"
    rounded: "{rounded.panel}"
    padding: "0.25rem 1.25rem"
    width: "24rem"
---

# Design System: Antioch Urban Growers

## Overview

**Creative North Star: "The Sunlit Greenhouse"**

The site is a warm room full of light and growing things. A single sheet of seed paper (the page card) lies on a sun-warmed cream table. Everything the farm wants to say is written on that sheet in one bookish serif. Vine green carries the headings, date amber marks every link, and grape is the small, rich accent that frames the event cards. Hand-drawn vines and small plant icons separate one thought from the next, in place of hard rules.

The greenhouse is a working place, not a showroom. It must feel like a neighbour's place that you can walk into: warm, a bit playful, made by hand, and clear about when and where to come. The client writes all the words in the CMS, so the system must hold any length of content without breaking its calm.

The site must never look like **corporate agri-business** (stock photos of tractors, glossy blue-green gradients, "solutions" language) or **trendy farm-to-table** (stark black and white, thin sans-serif, an expensive-restaurant look).

**Key Characteristics:**

- One serif family (Vollkorn) for everything a visitor reads.
- Warm cream ground, one seed-paper card, tonal fills inside it.
- Green for structure, amber for action, grape for accent.
- Vine and plant-icon dividers in place of lines and rules.
- Centred, single-column composition on the home page; one left-aligned reading column on section pages.

## Colors

A warm, low-contrast ground with three earthy accents, each with one job.

### Primary

- **Vine Green** (#4c6a30, `--color-accent-green`): every heading (`h1`–`h6`), the "See more" and dialog links in the event feed. The colour of structure.
- **Vine Green Soft** (#57703a, `--color-accent-green-soft`): the home tagline, event locations, the empty-feed message. Secondary text that still belongs to the garden.
- **Deep Vine** (#3f5827, `--color-nav-active`): the current page in the nav bar only.

### Secondary

- **Date Amber** (#8f5115, `--color-accent-gold`): every text link and the event date line. The colour of action.

### Tertiary

- **Grape** (#6d3c82, `--color-accent-grape`): link hover, the keyboard focus ring, the pressed edge on event cards, the event dialog and the schedule panel, the grape-cluster icon. Used in small amounts only.

### Neutral

- **Greenhouse Cream** (#f3ecd9, `--color-bg`): the page ground. Also the `theme-color` meta tag in `pages/_app.js`; keep both in step.
- **Seed Paper** (#faf6ea, `--color-surface`): the page card and the sticky event-feed heading.
- **Sprout Wash** (#eef1de, `--color-surface-alt`): fills inside the card — event cards, the event dialog, the schedule panel.
- **Trellis Line** (#cdd8ab, `--color-border`): the page card border, the column divider in the home split, the rules between schedule rows, text selection.
- **Leaf Band** (#c1cf9c, `--color-nav-bg`): the nav bar.
- **Bark** (#46352a, `--color-text`, `--color-nav-text`): all body text and nav text.

### Named Rules

**The One Job Rule.** Each accent does one job: green is structure, amber is action, grape is accent. A link is never green in body copy, and a heading is never amber.

**The Token-Only Rule.** Every colour comes from a `--color-*` custom property in `styles/globals.css`. A hex value in a component stylesheet is drift.

## Typography

**Body and Display Font:** Vollkorn (self-hosted with `next/font/google` in `pages/_app.js`, exposed as `--font-body`), falling back to Georgia, Times, serif. A sturdy, bookish old-style serif with real italics. It reads like a well-used almanac, not a magazine.

**Mono Font:** VT323, for inline `code` only.

Headings and body share one family. Hierarchy comes from size, weight (700 for all headings) and colour (vine green), never from a second display face.

### Hierarchy

- **Display** (700, 48px, 1.15, 0.01em): post and recipe titles (`.article-title`). Scales down on phones (`clamp(2.25rem, 8vw, 48px)`) and wraps balanced.
- **Headline** (700, 2em, 1.15, 0.01em): section page titles (`h1`).
- **Title** (700, 1.5em, 1.15, 0.01em): Markdown `h2` inside a page body.
- **Card Title** (700, 1.3rem, 1.15): event card and event dialog titles.
- **Body** (400, 1rem, 1.5): page prose. Reading measure is 38rem for posts and recipes (title and byline share it), 600px for section pages and the blog index.
- **Tagline** (400 italic, 1.15rem): the home tagline, in vine green soft. Notes and the empty-feed message use the same italic voice at body size.
- **Call to Action** (400, 1.5rem): the "Visit our Store" link, the one large link on a page.
- **Label** (700, 0.9rem): the event date line, in date amber.

### Named Rules

**The One Family Rule.** Vollkorn carries every word a visitor reads. Do not add a second display face.

## Layout

- **Ground and card.** A full-width leaf-band nav bar sits at the top. Below it, one page card (max 72rem) is centred on the cream ground, with fluid outer margin `clamp(1.5rem, 4vw, 3.5rem)` and fluid inner padding `clamp(2rem, 6vw, 4.5rem) clamp(1.5rem, 6vw, 4rem)`.
- **Home split.** Below 800px the home page is one centred column with a 3rem gap between the info column and the event feed. At 800px and above it becomes two columns: a sticky 380px info column on the left, separated by a 1px trellis-line border, and the event feed filling the rest, with a 2.5rem gap.
- **Section pages and the blog index.** One left-aligned reading column, max 600px. Title, intro, schedule, body, store link and note all share one left edge.
- **Posts and recipes.** One centred 38rem column; the header (title and byline) and the body share its left edge.
- **Rhythm.** The home column stacks its blocks with a 1.75rem gap. Event cards stack with a 1.25rem gap. Small padding steps are 0.5rem and 0.75rem.
- **Breakpoint.** One breakpoint only: 800px.
- **Nav bar.** Links wrap and centre; the bar is static, not fixed, so it can hold any number of sections the client turns on.

## Elevation & Depth

Depth used to be designed by eye, case by case. The Pressed Edge Rule is now agreed and applied; the One Pane Rule is still a proposal.

### Shadow Vocabulary

- **Card ambient** (`0 1.5rem 3rem rgba(70, 53, 42, 0.1)`): the page card. The one true lift on the site.
- **Feed heading fade** (`-5px 10px 5px 5px var(--color-surface)`): the sticky "Upcoming Events" heading. A seed-paper fade that hides cards scrolling under it. Functional, not depth.
- **Dialog backdrop** (`hsla(33, 33%, 15%, 0.55)` with 1px blur): the event dialog backdrop.

### Named Rules

**The One Pane Rule (proposed).** The page card is the only element that casts an ambient shadow. Everything inside the card is flat and gets its depth from tone (sprout wash on seed paper) and from its border.

**The Pressed Edge Rule.** An inner block that needs to stand out uses the event card's pressed edge: a 1px grape border, thickened to 3px on the right and 2px on the bottom. It does not use a shadow, and it never uses a bar on one side only.

## Shapes

- **Soft, pebble-like corners.** The page card, event cards and the event dialog card use one large radius (1.75rem). The native `<dialog>` element itself uses 0.9rem.
- **Smaller panels** use 0.75rem (schedule panel).
- **Round** (50%): the dialog close button hover.
- **Borders** are thin and coloured, never grey: trellis line for the page card, split divider and schedule row rules; the grape pressed edge for event surfaces and the schedule panel.
- **Organic dividers.** The vine divider (`/vine-divider.svg`, a fixed 400 × 20px tile repeated sideways, so the waves keep one density at every width) and the plant divider (vine plus scattered 20px plant icons from `public/plants/`, alternately raised and flipped) replace `<hr>`.

## Components

### Page Card

The sheet of seed paper that holds every page. Seed paper fill, 1px trellis-line border, 1.75rem radius, card ambient shadow, max 72rem, fluid padding. There is one per page.

### Navigation Bar

A quiet band of leaf green across the top. Bark text, no underline at rest, 0.5rem × 0.75rem padding per link. Hover and focus add an underline. The current page is deep vine and underlined (`aria-current="page"`). Home is always first; the client controls the rest from the CMS.

### Text Link

Date amber, underlined with a 0.15em offset, colour transition 0.15s ease. Hover and focus turn it grape.

### Focus Ring

Every link and control shows one keyboard focus ring: a 2px grape outline at a 3px offset (`:focus-visible` in `styles/globals.css`). Text selection is trellis line behind bark text.

### Store Link (Call to Action)

The single large action on a page: a text link at 1.5rem, centred, framed by plant dividers. It is a link, not a button. The site has no buttons in its visual language.

### Event Card (Signature)

The farm's upcoming events, in the right column on the home page. Sprout wash fill, grape pressed edge (1px, 3px right, 2px bottom), 1.8rem radius, 1.25rem × 1.5rem padding. Inside: a bold amber date label, a vine-green card title, a soft-green location, and a 0.9rem description with line breaks kept. The whole card is a stretched button that opens the event dialog; inline links sit above it on `z-index: 1`. Hover lifts it by 1px (no lift when the visitor asks for reduced motion).

### Event Dialog

A native `<dialog>`. The inner card has a sprout wash fill, a grape border (2px sides, 0.5px top, 4px bottom), 1.8rem radius, max 32rem. It enters with a 0.15s fade and 0.5rem rise (none with reduced motion). The close button is a 2rem round target with a seed-paper hover. The backdrop is a dark bark wash with a 1px blur.

### Schedule Panel

The "when" block on a section page, from the `schedule` frontmatter. One flat sprout-wash panel with the grape pressed edge (0.75rem radius, max 24rem), at the column's left edge. Rows are separated by a 1px trellis-line rule; there is no box per row. Each row has a bold vine-green label (`dt`, never underlined, because underline means link) and a value (`dd`).

### Plant Divider (Signature)

The vine divider, optionally with ten plant icons scattered along it. On the home page it is centred at max 32rem; on section pages it spans the 600px column from its left edge. A section page shows the plain vine only when it separates an opening (intro or schedule) from content below it, so two vines never stack. The icon order is fixed (pre-shuffled) so the static export and the browser render match. The leafy version closes the home column and section pages.

## Do's and Don'ts

### Do:

- **Do** take every colour from the `--color-*` custom properties in `styles/globals.css`.
- **Do** set every heading in vine green (#4c6a30) and every body link in date amber (#8f5115) with a grape (#6d3c82) hover.
- **Do** keep one page card per page, with the card ambient shadow (`0 1.5rem 3rem rgba(70, 53, 42, 0.1)`).
- **Do** separate sections with the vine or plant divider, not with `<hr>` or grey rules.
- **Do** keep section page content in one 600px left-aligned column with one shared left edge.
- **Do** design every block for empty, short and long client-written content.
- **Do** keep `--color-bg` and the `theme-color` meta tag in `pages/_app.js` the same value.

### Don't:

- **Don't** add a second display typeface. Vollkorn carries all reading text.
- **Don't** use stock photos of tractors, glossy blue-green gradients or "solutions" language (corporate agri-business).
- **Don't** use stark black and white, thin sans-serif type or a restaurant-menu minimalism (trendy farm-to-table).
- **Don't** put a shadow or a one-sided bar on a block inside the page card; use the pressed edge.
- **Don't** underline anything that is not a link.
- **Don't** add filled buttons; actions are large text links.
- **Don't** hard-code hex values in component stylesheets.
