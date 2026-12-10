# Apple semantic color system, materials, and Liquid Glass (iOS 26 era) for web tokens

Source key used below:

- HIG Color: https://developer.apple.com/design/human-interface-guidelines/color (read via the JSON feed https://developer.apple.com/tutorials/data/design/human-interface-guidelines/color.json)
- HIG Materials: https://developer.apple.com/design/human-interface-guidelines/materials
- HIG Dark Mode: https://developer.apple.com/design/human-interface-guidelines/dark-mode
- HIG Toggles: https://developer.apple.com/design/human-interface-guidelines/toggles
- Adopting Liquid Glass: https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass
- WWDC25 219 "Meet Liquid Glass": https://developer.apple.com/videos/play/wwdc2025/219/
- WWDC25 356 "Get to know the new design system": https://developer.apple.com/videos/play/wwdc2025/356/
- Secondary sources (iOS 13 measured values, pre-2025): Noah Gilmore https://noahgilmore.com/blog/dark-mode-uicolor-compatibility/ and Sarunw https://sarunw.com/posts/dark-color-cheat-sheet/

Not fetched this session (open): "Build a SwiftUI app with the new design" (WWDC25 323), Apple Design Resources Figma kit, HIG Accessibility page.

## 1. Semantic UI colors: values and when to use each

### Takeaway

Apple's semantic layer is 4 label levels + placeholder, 2 parallel background sets of 3 levels (plain and grouped), 4 translucent fills chosen by shape size, 2 separators (translucent vs opaque), and link. Labels, fills, and the default separator are translucent (alpha over a gray), which is why they adapt to any background or material; Apple does not print these values in the HIG, so exact numbers come from secondary sources measured on iOS 13.

### Cited Findings

Usage rules (Apple, current):

