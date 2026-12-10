# Foundations

The tokens every pattern and component is built from. Values are Apple's own (HIG, 2025 values), used as is; a project brand replaces the values, never the roles. When something isn't covered here, do what Apple's apps do (Health, Fitness, Stocks, Weather, Settings).

## Color

Name colors by role, never by value. Components reference roles only, so theming and dark mode change tokens, not code. The palette is Apple's: black, white, and system grays, one blue accent for interaction, and color otherwise reserved for meaning.

| Role | Light | Dark | Use |
|---|---|---|---|
| `label` | #000000 | #ffffff | Primary text |
| `secondary-label` | rgb(60 60 67 / 0.6) | rgb(235 235 245 / 0.6) | Supporting text, metadata |
| `separator` | rgb(60 60 67 / 0.29) | rgb(84 84 88 / 0.6) | Dividers, borders |
| `fill` | rgb(118 118 128 / 0.12) | rgb(118 118 128 / 0.24) | Secondary buttons, selected and pressed backgrounds, chips, input fields |
| `surface` | #ffffff | #1c1c1e | Cards, grouped lists, dialogs, panels |
| `canvas` | #f2f2f7 | #000000 | Page background |
| `accent` | #0088ff | #0091ff | Primary buttons, selected segments and tabs, focus rings |
| `on-accent` | #ffffff | #ffffff | Text and icons on `accent` |
| `link` | #0088ff | #0091ff | Text links |
| `switch-on` | #34c759 | #30d158 | The track of a switch that is on |
| `destructive` | #ff383c | #ff4245 | Delete, irreversible actions, errors |
| `success` | #34c759 | #30d158 | Confirmation |
| `warning` | #ff8d28 | #ff9230 | Caution |
| `info` | #0088ff | #0091ff | Neutral notices |

- Values are Apple's 2025 system colors and semantic colors in their default appearance. `secondary-label`, `separator` and `fill` are translucent, as in iOS, so they adapt to whatever sits behind them.
- `accent` is the app's one tint, as in Apple's apps: the background of the primary action, the selected segment or tab, and focus rings. It never decorates, and it never replaces a status color. Switches use `switch-on` (green), links use `link`, and icons and text in bars stay monochrome `label`.
- Use a status color only for that status, always paired with text or an icon. Apps get these tokens, and Tailwind classes like `text-label` and `bg-surface`, by installing the `nam-theme` registry item.
- Check contrast only for custom color pairs that Apple doesn't define.

✅ Do: `color: var(--secondary-label)`; a blue Done button and gray secondary buttons.
❌ Don't: hardcode hex in components, use destructive red for emphasis, or fill several buttons in one view with `accent`.

## Dark mode

Build light mode only. Do not build dark mode, a theme toggle, or `prefers-color-scheme` handling unless the user explicitly asks. The Dark column above and the rules below apply only when they do.

Dark mode is its own palette, not an inversion.

- Black canvas, #1c1c1e surfaces, and lighter grays for raised layers, as in Apple's apps. Show elevation with lighter surfaces, not shadows.
- Status and chart colors switch to Apple's brighter dark variants.
- Respect `prefers-color-scheme` and offer a manual override.

- Grouped layouts (Settings style) put content on `surface` blocks; plain layouts put content straight on the black canvas, as Apple's plain dark background does.

## Materials

Apple's Liquid Glass: translucent glass is the layer of controls and navigation that floats over content (tab bars, toolbars, sticky headers, floating buttons, sheets). Content itself is never glass.

- Glass takes its color from what's behind it. Tint only the primary action with `accent`; leave the rest neutral.
- Regular glass is the default. Apple publishes no numbers; approximate it with about 55–70% `surface`, a 16–24px backdrop blur, and a slight saturation boost. Panels with a lot of text use a thicker material (more surface, more blur).
- Bars have no divider line. When content scrolls under a floating bar, a soft scroll edge effect (a short blur or fade strip, shown only while content is underneath) separates them, one per view.
- Never put glass on content, behind long text, or on top of other glass.
- Under `prefers-reduced-transparency`, replace the material with the solid surface color.

