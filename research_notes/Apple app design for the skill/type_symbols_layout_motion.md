# Apple typography, SF Symbols, layout metrics, corner shapes, and motion (for a web rebuild)

Scope note: researched December 2026. Apple's current design language is still Liquid Glass (introduced WWDC25, iOS/iPadOS/macOS 26). WWDC26 brought "refinements" whose specifics I could not confirm (see Gaps under each section). Primary sources are Apple HIG pages (fetched via their JSON data endpoints), Apple developer documentation, and WWDC session transcripts. Anything from a secondary source is labeled as such.

## Typography: Apple's type scale, tracking, optical sizes, Rounded/Mono, emphasis, large titles

### Takeaway

Apple publishes exact Dynamic Type tables (iOS default "Large": Body 17/22) and an exact SF Pro tracking table by point size; every iOS text style defaults to Regular weight except Headline (Semibold), and "emphasis" is a symbolic bold trait (Bold for Large Title/Title 1/Title 2, Semibold for the rest), never underline. SF Pro is a variable font whose optical size transitions from Text to Display between 17 and 28pt automatically on Apple platforms.

### Cited Findings

**iOS/iPadOS Dynamic Type, default (Large) size** ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)). Tracking column is from Apple's SF Pro tracking table on the same page, looked up at each size, then converted to CSS em (1/1000 em ÷ 1000).

| Style       | Weight   | Size (pt) | Leading (pt) | Emphasized weight | Tracking (1/1000 em / pt) | CSS letter-spacing |
| ----------- | -------- | --------- | ------------ | ----------------- | ------------------------- | ------------------ |
| Large Title | Regular  | 34        | 41           | Bold              | +12 / +0.40               | 0.012em            |
| Title 1     | Regular  | 28        | 34           | Bold              | +14 / +0.38               | 0.014em            |
| Title 2     | Regular  | 22        | 28           | Bold              | -12 / -0.26               | -0.012em           |
| Title 3     | Regular  | 20        | 25           | Semibold          | -23 / -0.45               | -0.023em           |
| Headline    | Semibold | 17        | 22           | Semibold          | -26 / -0.43               | -0.026em           |
| Body        | Regular  | 17        | 22           | Semibold          | -26 / -0.43               | -0.026em           |
| Callout     | Regular  | 16        | 21           | Semibold          | -20 / -0.31               | -0.020em           |
| Subhead     | Regular  | 15        | 20           | Semibold          | -16 / -0.23               | -0.016em           |
| Footnote    | Regular  | 13        | 18           | Semibold          | -6 / -0.08                | -0.006em           |
| Caption 1   | Regular  | 12        | 16           | Semibold          | 0 / 0.0                   | 0                  |
| Caption 2   | Regular  | 11        | 13           | Semibold          | +6 / +0.06                | 0.006em            |

- Point sizes are "based on image resolution of 144 ppi for @2x and 216 ppi for @3x designs" (so 1pt maps to 1 CSS px) ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).

**macOS built-in text styles** ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)):

| Style       | Weight  | Size (pt) | Line height (pt) | Emphasized weight |
| ----------- | ------- | --------- | ---------------- | ----------------- |
| Large Title | Regular | 26        | 32               | Bold              |
| Title 1     | Regular | 22        | 26               | Bold              |
| Title 2     | Regular | 17        | 22               | Bold              |
| Title 3     | Regular | 15        | 20               | Semibold          |
| Headline    | Bold    | 13        | 16               | Heavy             |
| Body        | Regular | 13        | 16               | Semibold          |
| Callout     | Regular | 12        | 15               | Semibold          |
| Subheadline | Regular | 11        | 14               | Semibold          |
| Footnote    | Regular | 10        | 13               | Semibold          |
| Caption 1   | Regular | 10        | 13               | Medium            |
| Caption 2   | Medium  | 10        | 13               | Semibold          |

**Default and minimum text sizes** ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography); same table on [HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)): iOS/iPadOS 17pt default, 11pt minimum; macOS 13 / 10; tvOS 29 / 23; visionOS 17 / 12; watchOS 16 / 12.

**Full SF Pro tracking table** (iOS, iPadOS, visionOS; the macOS table is identical) ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)). Format: size pt = 1/1000 em (pt).

