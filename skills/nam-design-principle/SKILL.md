---
disable-model-invocation: true
name: nam-design-principle
description: Nam's UI design system, structured like Apple's Human Interface Guidelines (foundations, patterns, components). Use when designing, building, or reviewing any interface, page, component, form, dialog, or app screen, or when the user says "use my design principles".
---

# Nam design principles

A web design system that replicates Apple's Human Interface Guidelines and the look of Apple's own apps. Where Apple ships a rule or a value, follow it exactly, colors included. When a choice isn't covered here, do what Health, Fitness, Stocks, Weather, or Settings do. A project's own design rules or brand system override anything here, including default colors and fonts.

## Core principles

1. **Hierarchy.** The main task is obvious. Each view has one purpose and one primary action. Controls and chrome defer to content.
2. **Harmony.** Color, type, spacing, and motion come from one set of tokens, so every part feels like the same product.
3. **Consistency.** Follow conventions people already know. The same action has the same name, icon, and position everywhere.

Underneath all three: clarity without clutter. Never add text to explain what the UI already shows. Put secondary explanations off the page: a brief tooltip for a label, a popover for anything with structure; on touch screens they open on tap. On marketing pages, don't leave space empty: fill it with text, images, or animation, and keep whitespace only where it makes the page cleaner and easier to read. App screens follow Apple's spacing instead.

## How to apply

**Building UI**
1. Check the project for an existing design system or component. Reuse before creating.
2. If the project has nothing suitable, look in the Nam library before writing from scratch. Use the published site, not a local path:
   - Search: `npx shadcn@latest search https://namtran6701.github.io/r/registry.json -q "<what you need>"`. Try a few short terms; many designs are listed only by name and category.
   - Read the code: `npx shadcn@latest view https://namtran6701.github.io/r/<name>.json`.
   - Copy it in: `npx shadcn@latest add https://namtran6701.github.io/r/<name>.json`. This needs shadcn set up in the project, and brings the theme tokens and npm packages along.
   - The copied code belongs to the project. Adapt it to the project's design system and these principles.
   - If nothing fits or the site is unavailable, build it from the principles.
3. Read [foundations.md](foundations.md) for tokens: color roles, type styles, spacing, motion.
4. Read [patterns.md](patterns.md) for the flows involved: forms, loading, feedback, destructive actions, navigation.
5. Read [components.md](components.md) for each component you build or use.
6. Read [data.md](data.md) for any chart, KPI tile, data table, or dashboard, and [charts.md](charts.md) to pick the chart form.
7. Run the checklist below before calling it done.

**Reviewing UI**
1. Walk the checklist below, then check the Do/Don't lines in the relevant sections.
2. Report findings by severity: broken (accessibility, missing states) first, then inconsistencies, then polish.

## Index

| File | Covers |
|---|---|
| [foundations.md](foundations.md) | Color roles, system palette, increased contrast, typography and tracking, layout, whitespace, motion, icons, accessibility, writing, dark mode, materials |
| [patterns.md](patterns.md) | Feedback, loading, refresh, forms, actions, destructive actions, interruptions and unsaved changes, navigation structure, search, undo, launch and onboarding, permissions, settings, sharing, edge states |
| [components.md](components.md) | Buttons, text and search fields, alerts, confirmation dialogs, sheets, popovers, toasts, tooltips, menus, context menus, swipe actions, switches, checkboxes and radios, segmented controls, steppers, sliders, pickers, progress, badges, top bars, tab bars and sidebars, grouped lists, cards, empty states |
| [data.md](data.md) | Dashboard hierarchy, KPI tiles, message-first chart choice and chart sequences, chart choice, creative forms and polish, Apple-style chart anatomy, annotations, chart marks, honesty check, series colors, accessibility, tables, number formatting, uncertainty and sample size, render check, data states, charts in video |
| [charts.md](charts.md) | Apple chart catalog: which form each Apple app uses for which question, gauges, pies |

## AI slop tells

Patterns that make a design read as AI-generated. Each rule lives in the section linked; this list is for review passes.