✅ Do: a floating tab bar with `color-mix(in srgb, var(--surface) 65%, transparent)`, a backdrop blur, and a scroll edge fade under it.
❌ Don't: glass cards, glass behind body text, a hairline border on a glass bar, or every toolbar button tinted blue.

## Backgrounds

Flat canvas and surface colors stay the default because they never compete with content. Give hero and feature sections identity with a layered background instead: pitch sites, landing heroes, and section openers that set context, never app screens or dense data.

- Comp 2 to 4 images tied to the subject into one layer, then tint it once: darks to a dark gray (never `#000`), lights to a neutral off-white (never cream or beige). Keep it low contrast so the layer reads as atmosphere and the foreground carries the frame.
- Add a static texture on top at low opacity: paper or newsprint grain, never dithering or halftone gradients. Nothing in the background animates on its own.
- Text holds 4.5:1 over the brightest spot by itself, with no scrim. If it falls short, lower the tint's light end or blur the layer until it passes.
- Keep long reading areas on a flat surface.

✅ Do: a pricing-report hero over tinted scans of charts and newsprint with a faint grain; a muted duotone collage of the client's storefront and product behind a bold headline.
❌ Don't: a scrim, gradient box, or solid band to rescue text; unrelated stock imagery; full-contrast photos behind text; layered backgrounds on every section; or blurry color glows and gradient blobs behind the hero.

## Typography

Font stack: `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`, which renders San Francisco on Apple devices. Sizes and leading follow Apple's Dynamic Type scale (iOS points as px); Display is the one web-only addition. No trendy display serifs (Instrument Serif and its look-alikes) unless the brand requires them. Use named styles, never ad hoc sizes. Set sizes in rem so text follows the browser font-size setting; values below are px at the 16px default.

| Style | Size / line height | Weight | Emphasized | Use |
|---|---|---|---|---|
| Display | clamp(40px, 6vw, 64px) / 1.05 | 700 | 700 | Hero headline on marketing pages, once per page |
| Large Title | 34px / 41px | 700 | 700 | Page title in apps and dashboards |
| Title 1 | 28px / 34px | 400 | 700 | Section title |
| Title 2 | 22px / 28px | 400 | 700 | Subsection, dialog title |
| Title 3 | 20px / 25px | 400 | 600 | Group title, chart title |
| Headline | 17px / 22px | 600 | 600 | Card title, list group header |
| Body | 17px / 22px | 400 | 600 | UI text; long reads use 17px / 24px |
| Callout | 16px / 21px | 400 | 600 | Callouts, supporting text |
| Subhead | 15px / 20px | 400 | 600 | Controls and tabs; buttons use the emphasized weight |
| Footnote | 13px / 18px | 400 | 600 | Metadata, helper text |
| Caption | 12px / 16px | 400 | 600 | Labels, chips, timestamps, axis text |
| Caption 2 | 11px / 13px | 400 | 600 | Dense secondary labels only |

- Weights are Apple's: Regular by default, the Emphasized weight when a style needs more presence. Large Title ships at 700 because Apple's navigation titles render bold. Hierarchy comes from size and weight, not color alone.
- Capitalization follows Apple: title case for button labels, menu items, segment labels, column headings, alert buttons, and list section headers; sentence case for headings that read as sentences, body text, alert messages, and helper text. Let text wrap; never truncate content people need.
- The headline opens the section. No eyebrow labels above titles by default (one per page at most, and only when it adds information), and no pills or badges stacked above the headline.
- Don't number sections ("01", "02") unless the content is a real sequence of steps.

### Key phrase emphasis

In high-impact copy (hero headline and subhead, section titles, key stats), emphasize the words that carry the meaning so a skim still gets the point.

- Emphasize 1–3 words or one short phrase per sentence: the outcome, number, or differentiator. Never whole sentences.
- Emphasize by weight only, as Apple does: semibold in body-size text, bold in titles. No underlines, status colors, or italics, including the lone italic word in a headline.
- At most one emphasized phrase per heading. If everything is emphasized, nothing is.
- Body text stays plain; emphasize there only for a critical warning or term.
- Use `<strong>` for the emphasis so assistive technology gets it too.