- Colors are "semantically defined by its purpose, rather than its appearance or color values"; don't use separator as text or secondaryLabel as a background. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- "Documented color values are for your reference during the app design process. The actual color values may fluctuate from release to release." ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- Background hierarchy (iOS/iPadOS): use the grouped set (systemGroupedBackground, secondary..., tertiary...) "when you have a grouped table view"; otherwise the system set (systemBackground, secondary..., tertiary...). Primary = overall view; secondary = grouping content within the overall view; tertiary = grouping content within secondary elements. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- Foreground roles: label (primary text), secondaryLabel, tertiaryLabel, quaternaryLabel, placeholderText ("placeholder text in controls or text views"), separator ("lets underlying content show through"), opaqueSeparator ("blocks underlying content"), link ("text that functions as a link"). ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- Fill by shape size, all "for items situated on top of an existing background color" and they "incorporate transparency to allow the background color to show through":
  - systemFill: "thin and small shapes", e.g. "the track of a slider". ([UIColor.systemFill](https://developer.apple.com/documentation/uikit/uicolor/systemfill))
  - secondarySystemFill: "medium-size shapes, such as the background of a switch". ([secondarySystemFill](https://developer.apple.com/documentation/uikit/uicolor/secondarysystemfill))
  - tertiarySystemFill: "large shapes, such as input fields, search bars, or buttons". ([tertiarySystemFill](https://developer.apple.com/documentation/uikit/uicolor/tertiarysystemfill))
  - quaternarySystemFill: "large areas that contain complex content, such as an expanded table cell". ([quaternarySystemFill](https://developer.apple.com/documentation/uikit/uicolor/quaternarysystemfill))
- On materials, labels: all 4 levels usable "except for quaternary... avoid using quaternary on top of the thin and ultraThin materials, because the contrast is too low"; fills: fill, secondaryFill, tertiaryFill on all materials; separators: one vibrancy value works on all materials. ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials))
- visionOS label roles (useful as a plain-language definition): label for standard text, secondaryLabel for "descriptive text like footnotes and subtitles", tertiaryLabel "for inactive elements, and only when text doesn't need high legibility". ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials))
- Custom colors must supply light, dark, and an increased-contrast option for each; supply both light and dark even if the app ships one mode, "to support Liquid Glass adaptivity". ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))

Values (SECONDARY SOURCE, measured on iOS 13 / Xcode 11, pre-2025; Apple says values may change per release) ([Noah Gilmore](https://noahgilmore.com/blog/dark-mode-uicolor-compatibility/); hex matches [Sarunw](https://sarunw.com/posts/dark-color-cheat-sheet/)):

| Token                            | Light                  | Dark                   | CSS (light / dark)        |
| -------------------------------- | ---------------------- | ---------------------- | ------------------------- |
| label                            | #000000                | #FFFFFF                | `#000` / `#fff`           |
| secondaryLabel                   | rgba(60,60,67,0.6)     | rgba(235,235,245,0.6)  | `#3C3C4399` / `#EBEBF599` |
| tertiaryLabel                    | rgba(60,60,67,0.3)     | rgba(235,235,245,0.3)  | `#3C3C434D` / `#EBEBF54D` |
| quaternaryLabel                  | rgba(60,60,67,0.18)    | rgba(235,235,245,0.18) | `#3C3C432E` / `#EBEBF52E` |
| placeholderText                  | rgba(60,60,67,0.3)     | rgba(235,235,245,0.3)  | same as tertiaryLabel     |
| systemFill                       | rgba(120,120,128,0.2)  | rgba(120,120,128,0.36) | `#78788033` / `#7878805C` |
| secondarySystemFill              | rgba(120,120,128,0.16) | rgba(120,120,128,0.32) | `#78788029` / `#78788052` |
| tertiarySystemFill               | rgba(118,118,128,0.12) | rgba(118,118,128,0.24) | `#7676801F` / `#7676803D` |
| quaternarySystemFill             | rgba(116,116,128,0.08) | rgba(118,118,128,0.18) | `#74748014` / `#7676802E` |
| systemBackground                 | #FFFFFF                | #000000                |                           |
| secondarySystemBackground        | #F2F2F7                | #1C1C1E                |                           |
| tertiarySystemBackground         | #FFFFFF                | #2C2C2E                |                           |
| systemGroupedBackground          | #F2F2F7                | #000000                |                           |
| secondarySystemGroupedBackground | #FFFFFF                | #1C1C1E                |                           |
| tertiarySystemGroupedBackground  | #F2F2F7                | #2C2C2E                |                           |
| separator                        | rgba(60,60,67,0.29)    | rgba(84,84,88,0.6)     | `#3C3C434A` / `#54545899` |
| opaqueSeparator                  | #C6C6C8                | #38383A                |                           |
| link                             | #007AFF                | #0984FF                | (iOS 13 blue; see gaps)   |

### Inferences

- Plain vs grouped are mirror images in light mode: plain = white page with #F2F2F7 groups; grouped = #F2F2F7 page with white cards (iOS Settings). Pick one set per screen; do not mix.
- On the web, keep translucent tokens as 8-digit hex or rgba so they compose over any surface the way Apple's do. Where a solid value is needed (e.g. a border that must not double up where two elements overlap), use opaqueSeparator. Composite check: secondaryLabel over white is about #8A8A8E, roughly 3.4:1 on white (my calculation), so Apple's own secondaryLabel fails WCAG 4.5:1 for body text; a WCAG-bound web system has a real reason to darken it.
- tertiaryLabel and placeholderText (0.3 alpha) are far below 4.5:1; use them only for disabled/inactive text and placeholders (WCAG exempts disabled controls, not placeholders, which is a known Apple vs WCAG tension).
- Suggested token naming that mirrors Apple 1:1: `--label`, `--label-2`, `--label-3`, `--label-4`, `--placeholder`, `--fill`, `--fill-2`, `--fill-3`, `--fill-4`, `--bg`, `--bg-2`, `--bg-3`, `--bg-grouped`, `--bg-grouped-2`, `--bg-grouped-3`, `--separator`, `--separator-opaque`, `--link`.

### Gaps

- Exact iOS 26 values for labels, fills, separators, backgrounds, link: Apple does not publish them; no source found that re-measured them on iOS 26. The iOS 13 values above are the best available. link likely moved to the 2025 blue (#0088FF light) but unverified.
- Increased-contrast values for semantic labels/fills/separators/backgrounds: not found in any source fetched. Would need runtime measurement (UITraitCollection accessibilityContrast = .high) or the Apple Design Resources kit.

## 2. Apple system colors (2025 values) incl. grays

### Takeaway

The HIG Color page now prints 2025 (iOS 26) RGB values for 12 system colors and 6 grays in four appearances. The 2025 palette changed noticeably from the iOS 13 to iOS 18 palette (blue #007AFF became #0088FF, red #FF3B30 became #FF383C, orange #FF9500 became #FF8D28, indigo and purple shifted).

### Cited Findings

- Apple: system colors were "adjusted in subtle but meaningful ways across Light, Dark and Increased Contrast appearances, so that they work in harmony with Liquid Glass, improving hue differentiation". ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/))
- Values below are from the HIG Color specifications (RGB from image alt text; hex converted by me). Columns: Default light, Default dark, Increased contrast light, Increased contrast dark. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))

| Color       | Light   | Dark    | IC light | IC dark |
| ----------- | ------- | ------- | -------- | ------- |
| Red         | #FF383C | #FF4245 | #E9152D  | #FF6165 |
| Orange      | #FF8D28 | #FF9230 | #C55300  | #FFA056 |
| Yellow      | #FFCC00 | #FFD600 | #A16A00  | #FEDF43 |
| Green       | #34C759 | #30D158 | #008932  | #4AD968 |
| Mint        | #00C8B3 | #00DAC3 | #008575  | #54DFCB |
| Teal        | #00C3D0 | #00D2E0 | #008198  | #3BDDEC |
| Cyan        | #00C0E8 | #3CD3FE | #007EAE  | #6DD9FF |
| Blue        | #0088FF | #0091FF | #1E6EF4  | #5CB8FF |
| Indigo      | #6155F5 | #6D7CFF | #564ADE  | #A7AAFF |
| Purple      | #CB30E0 | #DB34F2 | #B02FC2  | #EA8DFF |
| Pink        | #FF2D55 | #FF375F | #E7124D  | #FF8AC4 |
| Brown       | #AC7F5E | #B78A66 | #956D51  | #DBA679 |
| systemGray  | #8E8E93 | #8E8E93 | #6C6C70  | #AEAEB2 |
| systemGray2 | #AEAEB2 | #636366 | #8E8E93  | #7C7C80 |
| systemGray3 | #C7C7CC | #48484A | #AEAEB2  | #545456 |
| systemGray4 | #D1D1D6 | #3A3A3C | #BCBCC0  | #444446 |
| systemGray5 | #E5E5EA | #2C2C2E | #D8D8DC  | #363638 |
| systemGray6 | #F2F2F7 | #1C1C1E | #EBEBF0  | #242426 |

- The grays table comes from the "accessible" image variants on the same page; the fetch summary inferred these are the increased-contrast columns but the page excerpt did not label them explicitly. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- visionOS system colors use the default dark values. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- Pre-2025 (iOS 13 era) values for comparison: blue #007AFF/#0A84FF, green #34C759/#30D158, indigo #5856D6/#5E5CE6, orange #FF9500/#FF9F0A, pink #FF2D55/#FF375F, purple #AF52DE/#BF5AF2, red #FF3B30/#FF453A, teal #5AC8FA/#64D2FF, yellow #FFCC00/#FFD60A; grays identical to 2025 defaults. ([Sarunw](https://sarunw.com/posts/dark-color-cheat-sheet/))
- Apple's contrast floor: "no lower than 4.5:1"; for custom foreground/background colors "strive for a contrast ratio of 7:1, especially in small text". ([HIG Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode))

### Inferences

- Default light blue #0088FF on white is roughly 3.6:1 (my estimate), fine for icons, fills, and large text (3:1) but not for small link text; Apple apps still use it for text, relying on the user-enabled IC variant. For a WCAG web system: use the IC light value for text, the default for non-text marks, toggles, and filled buttons with white labels (check each).
- Map Increased Contrast to `@media (prefers-contrast: more)` and swap to the IC columns; map dark to `prefers-color-scheme: dark` or a `[data-theme]` attribute; `light-dark()` in CSS can hold both values in one declaration.

### Gaps

- Apple Design Resources (Figma) values were not checked against the HIG alt text; the alt text is the only primary source used.

## 3. Tint/accent across the app; is the default switch green?

### Takeaway

Yes: Apple's HIG says the default iOS switch is green, and to change it (e.g. to the accent color) "only if necessary." Under Liquid Glass, tint goes on the background of the one primary action (Done), not on every control or on text and symbols in bars.

### Cited Findings

- Switches: "The default green color tends to work well in most cases, but you might want to use your app's accent color instead." "Change the default color of a switch only if necessary." "Be sure to use a color that provides enough contrast with the uncolored appearance to be perceptible." Also "Use the switch toggle style only in a list row." ([HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles))
- Liquid Glass "has no inherent color, and instead takes on colors from the content directly behind it." Apply color sparingly; reserve it for status indicators or primary actions. "To emphasize primary actions, apply color to the background, not to symbols or text" (the Done button uses the accent color as its background). "Refrain from adding color to the background of multiple controls." ([HIG Color, Liquid Glass color](https://developer.apple.com/design/human-interface-guidelines/color))
- In toolbars and tab bars "symbols and text are monochromatic by default, becoming darker over light content and lighter over dark content"; larger elements such as sidebars appear more opaque. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- "A primary action, like Done, stays separate and appears tinted, often as a blue checkmark on iOS and iPadOS." ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/))
- "Tinting should only be used to bring emphasis to primary elements and actions in the UI... Avoid tinting all your elements... If you want to imbue color into your app, do it in the content layer instead." Tint "generates a range of tones that are mapped to content brightness underneath the tinted element." ([WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))
- Use one color consistently: don't use a brand color both for interactive borderless buttons and noninteractive text. In monochromatic apps the brand color can be the accent; over colorful backgrounds prefer monochromatic toolbars and tab bars. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- macOS: since macOS 11 apps can set an accent for buttons, selection highlighting, and sidebar icons; the user's accent choice overrides it unless set to multicolor. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))