- **Type:** Instrument Serif or similar trendy display serifs; one italic word in the headline; overused eyebrows; pills above the headline; numbered sections ([foundations](foundations.md#typography)).
- **Copy:** the words "quiet" and "real"; two-word sentences; little dots between words; made-up stats ([writing](foundations.md#writing), [emphasis](foundations.md#key-phrase-emphasis)).
- **Layout:** everything in a card; three icon cards in a row; colored left borders ([layout](foundations.md#layout-and-spacing), [cards](components.md#cards)).
- **Surface:** cream backgrounds; blurry glows behind the hero; dithering ([backgrounds](foundations.md#backgrounds)).
- **Data:** a gauge or donut for an unbounded number, or a decorative ring; a colored delta pill on every tile; titles that name the dataset instead of the takeaway; legends on line charts where direct labels fit; status colors used as arbitrary series colors ([data](data.md)).
- **Icons and motion:** sparkle icons; arrows on every button; decorative pulsing dots (a pulse is only for genuinely ongoing activity); sections fading in on scroll ([icons](foundations.md#icons), [buttons](components.md#buttons), [motion](foundations.md#motion)).

## Checklist

- Every relevant state exists: hover, pressed, focus, disabled, loading, empty, error, success.
- Tested with long text, zero items, one item, and many.
- Keyboard only works end to end, focus is visible, Escape dismisses overlays.
- Touch targets are at least 44 × 44px.
- Light mode only unless the user asks for dark. Text meets WCAG AA (4.5:1 below 18px, 3:1 at 18px and up or bold): use the role tokens, which already pass, never `system-*` or `chart-*` colors for text, and check any custom pair.
- Hero and section copy on marketing pages emphasizes its 1–3 key words by weight, not whole sentences.
- Any widely recognizable brand or company shows its logo, not text.
- Colors come from role tokens; status color always pairs with text or an icon.
- One or two `accent`-filled buttons per view, one per toolbar. Switches are green, tinted text and icons use `link`, and other bar icons and text are monochrome `label`.
- Text uses named type styles in rem, spacing uses the scale. Controls (buttons, menu items, segments, section headers) use title case; headings and body use sentence case.
- Buttons and other touch controls are capsules; nested corners are concentric (inner radius = outer radius minus padding).
- Motion uses springs. Reduced motion removes the bounce and turns movement into a cross-fade.
- Reduced transparency replaces blur with the solid surface color.
- No horizontal scroll at phone width.
- No copy the UI already communicates; extra context lives in a tooltip or popover.
- Feedback happens in place (the button or row changes); no toast where in-place feedback works.
- Sheets guard unsaved changes on every way of dismissing them.
- No colored accent stripes (thick left or top borders) on cards, banners, or tiles. For segment or persona identity, tint the whole card (soft color wash plus same-hue hairline border).
- Dashboards: the key number is top-left and largest, every KPI has context (vs period or target), chart titles state the takeaway, numbers are right-aligned with tabular figures.
- Charts in reports and decks: the takeaway sentence was written first, the form proves it, and a sequence's titles alone tell the story.
- Charts: a common form (bar, line, point, range) unless a novel one is central to the view and taught; base size shown; a source line on reports and published analysis; palette tested for color blindness; text alternative states the takeaway.
- Charts were opened in the browser (or rendered as stills, for video) and screenshotted at desktop and phone width: the takeaway reads in five seconds, no labels collide or clip, and values match the source.
- None of the [AI slop tells](#ai-slop-tells).
- Marketing pages: no empty areas without a purpose; whitespace separates, frames, or aids reading. Side-by-side boxes balance in height.

## Apple references

- HIG: [Color](https://developer.apple.com/design/human-interface-guidelines/color), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Charts](https://developer.apple.com/design/human-interface-guidelines/charts), [Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- WWDC22: [Design an effective chart](https://developer.apple.com/videos/play/wwdc2022/110340/), [Design app experiences with charts](https://developer.apple.com/videos/play/wwdc2022/110342/); WWDC23: [Explore pie charts and interactivity in Swift Charts](https://developer.apple.com/videos/play/wwdc2023/10037/)
- [Apple Design Resources](https://developer.apple.com/design/resources/) for exact color values and UI kits.