- 6 = +41 (+0.24); 7 = +34 (+0.23); 8 = +26 (+0.21); 9 = +19 (+0.17); 10 = +12 (+0.12); 11 = +6 (+0.06); 12 = 0 (0.0); 13 = -6 (-0.08); 14 = -11 (-0.15); 15 = -16 (-0.23); 16 = -20 (-0.31); 17 = -26 (-0.43); 18 = -25 (-0.44); 19 = -24 (-0.45); 20 = -23 (-0.45); 21 = -18 (-0.36); 22 = -12 (-0.26); 23 = -4 (-0.10); 24 = +3 (+0.07); 25 = +6 (+0.15); 26 = +8 (+0.22); 27 = +11 (+0.29); 28 = +14 (+0.38); 29 = +14 (+0.40); 30 = +14 (+0.40); 31 = +13 (+0.39); 32 = +13 (+0.41); 33 = +12 (+0.40); 34 = +12 (+0.40); 35 = +11 (+0.38); 36 = +10 (+0.37); 37 = +10 (+0.36); 38 = +10 (+0.37); 39 = +10 (+0.38); 40 = +10 (+0.37); 41 = +9 (+0.36); 42 = +9 (+0.37); 43 = +9 (+0.38); 44 = +8 (+0.37); 45 = +8 (+0.35); 46 = +8 (+0.36); 47 = +8 (+0.37); 48 = +8 (+0.35); 49 = +7 (+0.33); 50 = +7 (+0.34); 51 = +7 (+0.35); 52 = +6 (+0.33); 53 = +6 (+0.31); 54 = +6 (+0.32); 56 = +6 (+0.30); 58 = +5 (+0.28); 60 = +4 (+0.26); 62 = +4 (+0.24); 64 = +4 (+0.22); 66 = +3 (+0.19); 68 = +2 (+0.17); 70 = +2 (+0.14); 72 = +2 (+0.14); 76 = +1 (+0.07); 80 to 96 = 0.
- Apple's footnote: "Not all apps express tracking values as 1/1000 em." ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)). The page also contains separate SF Pro Rounded, New York, and tvOS tracking tables, which I did not extract (see Gaps).

**Optical sizes (Text vs Display)**