### Inferences

- Web mapping: `--accent` drives primary filled buttons, links (or a separate `--link`), selected state of segmented controls/tabs, and focus rings; toggles default to `--green` (systemGreen #34C759) with an opt-in to accent. Bar icons and labels stay neutral (label color), not accent, except the selected tab and the one prominent action.
- CSS `accent-color: var(--accent)` affects native checkbox/radio/range; set native switch-like inputs separately if green is wanted.

### Gaps

- No primary source fetched on exactly which iOS 26 controls inherit `tintColor` (selected tab item, segmented control, slider fill, progress). Not verified this session.

## 4. Standard materials and vibrancy

### Takeaway

Besides Liquid Glass, iOS keeps four standard materials (ultraThin, thin, regular default, thick) for the content layer, plus a chrome/bar material for system bars; foreground on materials uses vibrant label and fill levels rather than custom colors.

### Cited Findings

- "In addition to Liquid Glass, iOS and iPadOS continue to provide four standard materials, ultra-thin, thin, regular (default), and thick, which you can use in the content layer to help create visual distinction." ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials))
- Choose materials "based on semantic meaning and recommended usage", not the color they impart. Thicker (more opaque) materials give better contrast for text and fine features; thinner ones help people keep context. "Regardless of the material you choose, use vibrant colors on top of it." ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials))
- SwiftUI Material: ultraThin "mostly translucent", thin "more translucent than opaque", regular "somewhat translucent", thick "more opaque than translucent", ultraThick "mostly opaque", bar "matching the style of system toolbars". The effect "isn't simple opacity... resembles heavily frosted glass." Custom `foregroundStyle` (other than hierarchical styles like `.secondary`) disables vibrancy. ([SwiftUI Material](https://developer.apple.com/documentation/swiftui/material))
- UIKit adaptive blur styles: systemUltraThinMaterial, systemThinMaterial, systemMaterial ("normal thickness"), systemThickMaterial, systemChromeMaterial ("the appearance of the system chrome"), each with fixed Light/Dark variants; legacy styles extraLight, light, dark, regular, prominent (pre-2019). ([UIBlurEffect.Style](https://developer.apple.com/documentation/uikit/uiblureffect/style))
- Vibrancy in UIKit is a UIVibrancyEffect view inside the blur view, with primary to quaternary levels (iOS 13, 2019). ([mackuba WWDC19 notes](https://mackuba.eu/notes/wwdc19/implementing-dark-mode-ios))
- tvOS usage list: ultraThin for full-screen light views; thin for light overlays; regular for overlays; thick for dark overlays. ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials))

### Inferences

- Web recipe sketch (not Apple numbers): material = `background: color-mix(in srgb, var(--bg) N%, transparent); backdrop-filter: blur(Bpx) saturate(S%);` with N rising from ultraThin to thick (e.g. 35/50/65/80%) and blur around 20 to 30px; text on it uses translucent label tokens so it reads as vibrant. Real vibrancy (plus-lighter/plus-darker blending) is approximated with `mix-blend-mode: plus-lighter` in dark only; usually skip it and rely on alpha labels.
- `backdrop-filter` blurs only the page beneath, matching Apple's note that materials blur only app content.

### Gaps

- Apple publishes no blur radius, saturation, or opacity numbers for any material; any web values are approximations. HIG Materials does not mention "chrome" in prose; chrome exists only as the UIKit style and SwiftUI `.bar`.

## 5. Liquid Glass (2025): what, where, variants, tint, concentricity, bars, scroll edges, accessibility

### Takeaway

Liquid Glass is the functional layer for controls and navigation floating over content; it is never used for content (except transiently on sliders/toggles while touched). Use Regular almost always; Clear only over media with bold foreground and a dimming layer. Shapes are concentric (inner radius = parent radius minus padding) or capsules; bars float, group, and use scroll edge effects instead of dividers.

### Cited Findings

What and where:

- "Liquid Glass forms a distinct functional layer for controls and navigation elements, like tab bars and sidebars, that floats above the content layer." "Don't use Liquid Glass in the content layer... use standard materials for elements in the content layer, such as app backgrounds." Exception: sliders and toggles take on glass "when a person activates it." ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials))
- "a new digital meta-material that dynamically bends and shapes light"; defined by lensing (bending and concentrating light vs older materials that "scattered light"), specular highlights, and adaptive shadows that grow more opaque over text and lighter over solid light backgrounds. ([WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))
- "Always avoid glass on glass." Elements on top of glass use "fills, transparency, and vibrancy" instead. A table view stays in the content layer. ([WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))
- Small elements (nav bars, tab bars) flip light/dark based on the background; large elements (menus, sidebars) adapt but don't flip; symbols flip with the glass. ([WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))
- Apply the material to the control itself, not its inner views; controls sit on a system material, not directly on content. ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/))