- Numbers must be real and sourced. Never invent stats to fill a hero or stat row; mark placeholders as placeholders.

✅ Do: "Cut reporting time by **70%**".
❌ Don't: "**Cut reporting time** by **70%** with **our platform**".

## Layout and spacing

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px. Nothing off the scale.
- Reading width around 60–70 characters.
- Prefer whitespace to decorative containers. Use subtle dividers and restrained shadows. Not everything goes in a card: text, lists, and sections sit on the canvas.
- Avoid the default row of three icon cards. Lay features out from their content: a list, a table, a comparison, or one feature with an image.
- Corners come in Apple's three shape types:
  - **Capsule** (radius is half the height) for buttons, switches, segmented controls, sliders, and bars on touch.
  - **Concentric** for anything nested: inner radius = outer radius minus the padding between them (`max(calc(var(--r-outer) - var(--pad)), 4px)`), so curves stay parallel.
  - **Fixed** only for standalone containers: 26px for cards and sheets; children derive from it concentrically.
- Where supported, add `corner-shape: squircle` inside `@supports` for Apple's continuous curve; `border-radius` stays the baseline.
- Mobile gutters are 16px. Stack cramped columns, keep controls reachable, never scroll horizontally.

## Whitespace

Marketing pages only; app screens use Apple's spacing. Fill the page with purpose. Landing pages and views should not feel empty: use text, images, or animation to put space to work. Leave whitespace only when it earns its place, by separating groups, framing the primary action, or improving readability. Every empty area should make the page look cleaner, not unfinished. Boxes placed side by side should balance: match their heights, rebalance the content between them, or stack them, so a shorter box never leaves a gap below it.

✅ Do: pair a short headline with an image or animation that fills the space beside it.
❌ Don't: leave large blank bands between sections, center a few words in an otherwise empty viewport, or put a short card next to a much taller one.

## Motion

Motion communicates state, hierarchy, and relationships. It never decorates.

All motion uses springs, as in Apple's apps: defined by a perceived duration and a bounce, interruptible, and keeping their velocity when a gesture hands off.

| Spring | Duration | Bounce | Use |
|---|---|---|---|
| Smooth | 0.5s | 0 | The default: dialogs, sheets, popovers, state changes |
| Snappy | 0.5s | 0.15 | Brisk UI feedback: toggles, selection, press release |
| Bouncy | 0.5s | 0.3 | Only at the end of a gesture or a playful moment |

- Never go above 0.4 bounce. Avoid motion on frequent interactions.
- Animate `transform` and `opacity` only. Sheets and menus spring from the control that opened them.
- Let people interrupt motion; a new interaction picks up from the current position.
- Don't fade or slide sections in as they scroll into view. Content is there when people arrive. At most one scroll-driven set piece per page.
- Status dots are static, except a pulse for genuinely ongoing activity (recording, a live call), which stops under reduced motion.
- Keep ambient animation away from reading areas.
- Under `prefers-reduced-motion`, springs lose their bounce and movement on x, y, or z becomes a cross-fade; no blur or depth animation. Feedback must still be understandable without animation.

CSS approximations of the three springs, for transitions that don't need to keep velocity:

```css
--spring-smooth: 0.735s linear(0,0.039,0.127,0.236,0.349,0.455,0.551,0.634,0.705,0.764,0.812,0.852,0.883,0.909,0.929,0.945,0.957,0.967,0.974,0.98,0.985,0.988,0.991,0.993,0.995,0.996,0.997,0.998,0.998,0.999,1);
--spring-snappy: 0.697s linear(0,0.036,0.122,0.233,0.352,0.468,0.574,0.666,0.745,0.81,0.862,0.903,0.935,0.958,0.975,0.987,0.996,1.001,1.004,1.006,1.006,1.006,1.006,1.005,1.004,1.004,1.003,1.002,1.002,1.001,1);
--spring-bouncy: 0.819s linear(0,0.05,0.169,0.319,0.475,0.62,0.745,0.846,0.923,0.977,1.013,1.034,1.044,1.046,1.043,1.037,1.03,1.023,1.016,1.011,1.006,1.003,1.001,0.999,0.998,0.998,0.998,0.998,0.998,0.999,1);
```