- Older guidance (pre-2020): "We designed SF Text for small sizes below 20 points and SF Display for 20 points and above." ([WWDC20 "The details of UI typography"](https://developer.apple.com/videos/play/wwdc2020/10175/)).
- Current: "with SF Pro becoming a variable font, there is no hard break around 20 points anymore and the design now transitions from Text to Display between 17 and 28 points." Tracking tables were updated for 17 to 28pt accordingly ([WWDC20](https://developer.apple.com/videos/play/wwdc2020/10175/)).
- HIG today: system fonts support "dynamic optical sizes" that merge Text and Display optical sizes and weights "into one continuous design"; discrete optical sizes are only needed if a design tool lacks variable-font support ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).
- On Apple platforms this is "entirely automatic. We take care of keeping the optical size and point size values in sync." ([WWDC20](https://developer.apple.com/videos/play/wwdc2020/10175/)).
- Secondary and conflicting: a community implementation claims the font's avar table moves Text to Display between 19 and 24pt and clamps opsz to 17 to 96 ([iufb/reach PR #282](https://github.com/iufb/reach/pull/282)); this conflicts with Apple's 17 to 28pt statement. Prefer Apple's figure.

**Leading adjustments**: "In iOS and macOS, tight leading decreases the line height by two points, while loose leading increases the line spacing by two points. In watchOS, the adjustment is reduced to one point." Body example: 22pt default, 20pt tight, 24pt loose ([WWDC20](https://developer.apple.com/videos/play/wwdc2020/10175/)).

**Custom tracking rule**: "If you have to work with custom tracking in your UI, remember that it should be size specific" ([WWDC20](https://developer.apple.com/videos/play/wwdc2020/10175/)). Preferred way to fit a string is automatic tightening with the tight tracking table (`allowsTightening(true)`), not manual letter-spacing ([WWDC20](https://developer.apple.com/videos/play/wwdc2020/10175/)).

**Weights**: "Prefer Regular, Medium, Semibold, or Bold. Avoid Ultralight, Thin, and Light". Emphasized variants come from the bold symbolic trait (`bold()` / `traitBold`); emphasized weights can be Medium, Semibold, Bold, or Heavy ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).

**Liquid Glass era (2025) typography change**: "Typography has been refined to strengthen clarity and structure, now bolder and left-aligned to improve readability in key moments like alerts and onboarding." ([WWDC25 "Get to know the new design system"](https://developer.apple.com/videos/play/wwdc2025/356/)).

**Families: Rounded, Mono, New York**

- SF family includes SF Pro, SF Compact, SF Arabic, SF Armenian, SF Georgian, SF Hebrew, and SF Mono; rounded versions exist for all but SF Mono. "Use rounded variants to match soft UI elements or to give text an alternative voice." watchOS uses SF Compact; complications use SF Compact Rounded. New York is the serif companion ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).
- "Keep the number of typefaces low" ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).

**Tabular digits**: SwiftUI `monospacedDigit()` "Modifies the fonts ... to use fixed-width digits, if possible, while leaving other characters proportionally spaced"; it exists so you can "align numbers of the same size in a table-like arrangement. This feature is also known as 'tabular figures'" ([SwiftUI monospacedDigit()](<https://developer.apple.com/documentation/swiftui/view/monospaceddigit()>)).

**Large title collapse**: "By default, a large title transitions to a standard title as people begin scrolling the content, and transitions back to large when people scroll to the top" (`UINavigationBar.prefersLargeTitles`). Titles: "keep the title under 15 characters long" and don't title a window with the app name ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars), updated Dec 16, 2025).

**Dynamic Type scaling target**: "give people the option to enlarge text by at least 200 percent (or 140 percent in watchOS apps)" ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)).

**Contrast thresholds as Apple states them**: up to 17pt all weights 4.5:1; 18pt and up 3:1; bold any size 3:1 ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)).

### Inferences

- Body/Headline 17/22 is a 1.294 line-height ratio; Large Title 34/41 = 1.206; Caption 2 11/13 = 1.18. Apple's UI leading is tight; a 1.6 reading line-height is a web convention, not Apple's (Apple's "loose" Body is only 24/17 = 1.41).
- HIG lists Large Title as Regular weight, yet the navigation-bar large titles in Apple's own apps (Settings, Mail, Health) visibly render bold. This is my observation, not sourced; the system navigation bar appears to use the emphasized (Bold) variant. Treat "Large Title = Bold 34" as what apps ship and "Regular" as the raw text style.
- Apple's emphasis mechanism is weight (bold trait) plus size and color hierarchy. Nothing in HIG Typography recommends underline for emphasis; on Apple platforms underline is not a heading device.

### Gaps

- Did not extract the SF Pro Rounded, New York, or tvOS tracking tables, nor the xSmall to AX5 Dynamic Type tables (all on the HIG Typography page, beyond what I fetched).
- No Apple source found stating exactly which apps use SF Pro Rounded for numerals (Fitness/Activity/Health). HIG only says "soft UI elements" and watch complications. Open.
- Whether WWDC26 changed any type table values: the WWDC26 design guide only says "New platform design refinements improve consistency, readability, and accessibility" ([WWDC26 design guide](https://developer.apple.com/wwdc26/guides/design/)). Open.
- No Apple source on SF Mono usage rules beyond family membership.

## Web mapping: does -apple-system / system-ui give SF optical sizing and tracking on the web?

### Takeaway

`system-ui` / `-apple-system` render SF Pro on Apple devices, and Apple also standardized `ui-rounded`, `ui-serif`, `ui-monospace`; but no source confirms browsers apply SF's `trak` (tracking) table, and Chromium explicitly bypasses it. Apply Apple's tracking manually per style via `letter-spacing` in em, and expect optical sizing to follow `font-optical-sizing: auto` only where the engine passes size to opsz (unconfirmed for Safari).

### Cited Findings

- "WebKit introduced the -apple-system font family so that you can use it to use San Francisco font in CSS ... Now the -apple prefixed version has a standard name: system-ui. And ... we're bringing a new set of CSS font family names, like ui-rounded, ui-serif and ui-monospace to Apple platforms." ([WWDC20](https://developer.apple.com/videos/play/wwdc2020/10175/)).
- Chromium 83 exposed variable axes of macOS `system-ui` (`opsz`, `GRAD`, `YAXS` on Catalina+); its examples set opsz manually via `font-variation-settings: 'opsz' 20`, the font's default opsz is 20, and the article does not say opsz follows size automatically. Chromium bypasses CoreText/Skia metrics for fonts with a `trak` table, so shaping "does not factor in trak values" ([web.dev, Chromium 83](https://web.dev/blog/more-variable-font-options-in-chromium-83)).
- Secondary: SF (`SFNS.ttf`, what `system-ui` resolves to on macOS) has an AAT `trak` table that Skia/HarfBuzz never apply, so a non-CoreText renderer had to apply tracking manually ([compose-rust PR #575](https://github.com/DarkPyonix/compose-rust/pull/575)).
- Historical bug: Firefox 90 on Big Sur/Apple Silicon showed "excessive letter spacing" for `-apple-system`; fixed ([Mozilla bug 1721612](https://bugzilla.mozilla.org/show_bug.cgi?id=1721612)).
- Do not embed system fonts in apps ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)); SF fonts are licensed for Apple-platform app use only ([Apple Design Resources License](https://developer.apple.com/support/downloads/terms/apple-design-resources/Apple-Design-Resources-License-20230621-English.pdf)), so self-hosting SF Pro for non-Apple visitors is not permitted.

### Inferences

- Practical CSS: per text style set `font-size` (rem), `line-height` (Apple leading ÷ size), `font-weight`, and `letter-spacing` from the em column above. On non-Apple OSes `system-ui` falls back to Segoe UI / Roboto, where SF tracking values are slightly wrong but small enough to be harmless; you could scope them to Apple platforms only if exactness matters.
- Risk of double-counting: if a given Safari version does apply `trak` through CoreText, manual letter-spacing would over-tighten. Verify by rendering 17px `system-ui` text in Safari with and without `letter-spacing: -0.026em` against an iOS screenshot.
- Tabular digits on the web: `font-variant-numeric: tabular-nums` is the CSS equivalent of `monospacedDigit()`. Rounded numerals: `font-family: ui-rounded, system-ui` (Apple-only; falls back elsewhere).

### Gaps

- No primary source (WebKit blog or docs) found that states whether Safari applies SF's `trak` table or ties `opsz` to font-size for `system-ui`. Open; needs a manual rendering test.
- No source on `font: -apple-system-body` (WebKit's Dynamic Type CSS keyword) was fetched. Open.

## SF Symbols: weights, scales, rendering modes, animations, licensing

### Takeaway

SF Symbols has 7,000+ symbols in 9 weights matching SF font weights and 3 scales defined relative to SF cap height; symbols should take the weight and point size of adjacent text, with scale adjusting emphasis. Four rendering modes plus gradients, variable color, and a set of purposeful animations exist. Licensing limits SF Symbols to Apple-platform app use and bans them in logos/app icons, so on the web an approximation library is required.

### Cited Findings

- Nine weights "from ultralight to black" each correspond to an SF font weight, "which helps match symbols with adjacent text." Three scales, small, medium (default), large, "defined relative to the cap height of the San Francisco system font"; "Specifying a scale lets you adjust a symbol's emphasis compared to adjacent text, without disrupting the weight matching with text that uses the same point size." ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)).
- Rendering modes ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)):
  - Monochrome: one color for all layers.
  - Hierarchical: one color, opacity varied by layer hierarchy.
  - Palette: two or more colors, one per layer.
  - Multicolor: intrinsic colors to enhance meaning (e.g. green `leaf`, red `trash.slash`).
  - Gradients (SF Symbols 7+): a linear gradient from one source color across all modes; looks best at larger sizes.
- Variable color: represents a value that changes over time (capacity, strength). "Use variable color to communicate change, don't use it to communicate depth." ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)).
- Variants: outline (most common, "resembling the appearance of text"), fill, slash (unavailable), enclosed. "The view that displays a symbol determines whether to use outline or fill": iOS tab bars prefer fill, toolbars use outline ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)).
- Animations: Appear, Disappear, Bounce (plays once by default), Scale (persists), Pulse (opacity), Variable Color (cumulative or iterative), Replace (down-up, up-up, off-up), Magic Replace (now the default replace; falls back to down-up), Wiggle, Breathe (opacity and size), Rotate (whole or parts), Draw On/Draw Off (SF Symbols 7+; whole, by layer, or individually). Guidance: "Apply symbol animations judiciously", animations must "serve a clear purpose", "Consider your app's tone" ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols), change log Jul 28, 2025). HIG Motion: "Consider using animated symbols where it makes sense" ([HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion)).
- Current release: "over 7,000 symbols", "nine weights and three scales, automatically align with text" ([WWDC26 design guide](https://developer.apple.com/wwdc26/guides/design/), naming it SF Symbols 8). Conflict: my fetch of [developer.apple.com/sf-symbols](https://developer.apple.com/sf-symbols/) reported the version as "SF Symbols 27"; the version label is unverified, the 7,000+ count agrees. That page also lists Variable Draw (progress via Draw annotation).
- Licensing: HIG says to "understand the terms and conditions for using SF Symbols, including the prohibition against using symbols, or images that are confusingly similar, in app icons, logos, or any other trademarked use"; symbols depicting Apple products can't be customized ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)). The Apple Design Resources license is scoped to "macOS, iOS, watchOS, tvOS, and/or visionOS application uses" ([License PDF](https://developer.apple.com/support/downloads/terms/apple-design-resources/Apple-Design-Resources-License-20230621-English.pdf)). Community answers say use on non-Apple platforms (e.g. a Windows SaaS app) is not licensed ([Apple forums 757407](https://developer.apple.com/forums/thread/757407); not an official statement).

### Inferences

- Web rebuild rule: size the icon to the adjacent text's font-size (medium scale roughly equals cap-height-plus-overshoot of the text), and map text weight to stroke width (e.g. Lucide `strokeWidth` ~1.5 for Regular, ~2 for Semibold, ~2.25 for Bold). The stroke mapping is my inference; Apple publishes no stroke-width numbers.
- Apple pairs filled symbols for selected tab-bar items with outline symbols in toolbars, sometimes on the same screen, so "never mix filled and outlined in one view" is stricter than Apple.

### Gaps

- The exact SF Symbols license text was not retrieved (only the Design Resources license and forum views). Open.
- No published point sizes per context (e.g. tab bar symbol size); Apple ties size to text style rather than fixed px.

## Layout: margins, readable width, hit targets, safe areas, list metrics, spacing

### Takeaway

Apple publishes hit targets (44x44pt default, 28x28pt minimum on iOS) and padding guidance (about 12pt around bezeled elements, about 24pt around unbezeled ones), but does not publish margin or readable-width numbers in the HIG; those come from system layout guides. iOS 26 list rows grew from 44pt to 52pt by default (secondary source).

### Cited Findings

- Control sizes ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)): iOS/iPadOS 44x44 default, 28x28 minimum; macOS 28x28 / 20x20; tvOS 66x66 / 56x56; visionOS 60x60 / 28x28; watchOS 44x44 / 28x28.
- "it works well to add about 12 points of padding around elements that include a bezel. For elements without a bezel, about 24 points of padding works well around the element's visible edges." ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)).
- Safe area: "The area within a window that isn't covered on the edge by a hardware feature or another view ... like a toolbar, tab bar, or status bar"; respect system safe areas, margins, and layout guides; system guides exist for standard margins and to "restrict the width of text for optimal readability" (no number given) ([HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout), updated Sept 9, 2026).
- "Determine layout based on size classes, not device type or orientation"; put the most important items "near the top and leading side" ([HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout)).
- Liquid Glass layout: instead of a solid background beneath controls, "use a scroll edge effect to visually elevate controls above content"; extend full-screen backgrounds under sidebars, toolbars, and tab bars ([HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout)). "Scroll edge effects reinforce that boundary, replacing hard dividers with subtle blur"; soft is the default on iOS/iPadOS, hard mostly on macOS; one per view ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- "Instead of relying on decoration, hierarchy should be expressed through layout and grouping." ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Toolbars: group items by function and frequency, "aim for a maximum of three" groups; keep text-labeled actions separate from symbol actions ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- Secondary (developer forum, not Apple-authored): "The default cell height is 44pt in iOS 18 and 52pt in iOS 26" for `UIListContentConfiguration` cells; default top/bottom layout margin is 15pt and values below it have no effect ([Apple forums 797389](https://developer.apple.com/forums/thread/797389)).
- Secondary: developers report `readableContentGuide` is noticeably wider on iOS 26.x iPad than on iOS 18 ([Apple forums 812856](https://developer.apple.com/forums/thread/812856)).
- Typical tvOS numbers for completeness: inset content 60pt top/bottom and 80pt sides; grid spacing 40pt horizontal, 100pt minimum vertical ([HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout)).

### Inferences

- A 16px mobile gutter is consistent with widely cited iPhone layout margins, but I found no Apple primary source for the 16pt (compact) / 20pt (regular) margin values. Treat them as conventional, not sourced.
- For an iOS 26 look on the web, list rows should be about 52px tall with 15px vertical padding, not 44px.

### Gaps

- No primary source for standard margins (16/20pt), readable content width (commonly cited ~672pt), inset-grouped list side inset, or inset-grouped corner radius in iOS 26. Open.
- No Apple-published spacing scale (Apple does not publish a 4/8pt grid).

## Corners: continuous curvature, concentricity, capsules, web approximation

### Takeaway

The 2025 design system defines three shape types: fixed radius, capsule (radius = half height), and concentric (radius = parent radius minus padding), all drawn with Apple's continuous curvature. On the web, `corner-shape: squircle` exists only in Chromium (139+), so use `border-radius` as baseline, progressive-enhance with `corner-shape`, and compute nested radii as outer minus padding.

### Cited Findings

- "We use three shape types to build concentric layouts: fixed shapes have a constant corner radius. Capsules use a radius that's half the height of the container. And concentric shapes calculate their radius by subtracting padding from the parent's." ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- "By aligning radii and margins around a shared center, shapes can comfortably nest within each other." Nested containers like artwork in a card: "Its shape probably needs to be concentric"; watch for corners that feel "too pinched or flared" ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Capsules appear in sliders, switches, bars, buttons, "and the rounded corners of grouped table views"; on desktop "they're best used for standout actions". macOS: Mini/Small/Medium controls stay rounded rectangles; Large and the new X-Large use capsules ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Near device edges: phones use "a capsule with extra margin"; iPad and Mac use "a concentric shape that aligns with the window edge" ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- SwiftUI `ConcentricRectangle` (iOS/macOS 26+): corners can be squared, fixed, concentric, or concentric with a minimum radius; when a corner is far from the container corner the computed radius may be zero, so use `concentric(minimum:)`; example: Notes Format sheet has fixed-radius top corners and device-concentric bottom corners ([SwiftUI ConcentricRectangle](https://developer.apple.com/documentation/swiftui/concentricrectangle)).
- Continuous corner curve is a system API since iOS 13 / macOS 10.15 (`CALayerCornerCurve.continuous`) ([Apple docs](https://developer.apple.com/documentation/quartzcore/calayercornercurve/continuous)).
- Web: `corner-shape` (including `squircle` and `superellipse()`) ships in Chrome/Edge 139 (first released 2025-08-05); Firefox does not support it; Safari unsupported through current caniuse data ([caniuse corner-shape: squircle](https://caniuse.com/mdn-css_properties_corner-shape_squircle); [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/corner-shape); [squircle.js guide, 2026](https://squircle.js.org/blog/squircles-in-css)). Recommended pattern: `border-radius` baseline, `corner-shape` inside `@supports` ([Smashing Magazine, Mar 2026](https://www.smashingmagazine.com/2026/03/beyond-border-radius-css-corner-shape-property-ui/)); SVG clip-path fallback for exact cross-browser squircles ([squircle.js guide](https://squircle.js.org/blog/squircles-in-css)).

### Inferences

- Web concentric rule: `inner-radius = max(outer-radius - padding, minimum)`; e.g. a 24px-radius card with 8px padding holds 16px-radius content. A capsule is `border-radius: 9999px`.
- With `corner-shape: squircle`, the same `border-radius` value looks visually smaller than a circular arc, so Chromium users would see slightly tighter corners than Safari users; pick radii that look right in the fallback (Safari is the majority of Apple-device traffic).

### Gaps

- No Apple-published numeric radii for iOS 26 cards, sheets, buttons, or grouped lists. Open.
- No Apple source on the exact continuous-curve math; superellipse exponent equivalence is undocumented.

## Motion: springs, presets, interruptibility, Reduce Motion, web mapping

### Takeaway

Apple's model is springs parameterized by perceptual duration and bounce; SwiftUI's default animation is a spring, and presets are `.smooth` (bounce 0), `.snappy` (0.15), `.bouncy` (0.3), each with default duration 0.5s. Bounce 0 is the general-purpose choice, values above ~0.4 are discouraged, and springs preserve velocity so animations are interruptible and pick up gesture momentum. Reduce Motion means tighter springs and fades, not zero motion.

### Cited Findings

- Two parameters: "duration and bounce"; bounce range -1.0 to 1.0; negative = flattened/overdamped, useful for decaying velocity like scrolling ([WWDC23 "Animate with springs"](https://developer.apple.com/videos/play/wwdc2023/10158/)).
- Duration is "a perceptual duration that is chosen to be predictable"; settling duration is longer and unpredictable; "you shouldn't wait for the settling duration for user-facing changes" ([WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/)).
- Springs are "the default animation in SwiftUI"; bounce 0 is "a great general purpose spring that's the most versatile"; ~15% "the long tail feels a little more brisk"; ~30% "noticeable bounciness"; "be cautious about using values higher than around 0.4"; use bounce for playful character or "at the end of a gesture" ([WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/)).
- Presets: `snappy(duration: 0.5, extraBounce: 0.0)` with "base bounce of 0.15" ([snappy docs](<https://developer.apple.com/documentation/swiftui/animation/snappy(duration:extrabounce:)>)); `bouncy(duration: 0.5, extraBounce: 0.0)` with "base bounce of 0.3" ([bouncy docs](<https://developer.apple.com/documentation/swiftui/animation/bouncy(duration:extrabounce:)>)); `smooth` has "a predefined duration and no bounce" ([Spring docs](https://developer.apple.com/documentation/swiftui/spring)).
- Physics conversion: `Spring(duration: 0.5, bounce: 0.3)` gives mass 1.0, stiffness 157.9, damping 17.6; `Spring(mass: 1, stiffness: 100, damping: 10)` gives duration 0.63, bounce 0.5 ([Spring docs](https://developer.apple.com/documentation/swiftui/spring)). Formulas consistent with both examples: mass = 1, stiffness = (2π / duration)², damping = 4π(1 − bounce) / duration for bounce ≥ 0, so dampingRatio = 1 − bounce ([WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/); I verified the positive-bounce formula numerically against Apple's two doc examples).
- Velocity: springs "can start with any initial velocity"; SwiftUI "will now automatically track velocities any time a gesture is changing properties"; on retarget, the spring uses current velocity so "interruptions feel smooth and natural" ([WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/)). UIKit/Core Animation equivalents: `UIView.animate(duration:bounce:)`, `CASpringAnimation(perceptualDuration:bounce:)` ([WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/)).
- HIG Motion principles: add motion purposefully; make motion optional; "Aim for brevity and precision in feedback animations"; "generally avoid adding motion to UI interactions that occur frequently"; "Let people cancel motion"; Liquid Glass motion responds to direct touch "with greater emphasis" and is "more subdued" with a trackpad. HIG Motion gives no durations ([HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion), updated Sept 9, 2025).
- Liquid Glass transitions: sheets/menus "spring from the action itself"; a dragged-up sheet's glass "recedes, becoming more opaque and gently growing in size"; interrupting tasks pair glass with a dimming layer ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Reduce Motion: reduce "automatic and repetitive animations, including zooming, scaling, and peripheral motion"; best practices: "Tightening animation springs to reduce bounce effects", "Tracking animations directly with people's gestures", "Avoiding animating depth changes in z-axis layers", "Replacing transitions in x-, y-, and z-axes with fades", "Avoiding animating into and out of blurs" ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)).
- Avoid sustained oscillation near 0.2 Hz (visionOS) ([HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion)).
- Web, Motion library: `visualDuration` (time to visually reach target, incorporates interrupted velocity) and `bounce` (default 0.25, range -1 to 1, 0 = critically damped); setting stiffness/damping/mass overrides them ([Motion transitions docs](https://motion.dev/docs/react-transitions)). `spring()` can generate a CSS transition string: `element.style.transition = "all " + spring(0.5)` ([Motion spring docs](https://motion.dev/docs/spring)).
- CSS `linear()` easing: Chrome/Edge 113, Firefox 112, Safari 17.2; ~94% global usage ([caniuse linear()](https://caniuse.com/mdn-css_types_easing-function_linear-function)).

**Derived web values (my computation from Apple's formulas, duration 0.5, zero initial velocity):**

| Preset    | bounce | Motion `{stiffness, damping, mass}` | Settle to 0.1% |
| --------- | ------ | ----------------------------------- | -------------- |
| `.smooth` | 0      | 157.9, 25.13, 1                     | 0.735s         |
| `.snappy` | 0.15   | 157.9, 21.36, 1                     | 0.697s         |
| `.bouncy` | 0.3    | 157.9, 17.59, 1                     | 0.819s         |

Equivalent Motion shorthand: `{ type: "spring", visualDuration: 0.5, bounce: 0.15 }` (approximate; Motion's visualDuration definition is close to but not documented as identical to Apple's perceptual duration).

CSS `linear()` approximations (31 samples, final point forced to 1):

- smooth: `0.735s linear(0,0.039,0.127,0.236,0.349,0.455,0.551,0.634,0.705,0.764,0.812,0.852,0.883,0.909,0.929,0.945,0.957,0.967,0.974,0.98,0.985,0.988,0.991,0.993,0.995,0.996,0.997,0.998,0.998,0.999,1)`
- snappy: `0.697s linear(0,0.036,0.122,0.233,0.352,0.468,0.574,0.666,0.745,0.81,0.862,0.903,0.935,0.958,0.975,0.987,0.996,1.001,1.004,1.006,1.006,1.006,1.006,1.005,1.004,1.004,1.003,1.002,1.002,1.001,1)`
- bouncy: `0.819s linear(0,0.05,0.169,0.319,0.475,0.62,0.745,0.846,0.923,0.977,1.013,1.034,1.044,1.046,1.043,1.037,1.03,1.023,1.016,1.011,1.006,1.003,1.001,0.999,0.998,0.998,0.998,0.998,0.998,0.999,1)`

### Inferences

- CSS `linear()` springs cannot preserve velocity on interruption (a CSS transition restarts from rest), so they suit hover/press and simple enters; gesture-driven or interruptible UI should use a JS spring (Motion) to match Apple.
- Apple's 0.5s perceptual duration is the default for everything from toggles to sheets; perceived motion is front-loaded (snappy reaches ~90% by ~0.25s), so a spring "feels" faster than a 0.5s ease-out.

### Gaps

- The exact default `Animation.default` / `.spring` parameters and `.smooth` default duration were not fetched directly (0.5s for `.smooth` is inferred from the sibling presets). Open.
- The negative-bounce damping formula was garbled in the transcript extraction; not verified. Open.
- No WWDC26 motion changes found.

## Divergences from Apple

### Takeaway

The skill's foundations.md gets the iOS sizes and leading right, but diverges from Apple on weights, tracking, emphasis (bold + underline), corner system (fixed radii, no concentric/capsule/continuous), motion (duration tables instead of springs), Reduce Motion behavior, icon sizing/fill rules, and iOS 26 list/scroll-edge details. Each item cites the Apple source above and the foundations.md rule it conflicts with.

### Cited Findings

Each item: foundations.md rule, then Apple's position.

**Typography**

1. Contradicts, weights. foundations.md: Large Title 700, Title 1-3 600, Subhead 500/600, Caption and Caption 2 500, "700 only for Display and Large Title". Apple: every text style is Regular except Headline (Semibold); emphasized weights are Bold for Large Title, Title 1, Title 2 and Semibold for the rest ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)). So 600 Title 1/2 matches neither Apple's default (400) nor its emphasized variant (700); Caption 500 and Subhead 500 have no Apple basis.
2. Under-specifies, tracking. foundations.md gives no letter-spacing. Apple publishes size-specific tracking (Body 17 = -0.026em, Large Title 34 = +0.012em, Caption 2 11 = +0.006em, etc.) and says custom tracking must be size specific ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography); [WWDC20](https://developer.apple.com/videos/play/wwdc2020/10175/)). Browsers are not shown to apply SF's tracking automatically ([web.dev](https://web.dev/blog/more-variable-font-options-in-chromium-83)).
3. Diverges, long-read leading. foundations.md: long reads at 17-18px / 1.6. Apple's Body is 17/22 (1.29), loose leading is +2pt (24pt, 1.41) ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography); [WWDC20](https://developer.apple.com/videos/play/wwdc2020/10175/)).
4. Under-specifies, optical sizing. foundations.md does not mention it. Apple's SF transitions Text to Display across 17-28pt automatically on-platform ([WWDC20](https://developer.apple.com/videos/play/wwdc2020/10175/)); on the web this isn't guaranteed.
5. Contradicts, emphasis. foundations.md: "Use bold, or bold with an underline." Apple emphasizes with the bold symbolic trait (Semibold/Bold/Heavy) and hierarchy via size and weight; HIG never uses underline for emphasis, and the 2025 refresh made typography "bolder" ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography); [WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)). Also, Apple's emphasized weight for Body-size text is Semibold (600), not Bold (700).
6. Missing: macOS type table (Body 13/16, Headline Bold 13/16, etc.) for desktop-density dashboards ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).
7. Missing: tabular digits (`monospacedDigit()`, web `tabular-nums`) for stats and tables ([SwiftUI docs](<https://developer.apple.com/documentation/swiftui/view/monospaceddigit()>)); SF Pro Rounded (`ui-rounded`) for "soft UI elements" ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).
8. Missing: large title that collapses to a standard title on scroll and returns at top; titles under 15 characters ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
9. Minor naming: Apple calls it "Caption 1"; foundations.md uses "Caption" ([HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).
10. Under-specifies, scaling target: Apple asks for text enlargement to at least 200% ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)); rem sizing enables it but the rule isn't stated.

**Layout and spacing** 11. Diverges, list rows. foundations.md has no row height; iOS 26 default list cells are 52pt (44pt in iOS 18), 15pt vertical margins (secondary: [Apple forums 797389](https://developer.apple.com/forums/thread/797389)). 12. Under-specifies, spacing between controls. Apple: ~12pt padding around bezeled elements, ~24pt around unbezeled ones ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)). foundations.md's 4-64 scale contains both values but gives no rule. 13. Under-specifies, minimum target. foundations.md: 44x44. Apple: 44x44 default, 28x28 minimum on iOS; 28x28 / 20x20 on macOS ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)). The skill is stricter, which is fine for touch, but dense desktop UIs diverge from Apple's macOS defaults. 14. Note: "Reading width around 60-70 characters" and "16px gutters" have no Apple primary source to contradict them; Apple uses system readable-width and margin guides without published numbers ([HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout)).

**Corners** 15. Contradicts, corner system. foundations.md: fixed radii "8px small elements, 12px controls, 20-24px cards and dialogs". Apple 2025: three shape types (fixed, capsule = half height, concentric = parent radius minus padding); capsules for buttons, sliders, switches, bars, and grouped-table corners ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)). The skill has no concentric rule, so a 12px control inside a 20px card with 8px padding is not concentric (should be 12px only if padding is 8 and card is 20; any other padding breaks it). 16. Missing: continuous (squircle) curvature ([CALayerCornerCurve.continuous](https://developer.apple.com/documentation/quartzcore/calayercornercurve/continuous)); web progressive enhancement via `corner-shape: squircle` in Chromium 139+ only ([caniuse](https://caniuse.com/mdn-css_properties_corner-shape_squircle)). 17. Missing: capsule buttons near screen edges on phones with extra margin; concentric shapes aligned to window edges on iPad/Mac ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).

**Motion** 18. Contradicts, duration-based model. foundations.md: duration table (150-250ms feedback, 300-450ms dialogs, 600-900ms entrances) and "Ease out on enter; exit faster than enter". Apple: springs with perceptual duration + bounce, default spring, presets at 0.5s with bounce 0 / 0.15 / 0.3; no easing curves recommended for UI ([WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/); [snappy docs](<https://developer.apple.com/documentation/swiftui/animation/snappy(duration:extrabounce:)>)). 600-900ms entrances are longer than Apple's 0.5s default; HIG says avoid motion on frequent interactions and aim for brevity ([HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion)). 19. Under-specifies, interruptibility. Apple: springs preserve velocity on retarget and inherit gesture velocity; "Let people cancel motion" ([WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/); [HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion)). foundations.md says "springs for enters" but gives no bounce/duration values and allows CSS transitions (which can't preserve velocity). 20. Partly aligned, bounce. foundations.md "Avoid heavy bounce" matches Apple's caution above ~0.4, but gives no number; Apple's general default is bounce 0, with 0.15 to 0.3 for gestures/playful moments ([WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/)). 21. Diverges, Reduce Motion. foundations.md: "remove nonessential movement and show the final state". Apple: tighten springs, track gestures directly, replace x/y/z transitions with fades, avoid z-axis and blur animations; zooming/scaling/peripheral motion reduced ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)). Apple keeps cross-fades; jumping straight to the final state is stricter than Apple. 22. Diverges, status animation. foundations.md: "Status dots are static. No pulsing 'live' dots." Apple ships Pulse, Breathe, and Variable Color symbol effects specifically to convey state and activity, used "judiciously" ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)). 23. Missing: Liquid Glass motion (sheets and menus spring from their source control; glass grows and becomes more opaque when dragged up) ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)). The skill's "grow a panel from the control that opened it" is aligned in spirit.

**Icons** 24. Diverges, fixed icon sizes. foundations.md: "16px in controls, 20-24px in navigation". Apple sizes symbols from the adjacent text's point size and matches weight to text weight, then adjusts emphasis with small/medium/large scale ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)). Next to 17px body text, a 16px icon is undersized relative to Apple. 25. Contradicts, fill vs outline. foundations.md: "Don't mix filled and outlined styles in one view". Apple: the container decides; tab bars prefer fill, toolbars use outline, so one iOS screen commonly shows both ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)). 26. Under-specifies, weight matching. foundations.md: "consistent stroke". Apple: nine weights matched to text weight, so a Semibold label gets a Semibold symbol ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)). Lucide has one weight; vary `strokeWidth` to approximate. 27. Missing: rendering modes (hierarchical for depth, multicolor for intrinsic meaning, palette) and the rule "Use variable color to communicate change, don't use it to communicate depth" ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)). 28. Aligned: SF Symbols licensing caution is correct; HIG bans use in app icons, logos, or any trademarked use and the license scopes use to Apple-platform apps ([HIG SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols); [License PDF](https://developer.apple.com/support/downloads/terms/apple-design-resources/Apple-Design-Resources-License-20230621-English.pdf)).

**Materials (in foundations.md, adjacent to scope)** 29. Diverges, glass edges. foundations.md Do: floating tab bar with "a hairline `separator` edge". Apple 2025: scroll edge effects replace "hard dividers with subtle blur"; soft style default on iOS ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)). 30. Missing: clear glass over bright media needs a 35% dark dimming layer; use regular glass for text-heavy components ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials)).

### Inferences

- Biggest practical wins for an Apple-faithful web rebuild: add the tracking column, switch Title weights to Apple's default/emphasized pairs (or adopt "Bold large titles, Semibold headlines" as observed in shipping apps and say so), replace the corner radius line with fixed/capsule/concentric rules, and replace the motion duration table with spring presets (0.5s, bounce 0 / 0.15 / 0.3) plus CSS `linear()` fallbacks.
- The skill's 600-900ms entrance range and bold-plus-underline emphasis are the two rules most visibly un-Apple in rendered output.

### Gaps

- Apple's writing guidance on capitalization (title case vs sentence case for buttons and titles) was not researched; foundations.md's "Sentence case everywhere" may also diverge. Open.
- WWDC26 (iOS 27 era) refinements to type, corners, or motion are not documented in what I could reach; all "current" values above are from 2025/2026 HIG pages and docs. Open.