Variants:

- Regular "blurs and adjusts the luminosity of background content"; most system components use it; use it for components with significant text (alerts, sidebars, popovers). ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials))
- Clear is "highly translucent"; only over visually rich backgrounds (photos, video). If content beneath is bright "consider adding a dark dimming layer of 35% opacity"; not needed over dark content or AVKit controls. ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials))
- Regular and Clear "should never be mixed." Clear has no adaptive behaviors; use only if over media-rich content, the content tolerates a dimming layer, and the foreground is bold and bright. ([WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))
- APIs: `glassEffect(_:in:)`, `Glass.regular`, `Glass.clear`; button styles `.glass`, `.glassProminent`; UIKit `glass()`, `prominentGlass()`, `clearGlass()`, `prominentClearGlass()`; combine custom glass in a `GlassEffectContainer`. Use sparingly on custom controls. ([Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass))

Concentricity and shape:

- "fixed shapes have a constant corner radius. Capsules use a radius that's half the height of the container. And concentric shapes calculate their radius by subtracting padding from the parent's." Capsules suit touch layouts; in dense desktop layouts they're for standout actions. On phone use a capsule with extra margin near the screen edge; on iPad/Mac a concentric shape aligned to the window edge; standalone components use a concentric shape with a fallback radius. macOS Large controls become capsules. ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/))
- Hardware shape informs nested curvature; APIs `ConcentricRectangle`, `rect(corners:isUniform:)`, `UICornerConfiguration`. Sections "have an increased corner radius to match the curvature of controls"; sheets have an increased corner radius and half sheets are inset from the display edge. ([Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass))