Tooling, one per element, never two animating the same one:
- **CSS transitions** for hover and press feedback, using the spring curves above.
- **Motion** (`motion/react`) for all other UI motion, with `{ type: "spring", visualDuration: 0.5, bounce }`: `AnimatePresence` for exits, `layout`/`layoutId` to grow panels from their trigger. Wrap the app in `<MotionConfig reducedMotion="user">`.
- **GSAP** only for editorial set pieces: a scroll-driven hero sequence (one per page), `SplitText` headlines, SVG draw and morph. Never for dialogs, menus, or toasts.

✅ Do: grow a panel from the control that opened it.
❌ Don't: animate width or top, or loop motion near text.

## Icons

- One icon family. Size icons from the text beside them (about 1em to 1.2em) and match the stroke to the text weight (Lucide `strokeWidth` about 1.5 next to Regular text, 2 next to Semibold).
- On the web, use Lucide (`lucide-react`): its thin, even stroke is the closest match to SF Symbols. SF Symbols are licensed for Apple-platform apps; check its terms before using it anywhere else.
- Icons take the color of the text beside them; `accent` only on interactive or selected icons.
- Pair icons with labels unless the meaning is universal: close, search, copy, add, delete, settings.
- Icon-only controls need an accessible name and a tooltip. Decorative icons are hidden from assistive technology.

- The container decides filled or outlined, as in Apple's apps: filled in tab bars and selected states, outlined in toolbars and lists.

❌ Don't: invent metaphors, mix filled and outlined styles within one container, or use sparkle icons to signal AI or "magic".

### Brand logos

When a dashboard or front-end UI shows any widely recognizable brand or company, in any industry, render its logo instead of the name as text. Walmart, Amazon, and Google are examples, not a limit.

- Use the brand's official logo or a logo asset from the project. Don't redraw or approximate it.
- Keep the brand name as `alt` text and as the accessible name.
- Size logos to a consistent height within a view; keep them in their original colors.
- Fall back to the text name only when no logo is available, or the brand isn't widely recognizable.
- The one-icon-family rule above does not apply to brand logos.

## Accessibility

- Touch targets at least 44 × 44px.
- Apple's color values are used as is. Custom pairs meet Apple's floor: 4.5:1 for text below 18px, 3:1 at 18px and up or in bold.
- Visible focus on every interactive element, never hidden behind sticky headers or overlays.
- Full keyboard support; Escape dismisses dialogs, menus, and popovers.
- Accessible names on every control. Semantic HTML before ARIA.
- Never rely on color, hover, icons, or motion alone to carry meaning. Anything shown on hover also opens on tap and on focus.
- Offer a single-pointer alternative to any drag interaction.
- Don't ask people to re-enter information they already gave in the same flow.

✅ Do: test every flow with only a keyboard, then with a screen reader.
❌ Don't: remove focus outlines or put essential actions behind hover.

## Writing

- Use familiar words and the shortest wording that keeps the meaning. Capitalize as [Typography](#typography) says: title case on controls, sentence case elsewhere.
- Include text only when it identifies content, clarifies a choice, enables an action, or explains a necessary next step.
- Front-load the key word in labels and headings.
- Errors say what happened and how to fix it, without blaming the person.
- Write full sentences. No strings of two-word fragments ("Fast. Simple. Done.").
- Separate items with layout or commas, not middle dots ("Fast · Secure · Simple").
- Ban the filler words "quiet" ("quiet confidence", "quietly powerful") and "real" ("real results", "real impact").

✅ Do: "Billing settings", not "Settings for billing".
❌ Don't: use jargon, internal names, slogans, or captions that repeat the heading.