Bars:

- Tab bars can minimize on scroll (`tabBarMinimizeBehavior(.onScrollDown)`) and expand when scrolling the other way; search becomes a dedicated tab at the trailing end. ([Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass))
- Toolbars group items on shared glass backgrounds; separate groups with fixed spacers; don't mix text and icons on a shared background; remove custom bar backgrounds and let the system draw them. ([Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass)); text buttons "sit on their own containers"; screen-specific actions such as checkout don't belong in the tab bar. ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/))

Scroll edge effects:

- Replace "hard dividers with subtle blur"; "They don't block or darken like overlays"; use only where floating UI exists. Soft is default on iOS/iPadOS; Hard (more opaque) mainly macOS, for pinned headers or controls without backgrounds. One effect per view; don't stack soft and hard. ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)); over dark content it switches to subtle dimming. ([WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))

Sheets:

- Interrupting tasks pair glass with a dimming layer; parallel tasks don't; a dragged-up sheet becomes more opaque. ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)); full-height sheets transition to a more opaque appearance. ([Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass))

Accessibility:

- Reduce Transparency "makes Liquid Glass frostier and obscures more of the content behind it"; Increase Contrast "makes elements predominantly black or white and highlights them with a contrasting border"; Reduce Motion "decreases the intensity of some effects and disables any elastic properties". Applied automatically to system glass. ([WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))
- Users can also pick a preferred Liquid Glass look in Settings. ([Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass))

### Inferences

- Web regular glass: `background: color-mix(in srgb, var(--bg) 55-70%, transparent); backdrop-filter: blur(16-24px) saturate(180%);` plus a 1px inner highlight (`box-shadow: inset 0 0.5px 0 rgb(255 255 255 / .5)`) and a soft shadow; true lensing/refraction needs SVG `feDisplacementMap` filters (Chromium-only in backdrop-filter), so treat it as optional polish.
- Clear glass: much lower fill (around 10-20%), lighter blur, and a `rgb(0 0 0 / .35)` scrim under it when the media is bright (Apple's 35% figure).
- `prefers-reduced-transparency: reduce` should make glass frostier/near-opaque; `prefers-contrast: more` should make it solid label-colored surfaces with a 1px contrasting border; `prefers-reduced-motion` drops morph/elastic transitions.
- Concentric CSS: `--r-inner: calc(var(--r-outer) - var(--pad))`, with `max()` for a fallback floor; capsules are `border-radius: 9999px`.
- Scroll edge effect on the web: a `mask-image: linear-gradient(...)` on the scroller edge or a gradient + backdrop-blur strip under the floating bar, shown only when content is scrolled beneath (scroll-driven animation or IntersectionObserver), instead of a border-bottom divider.

### Gaps

- No Apple numbers for glass blur, opacity, highlight, or shadow; no Apple corner radius values for iOS 26 sections, sheets, or buttons.
- WWDC25 323 ("Build a SwiftUI app with the new design") not fetched.
- Browser support for `prefers-reduced-transparency` was not verified this session (believed limited to Chromium; check MDN).

## 6. Dark mode: base vs elevated

### Takeaway

Dark mode uses two background sets: base (dimmer, recedes) and elevated (brighter, advances), switched automatically for sheets, popovers, multitasking, and multiple windows. Apple prints no hex for elevated.

### Cited Findings

- "the system uses two sets of background colors, called base and elevated... The base colors are dimmer... the elevated colors are brighter." The background "automatically changes from base to elevated when an interface is in the foreground, such as a popover or modal sheet", and for multitasking and multiple windows. ([HIG Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode))
- Dark colors "aren't necessarily inversions of their light counterparts". Soften white-background images in dark mode. Test Increase Contrast and Reduce Transparency, separately and together. ([HIG Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode))
- Trait: `userInterfaceLevel` (base/elevated); elevated used e.g. in sheets; this WWDC19 note says elevated backgrounds are "slightly darker (primary background is not pure black)", which conflicts with the HIG's "brighter". ([mackuba WWDC19 notes](https://mackuba.eu/notes/wwdc19/implementing-dark-mode-ios)); the HIG is authoritative.
- Dark base values: systemBackground #000000, secondary #1C1C1E, tertiary #2C2C2E (iOS 13 measured). ([Sarunw](https://sarunw.com/posts/dark-color-cheat-sheet/))

### Inferences

- On the web there's no automatic elevation: define `--bg-elevated*` tokens and apply them inside dialogs, sheets, and popovers (e.g. via a `[data-level="elevated"]` scope that remaps `--bg`, `--bg-2`, `--bg-3`).

### Gaps

- Elevated hex values: no source found. Commonly repeated values (elevated systemBackground #1C1C1E, secondary #2C2C2E, tertiary #3A3A3C) could not be verified; treat as unconfirmed.

## 7. Divergences from Apple (skill at skills/nam-design-principle/foundations.md and components.md)

### Takeaway

The skill's palette is a WCAG-hardened, simplified subset of Apple's: it collapses 4 label levels to 2, 4 fills to 1, two background sets to one grouped pair, makes all neutrals opaque, colors toggles with the accent, and uses one glass recipe with no concentricity, clear variant, or standard materials. Some divergences are deliberate (contrast); several contradict Apple outright.

### Cited Findings

Contradictions:

- Toggles: skill says `accent` is the background of "the selected tab or toggle" (foundations.md Color). Apple: default switch is green; change only if necessary. ([HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles))
- Dark accent: skill uses #1e6ef4 (Apple's IC light blue) in dark mode. Apple dark blue is #0091FF (IC dark #5CB8FF). ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color)) My estimate: #1e6ef4 on #1c1c1e is about 3.7:1, failing 4.5:1 for link text in dark.
- Dark text placement: skill says long text never sits on the black canvas, only on `surface`. Apple's plain systemBackground in dark is #000000 and is the overall view background content sits on. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color); [Sarunw](https://sarunw.com/posts/dark-color-cheat-sheet/))
- Glass edge: skill's glass recipe adds "a hairline `separator` edge". Apple replaces hard dividers with scroll edge effects and says to remove custom bar backgrounds/appearances. ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/); [Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass))
- Glass opacity: skill mandates "at least 85% surface behind text". Apple regular glass relies on blur, luminosity adjustment, monochrome flipping symbols, and scroll edge effects for legibility, not near-opaque fills; 85% is closer to Apple's thick standard material. ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials); [WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))
- Bar items: skill puts non-current nav items in `secondary-label`. Apple: bar symbols and text are monochromatic and flip dark/light with what's behind; they are not a secondary gray. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- Links: skill uses `accent` for links (and `info` "links on dark"). Apple has a separate `link` role and warns against one color meaning both interactive and noninteractive things. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))

Under-specifications:

- Labels: skill has `label` + `secondary-label` only; Apple has label, secondaryLabel, tertiaryLabel, quaternaryLabel, placeholderText. Skill's secondary-label is opaque #6c6c70 (= systemGray IC light) vs Apple's translucent rgba(60,60,67,.6); deliberate for WCAG (Apple's composes to about 3.4:1 on white) but it loses vibrancy on glass and tinted surfaces. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color); [Noah Gilmore](https://noahgilmore.com/blog/dark-mode-uicolor-compatibility/))
- Fills: skill has one opaque `fill` #e5e5ea (= systemGray5). Apple has four translucent fills by shape size (slider track, switch background, input/search/button, expanded cell). An opaque fill renders differently on the #f2f2f7 canvas than on white surfaces; Apple's translucent fills stay consistent. ([UIColor.systemFill](https://developer.apple.com/documentation/uikit/uicolor/systemfill); [tertiarySystemFill](https://developer.apple.com/documentation/uikit/uicolor/tertiarysystemfill))
- Secondary button: skill's secondary button is `fill` + accent text. By Apple's fill guidance a button background is tertiarySystemFill (the large-shape fill), not the thin/small-shape systemFill-like gray. ([tertiarySystemFill](https://developer.apple.com/documentation/uikit/uicolor/tertiarysystemfill))
- Separators: skill has one opaque separator #d1d1d6 (= systemGray4); Apple has translucent `separator` and `opaqueSeparator` (#C6C6C8 / #38383A). ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color); [Noah Gilmore](https://noahgilmore.com/blog/dark-mode-uicolor-compatibility/))
- Backgrounds: skill has `canvas` #f2f2f7 + `surface` #fff (Apple's grouped pair) for every screen, no tertiary level, and no plain set (white page with #F2F2F7 groups). ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- Elevated dark: skill says "lighter grays for raised layers" but defines no elevated tokens or rule that dialogs/sheets/popovers switch to them. ([HIG Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode))
- Increased contrast: skill bakes IC values into the light defaults for text colors but has no `prefers-contrast: more` mode; Apple requires light, dark, and IC variants of each. ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))
- Contrast target: skill uses 4.5:1; Apple asks for 7:1 for custom color pairs in small text. ([HIG Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode))
- Single glass recipe: no Regular vs Clear, no 35% dimming layer for clear over bright media, no small-vs-large adaptive behavior, no rule for elements on glass (use fills/vibrancy, not more glass; the skill does ban glass on glass). ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials); [WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))
- Standard materials missing: skill offers glass or solid only; Apple keeps ultraThin/thin/regular/thick (and chrome/bar) for the content layer. ([HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials))
- Accessibility of glass: skill swaps to solid surface under reduced transparency (acceptable; Apple goes "frostier"), but says nothing for Increase Contrast (Apple: predominantly black/white with a contrasting border) or Reduce Motion (disable elastic morphing). ([WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))
- Concentricity: skill's radii are fixed (8 small, 12 controls, 20-24 cards/dialogs; buttons 12px, capsules only for compact buttons; grouped lists 12px). Apple: nested shapes are concentric (parent radius minus padding), capsules for touch controls, increased section and sheet radii in iOS 26. ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/); [Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass))
- Bars behavior: no tab bar minimize-on-scroll, no grouped toolbar items on shared glass, no rule against mixing text and icon buttons on one background, no scroll edge effect, no half-sheet inset. ([Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass))
- System palette: skill exposes only blue/red/green/orange as roles; no teal, cyan, mint, indigo, purple, pink, brown, yellow, or gray1-6 tokens (needed for charts, categories, and Apple-style icon tiles). ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color))

Matches (no change needed): accent only on the single primary action on glass; glass only for the navigation/control layer, never content or long text; no glass on glass; dark mode is its own palette with elevation via lighter surfaces; status colors paired with text/icons; light status values = Apple IC variants (#e9152d, #008932, #c55300, #1e6ef4); dark status values = Apple 2025 defaults (#ff4245, #30d158, #ff9230, #0091ff). ([HIG Color](https://developer.apple.com/design/human-interface-guidelines/color); [WWDC25 219](https://developer.apple.com/videos/play/wwdc2025/219/))

### Inferences

- Lowest-cost fixes in priority order: (1) default toggles to systemGreen, (2) dark accent to #0091FF (or #5CB8FF for link text), (3) add label-3/label-4/placeholder and fill-2..4 tokens, (4) add a plain background set and elevated dark tokens, (5) add Clear glass + dim layer, concentric radius rule, and scroll-edge rule, (6) add a `prefers-contrast: more` token swap.
- Keeping opaque, darker secondary-label and IC-blue text in light mode is a defensible WCAG divergence; the skill should say so explicitly so it isn't "corrected" back to Apple's lower-contrast values.

### Gaps

- Contrast ratios marked "my estimate" were computed by hand, not with a tool; recheck before writing them into the skill.
- Whether the skill's "selected tab in accent" matches iOS 26 tab bars (tinted selected tab) was not verified against a primary source this session.
