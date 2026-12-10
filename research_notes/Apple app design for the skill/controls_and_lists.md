# Apple controls, lists, and in-content interaction patterns (iOS 26 / Liquid Glass era)

Method note: HIG pages were read from Apple's own JSON data behind developer.apple.com/design/human-interface-guidelines (same text as the rendered pages, change logs included). SwiftUI/UIKit facts come from developer.apple.com/documentation. WWDC25 facts come from the session transcripts. "Current" means the page's latest change log entry; pages whose last update predates June 2025 are flagged as "pre-Liquid Glass text" (their rules still stand, but visuals may have moved on). HIG base URL used below: `https://developer.apple.com/design/human-interface-guidelines/` (abbreviated HIG).

## 1. Buttons in the 2025 design: styles, sizes, shapes, roles, how many prominent buttons

### Takeaway

A button is defined by style, content, and role. In iOS 26 bordered buttons are capsules by default, there is a new extra-large size, and two new Liquid Glass styles (glass, glassProminent). Keep prominent (accent-filled) buttons to one or two per view, and use style, not size, to mark the preferred option.

### Cited Findings

- A button combines Style (size, color, shape), Content (symbol, text, or both) and Role (system meaning that can change appearance). : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- Hit region at least 44x44 pt (60x60 pt visionOS). Custom buttons must always have a press state. : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- Use a prominent style for the most likely action; the system applies the accent color to its background. "Keep the number of prominent buttons to one or two per view." : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- Use style, not size, to distinguish the preferred choice; same-size buttons signal a coherent set, mixed sizes look inconsistent. : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- Avoid giving button labels a color similar to colorful content-layer backgrounds; prefer the default monochrome label appearance over bright content (Liquid Glass color). : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) (change log: updated for Liquid Glass Dec 16 2025; styles and content June 9 2025)
- Labels: text when clearer than an icon, title-style capitalization, start with a verb ("Add to Cart"). Use familiar SF Symbols for familiar actions (e.g. `square.and.arrow.up` for share). : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- Roles: Normal, Primary (default button, uses accent color, responds to Return, can auto-close sheets/alerts), Cancel, Destructive (system red). Never give the primary role to a destructive button, even if it is the likely choice. : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- SwiftUI `ButtonRole` now has `cancel`, `destructive`, plus newer `close` and `confirm` roles. : [SwiftUI ButtonRole](https://developer.apple.com/documentation/swiftui/buttonrole)
- iOS/iPadOS loading: a button can show an activity indicator in place of its image, optionally with an alternative label, e.g. "Checkout" becomes "Checking out…". : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- macOS push buttons: append an ellipsis when the button opens another window/view; one help button per window max. : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- WWDC25: "Bordered buttons now have a capsule shape by default"; macOS mini, small, medium keep rounded rectangles for density; `buttonBorderShape` sets any shape; control heights updated (most macOS controls slightly taller); "extra large sized buttons" for the most important prominent actions; new `glass` and `glassProminent` styles. : [WWDC25 Build a SwiftUI app with the new design](https://developer.apple.com/videos/play/wwdc2025/323/)
- WWDC25 design: capsule radius is half the container height; capsules suit touch layouts, "in dense desktop environments, they're best used for standout actions"; macOS Large controls become capsules, new X-Large size uses Liquid Glass for emphasis; on phone use a capsule with extra margin near the screen edge, on iPad/Mac a concentric shape aligned with the window edge. : [WWDC25 Get to know the new design system](https://developer.apple.com/videos/play/wwdc2025/356/)
- WWDC25 design: express hierarchy through layout and grouping, not extra backgrounds or borders; don't group a text button with a symbol button in one glass container; a primary action like Done stays separate and tinted (often a blue checkmark on iOS). : [WWDC25 Get to know the new design system](https://developer.apple.com/videos/play/wwdc2025/356/)
- Border shapes available: automatic, capsule, circle, roundedRectangle, roundedRectangle(radius:). : [SwiftUI ButtonBorderShape](https://developer.apple.com/documentation/swiftui/buttonbordershape)
- Control sizes: mini, small, regular, large, extraLarge ("The largest control size"). The ControlSize doc still says extraLarge resolves to large outside visionOS, which conflicts with the WWDC25 and Adopting Liquid Glass statements that controls gained an extra-large size. : [SwiftUI ControlSize](https://developer.apple.com/documentation/swiftui/controlsize); contradicted by [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)
- `glass`: Liquid Glass effect based on context. `glassProminent`: prominent glass, "similar to the borderedProminent style". iOS/macOS 26+. UIKit equivalents: `glass()`, `prominentGlass()`, `clearGlass()`, `prominentClearGlass()`. : [SwiftUI glass](https://developer.apple.com/documentation/swiftui/primitivebuttonstyle/glass), [SwiftUI glassProminent](https://developer.apple.com/documentation/swiftui/primitivebuttonstyle/glassprominent), [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)
- `buttonSizing(_:)` (iOS 26) lets Button, Picker, ControlGroup, Toggle become flexible, e.g. full container width. : [SwiftUI buttonSizing](<https://developer.apple.com/documentation/swiftui/view/buttonsizing(_:)>)
- Custom glass controls: add `.interactive()` so the glass scales, bounces, and shimmers on touch, matching toolbar buttons and sliders. : [WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/)

### Inferences

- Style ladder to replicate on the web (names from SwiftUI): plain/borderless (accent text only) < bordered (gray tinted fill, accent label) < borderedProminent (accent fill, white label) and, on top of content/media, glass < glassProminent. Shape: capsule for regular and larger sizes on touch; 8 to 10px rounded rect only for dense small desktop controls.
- Web mapping: `<button>` always; `aria-busy="true"` plus visible label change ("Saving…") for the loading state; destructive = red label/fill only when the button itself destroys; never `autofocus` a destructive button.
- Glass on the web: `backdrop-filter: blur() saturate()` over a translucent fill, with a `prefers-reduced-transparency` fallback to an opaque fill (see Gaps).

### Gaps

- Exact iOS 26 point heights per control size (small/medium/large/XL) are not published in the HIG text; only visionOS sizes are listed (Mini 28, Small 32, Regular 44, Large 52, XL 64 pt). Do not invent iOS values.
- No Apple text found on Reduce Transparency behavior for glass buttons in this pass.

## 2. Toggles, switches, checkboxes, radio buttons

### Takeaway

On iOS a switch belongs only in a list row; its default on-color is green, and Apple says change it only if necessary. Outside lists use a button that toggles (highlighted background when on). On macOS checkboxes are the norm, switches are for emphasized settings, and radio buttons handle 2 to 5 exclusive options.

### Cited Findings

- Toggle = choice between two opposing states; not for picking from a list (use a pop-up button). Differences between states must be obvious and not rely on color alone. : [HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles)
- iOS: "Use the switch toggle style only in a list row"; no separate label needed because the row content is the label. : [HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles)
- "Change the default color of a switch only if necessary. The default green color tends to work well in most cases", though an accent color is allowed if it contrasts with the off appearance. : [HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles)
- Outside a list, use a button that behaves like a toggle (Phone's filter button gets a blue highlight when active); don't add a label explaining it. : [HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles)
- macOS: switches, checkboxes, radios go in the window body, not toolbars. Prefer a switch for emphasized settings (e.g. a group); mini switches in grouped forms for row-height consistency; don't replace existing checkboxes with switches. : [HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles)
- Checkbox: square, empty/checkmark/dash (mixed); title on trailing side; use for hierarchies with leading-edge alignment and indentation; parent shows mixed when children differ. : [HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles)
- Radio buttons: groups of 2 to 5; more than about five, use a pop-up button; a single on/off setting prefers a checkbox. : [HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles) (last updated March 29 2024: pre-Liquid Glass text)
- iOS 26: the knob of sliders and toggles "transforms into Liquid Glass during interaction". : [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass); [WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/)
- SwiftUI `SwitchToggleStyle` = leading label, trailing switch; `init(tint:)` exists for a custom color. In a macOS inset grouped form a Toggle is a switch, but a checkbox when used as the value inside `LabeledContent`. : [SwitchToggleStyle](https://developer.apple.com/documentation/swiftui/switchtogglestyle), [LabeledContent](https://developer.apple.com/documentation/swiftui/labeledcontent)
- Switches play system haptics automatically on supported iPhones. : [HIG Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)
- Web: Safari 17.4 ships `<input type="checkbox" switch>`, mapped to `role=switch`; other browsers did not support it as of the caniuse data. : [WebKit: An HTML Switch Control](https://webkit.org/blog/15054/an-html-switch-control/), [caniuse](https://caniuse.com/wf-switch-control)

### Inferences

- Web switch: `<input type="checkbox" switch>` (progressive) or `<button role="switch" aria-checked>`; label is the row title (`<label>` wrapping the row so the whole row toggles); on-color green (system green) by default, not accent.
- Web toolbar/filter toggles: `<button aria-pressed>` with a filled background when on.
- Desktop dense settings: native checkbox and radio `<input>`s; `indeterminate` property for mixed.

### Gaps

- Exact iOS 26 switch dimensions not published in HIG text.

## 3. Segmented controls, steppers, sliders, pickers, color wells, progress indicators, page controls, gauges, ratings

### Takeaway

Each has a narrow job: segmented control for 2 to 5 closely related choices or subviews (nouns, title case, equal widths); stepper for small increments next to a visible value; slider for continuous ranges (min leading); pickers for medium-to-long lists, pull-downs for short ones; determinate progress whenever possible; page dots for at most about 10 flat pages; gauges for a value in a range (standard vs capacity, plus "accessory" complication look).

### Cited Findings

Segmented controls

- Linear set of equal-width segments; single choice (multi on macOS) or momentary actions; never mix action and selection segments in one control. : [HIG Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls)
- Max about 5 to 7 segments wide, about 5 on iPhone; text or images, not both; similar content sizes; nouns or noun phrases in title-style capitalization; no introductory text needed. : [HIG Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls)
- iOS: use to switch between closely related subviews (Calendar New Event vs Reminder); use a tab bar for separate app sections. macOS: use tab views in the main window area. : [HIG Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) (last update June 2023: pre-Liquid Glass text)
- iOS 26 segmented pickers, toggles, sliders "transform into liquid glass during interaction"; selection is signaled consistently with tab bars and sidebars. : [WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/), [WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)

Steppers

- Two-segment +/- control; displays no value, so put it next to a field showing the value; pair with a text field when large changes are likely; macOS Shift-click for bigger increments (e.g. 10x). : [HIG Steppers](https://developer.apple.com/design/human-interface-guidelines/steppers)

Sliders

- Track fills from minimum to thumb; optional min/max icons; min on leading (horizontal) or bottom (vertical); pair with field and stepper for wide ranges; don't use for audio volume on iOS. macOS: tick marks, circular sliders for repeating values, labels in sentence case ending in a colon, live feedback. : [HIG Sliders](https://developer.apple.com/design/human-interface-guidelines/sliders)
- iOS 26 SwiftUI sliders support tick marks (automatic with `step`) and `neutralValue` to start the fill from a non-leading point. : [WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/)

Pickers

- Medium-to-long lists; short lists use a pull-down button; very long lists use a list/table with an index; predictable ordering; show in context (bottom of window or popover), don't switch views. Minute intervals can be coarser (must divide 60). : [HIG Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers)
- iOS date picker styles: Compact (button showing value in accent color, opens a modal calendar/time editor), Inline (calendar for dates, wheels for time), Wheels, Automatic. Modes: date, time, date and time, countdown (not inline/compact). : [HIG Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers)
- SwiftUI picker styles: automatic, inline, menu, navigationLink, palette, radioGroup, segmented, tabs, wheel. Date picker styles: automatic, compact, field, graphical, stepperField, wheel. : [PickerStyle](https://developer.apple.com/documentation/swiftui/pickerstyle), [DatePickerStyle](https://developer.apple.com/documentation/swiftui/datepickerstyle)

Pop-up vs pull-down buttons

- Pop-up: flat list of mutually exclusive options, shows current selection, useful default, optional "Custom" item. Use pull-down instead for actions, multi-select, or submenus. iPadOS: in a popover or modal, a pop-up can replace a disclosure row. : [HIG Pop-up buttons](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons)
- Pull-down: commands directly related to the button (Add, Sort, Back history); at least three items; don't hide a view's primary actions in one; title only if it adds meaning; destructive items red and confirmed with an action sheet (iOS) or popover (iPadOS); "More" (ellipsis) button for low-priority items, weighing discoverability. : [HIG Pull-down buttons](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons)

Color wells

- Opens the system color picker (prefer it); macOS highlights the well while active and supports drag and drop of colors. : [HIG Color wells](https://developer.apple.com/design/human-interface-guidelines/color-wells)

Progress indicators

- Determinate (linear bar fills leading to trailing; circular fills clockwise) vs indeterminate (spinning activity indicator; macOS also an indeterminate bar). Prefer determinate; report pace accurately; keep it moving; switch indeterminate bar to determinate when possible; never switch spinner to bar; avoid vague labels like "loading"; consistent location; offer Cancel (and Pause if canceling loses work); alert before a cancel that loses progress. : [HIG Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators)
- Refresh control (pull to refresh): hidden activity indicator revealed by dragging down; still refresh automatically; optional title only for useful info (Podcasts shows last update time), never instructions. macOS: spinner for background work or tight spaces, unlabeled. : [HIG Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators)
- SwiftUI `ProgressView`: determinate (`value`/`total`), indeterminate (no value), or timer interval; styles linear, circular, automatic; on non-macOS the circular style may render as indeterminate. : [ProgressView](https://developer.apple.com/documentation/swiftui/progressview)

Page controls

- Dots for ordered flat pages; centered near the bottom; more than about 10 dots is too many (use a grid); at most two indicator images; don't color indicators. iOS: tap left/right of current dot, scrub to move; background styles automatic, prominent (only when primary navigation), minimal (no scrubbing). Not on macOS. : [HIG Page controls](https://developer.apple.com/design/human-interface-guidelines/page-controls)

Gauges

- Circular or linear path; standard style shows an indicator at the value, capacity style shows a fill up to the value; "accessory" variants echo watch complications (Lock Screen widgets). Write labels for current value and both endpoints (VoiceOver reads them); a gradient fill can communicate meaning. macOS level indicators: capacity (continuous or discrete, default green fill, tiered colors), rating, relevance. : [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges)
- SwiftUI GaugeStyle: circular, accessoryCircular (open ring with marker), accessoryCircularCapacity (closed ring, partial fill), linear, linearCapacity, accessoryLinear, accessoryLinearCapacity; default is a linear bar with indicator. Labels feed accessibility even when not drawn. : [GaugeStyle](https://developer.apple.com/documentation/swiftui/gaugestyle), [Gauge](https://developer.apple.com/documentation/swiftui/gauge)

Rating indicators

- Row of stars; no partial symbols; fixed spacing; let people change ratings inline. macOS only. : [HIG Rating indicators](https://developer.apple.com/design/human-interface-guidelines/rating-indicators)

### Inferences

- Web mappings: segmented control = `role="radiogroup"` of `role="radio"` (or native radios) with arrow keys when it selects, or a group of buttons when momentary; when it switches subviews, `role="tablist"`. Stepper = two buttons with `aria-label` "Increase X"/"Decrease X" beside an `<input type="number">` or `role="spinbutton"`. Slider = `<input type="range">`. Compact date picker = button showing value in accent text opening a popover with a calendar; `<input type="date">` is an acceptable native fallback. Pop-up button = `<select>` or a listbox button; pull-down = menu button (`aria-haspopup="menu"`). Linear determinate progress = `<progress value max>`; spinner = `role="status"` with an accessible name. Gauge = `<meter>` (fits the capacity/standard idea). Page control = `role="tablist"` of dots or buttons with `aria-label="Page 3 of 7"`.

### Gaps

- No HIG page for "Gauges" changes since 2022; no iOS 26 visual spec for gauges.
- HIG does not specify segmented control height or radius values for iOS 26.

## 4. Lists and tables: styles, row anatomy, separators, headers/footers, swipe actions, edit mode, pull to refresh, selection

### Takeaway

iOS 26 lists keep the plain / grouped / inset grouped family, but rows are taller with more padding, section corners are rounder, and section headers are no longer forced to all caps (title-style capitalization). Navigation rows get a disclosure chevron; the info (detail) button is only for more information, never navigation. Swipe actions: first action of each edge fires on full swipe, destructive is red, and the top of the context menu should match the swipe actions.

### Cited Findings

- Prefer text in lists; large or varied images belong in a collection. Let people edit (reorder especially) when sensible; on iOS people enter edit mode before selecting rows. : [HIG Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
- Selection feedback: hierarchy-navigation lists keep the selected row highlighted (to show the path, e.g. split views); option lists highlight briefly, then show a checkmark. : [HIG Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
- Keep row text succinct; middle truncation can preserve start and end; multicolumn column headings are nouns in title case without punctuation. : [HIG Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
- Grouped style uses headers, footers, extra space to separate groups; macOS bordered style can alternate row backgrounds. : [HIG Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
- Info (detail disclosure) button only reveals more information; use the disclosure indicator to drill in. Don't add an alphabetical index to a list with trailing accessories (they collide). : [HIG Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) (last update June 2023: pre-Liquid Glass text)
- macOS tables: click headers to sort (click again to reverse), resizable columns, alternating row colors for wide tables, outline view for hierarchy. : [HIG Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
- iOS 26: lists, tables, forms have "a larger row height and padding"; sections have an increased corner radius matching controls; section headers adopt title-style capitalization and "no longer render entirely in capital letters regardless of the capitalization you provide". : [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)
- Before iOS 26, inset grouped headers were uppercased by default and developers used `textCase(nil)` to opt out. : [Sarunw](https://sarunw.com/posts/swiftui-list-section-header-textcase/); [SwiftUI textCase](<https://developer.apple.com/documentation/swiftui/view/textcase(_:)>)
- Developer reports (secondhand, not Apple) describe iOS 26 Settings headers as roughly headline weight (17 pt semibold) in secondary label color, versus the older 13 pt uppercase footnote style; MacStories notes groups are slightly more spaced and inset. : [GitHub issue (gariasf/green-friends #32)](https://github.com/gariasf/green-friends/issues/32), [MacStories iOS 26 review](https://www.macstories.net/stories/ios-and-ipados-26-the-macstories-review/3/)
- List styles: automatic, plain, grouped, inset, insetGrouped, sidebar, bordered (macOS, optional alternating rows), elliptical/carousel (watchOS). : [SwiftUI ListStyle](https://developer.apple.com/documentation/swiftui/liststyle)
- Row separators can be hidden or tinted per row/section; `listSectionSpacing` customizes section gaps (iOS 17+). : [listRowSeparator](<https://developer.apple.com/documentation/swiftui/view/listrowseparator(_:edges:)>), [listSectionSpacing](<https://developer.apple.com/documentation/swiftui/view/listsectionspacing(_:)>)
- Rows can carry a trailing value via `LabeledContent` (label plus read-only or editable value, adapts to forms; text made selectable where possible) and a subtitle via a second Text. : [LabeledContent](https://developer.apple.com/documentation/swiftui/labeledcontent)
- Badges: "optional, supplementary information"; keep short; appear in list rows, tab bars, toolbar items, menus. : [SwiftUI badge(_:)](<https://developer.apple.com/documentation/swiftui/view/badge(_:)>)
- Swipe actions: leading or trailing edge; actions appear in order starting from the originating edge; symbols auto-switch to fill variant; first action per edge runs on full swipe unless `allowsFullSwipe: false`; destructive role renders red; `tint` recolors (examples: unread blue, flag orange); adding swipe actions removes the synthesized Delete, so add your own. : [SwiftUI swipeActions](<https://developer.apple.com/documentation/swiftui/view/swipeactions(edge:allowsfullswipe:content:)>)
- UIKit: leading/trailing configurations, `performsFirstActionWithFullSwipe`, action styles normal and destructive. : [UISwipeActionsConfiguration](https://developer.apple.com/documentation/uikit/uiswipeactionsconfiguration), [UIContextualAction.Style](https://developer.apple.com/documentation/uikit/uicontextualaction/style-swift.enum)
- "Match top menu actions to swipe actions" for the same item. : [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)
- Edit mode: `EditButton` toggles edit mode; with onDelete/onMove the list shows delete and reorder controls; button reads "Done" while active. : [SwiftUI EditButton](https://developer.apple.com/documentation/swiftui/editbutton)
- Pull to refresh: `refreshable` on a List enables the standard gesture; dragging down reveals a progress indicator that stays visible while the async refresh runs. : [SwiftUI refreshable](<https://developer.apple.com/documentation/swiftui/view/refreshable(action:)>)

### Inferences

- Settings-style row anatomy (from observation of Apple's Settings, not a published spec): leading SF Symbol in white on a colored rounded square, title, optional subtitle, trailing value in secondary label, trailing chevron for navigation, or switch, or checkmark for a selected option. Separator starts at the title's leading edge (inset past the icon).
- Web: each section = `<section aria-labelledby>` with a heading + `<ul>`; navigation rows = `<a>` covering the whole row; option rows = `role="radio"` or `aria-checked` with a checkmark; swipe actions need a non-gesture equivalent (row "More" menu button or context menu) because touch swipe is not keyboard- or screen-reader-accessible; edit mode = an Edit/Done button that reveals delete and drag-handle controls (`aria-roledescription` and keyboard move up/down for reorder).

### Gaps

- Apple publishes no pixel spec for the Settings icon square (size, radius, colors) or for iOS 26 row height and section radius values; the developer-reported header size is secondhand.
- Current HIG lists page has no dedicated swipe-action design guidance (an older "swipe actions" guideline is not on the current page); rules above come from API docs.

## 5. Context menus and pull-down/pop-up menus

### Takeaway

Context menus (touch and hold, secondary click) hold the few most relevant item commands, hide (not dim) unavailable items, use at most about three groups and one submenu level, put destructive items last in red, and on iOS show a preview of the item. Every command must also exist in the main UI.

### Cited Findings

- Reveal via touch and hold (iOS/iPadOS/visionOS), Control-click or secondary click (macOS/iPadOS). : [HIG Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus)
- Relevance first, small number of items, consistent support across the app, items also available in main interface, max one submenu level with a predictive title, hide unavailable items (macOS Cut/Copy/Paste exception), most-used items nearest the finger/pointer (may reverse order when opening above), no keyboard shortcuts shown, about three groups max, destructive items at the end marked destructive (red text). : [HIG Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus)
- Titles rarely; only when clarifying (e.g. count of selected messages). Familiar standard icons for Copy, Share, Delete. iOS: context menu or edit menu, not both; preview of content (condensed item) with clipping path matching its shape; tapping the preview can open it. : [HIG Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus) (last update Dec 2023: pre-Liquid Glass text)
- Menus generally: verb labels, title-style capitalization, drop articles, ellipsis when more input is needed, unavailable items dimmed in regular menus, frequent items first, separators between logical groups, submenus sparingly (single level, about five items), toggled items via changeable label or checkmark. Icons: use sparingly, all or none within a group. : [HIG Menus](https://developer.apple.com/design/human-interface-guidelines/menus) (updated June 8 2026 for menu item icons)
- iOS menu layouts: small (top row of 4 icon-only items), medium (top row of 3 icons with short labels, e.g. Notes Scan/Lock/Pin), large (default list). : [HIG Menus](https://developer.apple.com/design/human-interface-guidelines/menus)
- iOS 26 menus: icons consistently on the leading edge, now on macOS too; menus, alerts, popovers flow out of the glass control that opened them. : [WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/)
- Don't repeat or tweak icons for closely related actions; use one symbol for the group. Action sheets now spring from the source control. : [WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)
- `contextMenu(menuItems:preview:)`: Button, Toggle, Picker items; Menu for submenus; Section for groups; macOS shows no preview. : [SwiftUI contextMenu](<https://developer.apple.com/documentation/swiftui/view/contextmenu(menuitems:preview:)>)
- Menu with primary action: tap runs the primary action, long press or indicator opens the menu. : [SwiftUI Menu](https://developer.apple.com/documentation/swiftui/menu)

### Inferences

- Web: `contextmenu` event plus long-press (around 500 ms) on touch, always with a visible alternative (a "More" button). Menu = `role="menu"`/`menuitem`, arrow keys, Escape, focus return; groups via `role="group"` + separators; leading icon column; destructive item last, red text plus icon. Hide items that don't apply in context menus, dim them in toolbar menus.

### Gaps

- No Apple timing value for long-press duration found.

## 6. Text fields, search fields, token fields, labels, placeholders

### Takeaway

Apple fields use placeholder hints ("Email") inside the field, optionally with a separate label; trailing clear button on iOS; validate emails on leaving the field but usernames/passwords before leaving. Search in iOS 26 lives at the bottom toolbar, as a tab, or inline, with search-as-you-type, suggestions, scope bars, and tokens.

### Cited Findings

- Text field for small amounts of text; placeholder hint such as "Email" or "Password"; because placeholder disappears, a separate label "can also be useful"; secure fields for passwords; size matches expected input; stack vertically with consistent widths; logical tab order. : [HIG Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields)
- Validation timing: email when switching fields; user name or password before switching away. Number formatters, locale-aware. Correct keyboard type on iOS. : [HIG Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields)
- iOS: Clear button at trailing end; leading end indicates purpose, trailing end extra features. macOS: combo box for text plus list. : [HIG Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields)
- Search field = search icon, clear button, placeholder describing scope; start searching while typing; recent and predictive suggestions; most relevant first; scope bars default broad; tokens as filters paired with suggestions. : [HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields) (updated June 2025, June 2026)
- iOS placements: tab (standard tab landing page, or button appearance that focuses the field immediately), toolbar (bottom preferred if room, e.g. Settings, Mail, Notes; top when bottom content must stay visible, e.g. Wallet), or inline above the list it filters (can pin to top toolbar). iPad/Mac: trailing toolbar or top of sidebar. : [HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)
- Token field (macOS only): text becomes tokens on comma (optionally Return), tokens have context menus, can be dragged, suggestion delay tunable. : [HIG Token fields](https://developer.apple.com/design/human-interface-guidelines/token-fields)
- Labels: four label colors (label, secondaryLabel, tertiaryLabel for unavailable items, quaternaryLabel for watermarks); make useful text (errors, addresses) selectable. : [HIG Labels](https://developer.apple.com/design/human-interface-guidelines/labels)

### Inferences

- Web: `<input type="search">` with `role="search"` landmark, clear button with `aria-label="Clear"`, results updating live with an `aria-live="polite"` result count; tokens = removable chips with a delete button each; follow Apple's placeholder-as-hint model only inside grouped form rows where the row's label is visible in the leading column (form label on the left, value right), otherwise keep a visible label.

### Gaps

- No HIG rule on error message placement for text fields in iOS 26 found.

## 7. Badges, in-app notifications/banners, activity views (share sheet)

### Takeaway

Badges are red ovals with a number (app icon: unread notifications only; tab: critical new info). In foreground, don't notify; update badges or insert data in place. Share always goes through the Share button and the system share sheet.

### Cited Findings

- App icon badge: small filled oval with a number of unread notifications only; never weather, scores, dates; keep current; never fake a badge. : [HIG Notifications](https://developer.apple.com/design/human-interface-guidelines/notifications)
- In foreground, present new info discoverably but not intrusively, e.g. increment a badge or insert data (Mail adds the message to the list rather than notifying). : [HIG Notifications](https://developer.apple.com/design/human-interface-guidelines/notifications)
- Tab badge: red oval with white number or exclamation point, reserved for critical information. : [HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- Activity view: opened from the Share button, as a sheet or popover; app-specific actions listed before system ones; don't duplicate system actions (Print), custom actions use a short verb title without company name, exclude irrelevant activities, symbol icons about 70x70 px area. : [HIG Activity views](https://developer.apple.com/design/human-interface-guidelines/activity-views)

### Inferences

- Web: `navigator.share()` on the Share button where available, falling back to a popover with Copy Link and similar; badge numbers need text alternatives (`aria-label="Inbox, 3 unread"`).

### Gaps

- No HIG page for an in-app (non-system) banner component; Apple's in-app status guidance is "integrate status into the interface" (see section 9).

## 8. Empty states and loading states

### Takeaway

Apple's empty state is `ContentUnavailableView`: symbol, title, description, optional actions, also used for network errors and no search results. Loading: show something immediately (placeholders/redacted), use determinate progress when known, refresh control for lists.

### Cited Findings

- ContentUnavailableView for when content can't display: "a network error, a list without items, a search that returns no results"; built from label (title + symbol/image), description, actions; built-in `.search` and `.search(text:)` variants. iOS 17+. : [SwiftUI ContentUnavailableView](https://developer.apple.com/documentation/swiftui/contentunavailableview)
- Loading: "Show something as soon as possible" with placeholder text, graphics, or animations; let people do other things meanwhile; avoid alerts at launch, show cached/placeholder data with a nonintrusive label for problems like no network. : [HIG Loading](https://developer.apple.com/design/human-interface-guidelines/loading), [HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)
- Redaction reasons: placeholder (generic placeholders, the skeleton look), privacy, invalidated (pending update). : [SwiftUI RedactionReasons](https://developer.apple.com/documentation/swiftui/redactionreasons), [redacted(reason:)](<https://developer.apple.com/documentation/swiftui/view/redacted(reason:)>)

### Inferences

- Web: empty state = centered block with a large secondary-colored symbol, a heading, one sentence, and up to one or two buttons; use the same component for "No Results for 'query'" and for offline errors with a Retry action. Skeleton = layout-matched gray bars (`aria-busy="true"` on the container, `aria-hidden` on bars).

### Gaps

- Apple publishes no delay threshold (e.g. 300 ms) before showing a spinner.

## 9. Feedback: haptics, confirmation patterns, toasts

### Takeaway

Apple has no toast component in the HIG. Feedback is matched to significance: passive status integrated near the content, confirmation only for significant tasks (people expect success), alerts only for critical actionable info, warnings only for unexpected irreversible loss. Haptics come in notification (success/warning/error), impact, and selection families.

### Cited Findings

- Match delivery to significance; status passive, data-loss warnings interrupt. Use multiple channels (color, text, sound, haptics) for accessibility. : [HIG Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback)
- Integrate status into the interface near the items (Mail toolbar shows last update and unread count). Confirm completion only for sufficiently important tasks (Apple Pay); "people typically expect their action or task to succeed, they only need to know when it doesn't." Don't warn when loss is the expected result (Finder delete). : [HIG Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback)
- Alerts: sparingly; not merely informational; not for common undoable destructive actions; title up to two lines; buttons one or two words, "Cancel" always for cancel, avoid OK unless informational; default button trailing or top; destructive style only for destruction the person did not deliberately choose (Empty Trash confirm is not red). : [HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) (last update Feb 2024: pre-Liquid Glass text)
- Action sheets for choices tied to an intentional action; destructive buttons at top, Cancel at bottom; max four buttons including Cancel. : [HIG Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)
- Undo: shake on iPhone shows an "Undo <action>" alert; highlight undone results; multiple undo levels. : [HIG Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)
- Haptics: use system patterns per their meanings, consistently, complementing visuals, sparingly, optional. iOS categories: Notification (task outcome), Impact (physical metaphor), Selection (values changing). Standard switches, sliders, pickers play haptics automatically. : [HIG Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)
- SwiftUI SensoryFeedback: success, warning, error, selection, increase, decrease, start, stop, alignment, levelChange, impact(weight/flexibility, intensity), pathComplete. : [SwiftUI SensoryFeedback](https://developer.apple.com/documentation/swiftui/sensoryfeedback)
- Toasts: no Apple HIG component was found; community commenters note Apple Music shows toast-like confirmations but there is no public API, and iOS has no built-in toast. Treat as observation, not Apple guidance. : [Reddit r/iOSProgramming thread](https://redlib.hackliberty.org/r/iOSProgramming/comments/1k15b2c/toastkit_for_easy_toasting/mnk4vew/?context=3), [Medium tutorial](https://medium.com/@garejakirit/how-to-create-a-toast-message-in-ios-swift-like-android-2f8e96248eb5)

### Inferences

- Apple-like web confirmation hierarchy: (1) in place (button morphs to a checkmark or "Saved", row updates, badge count changes); (2) for a significant completed task, a brief centered checkmark HUD (observed in Apple apps, undocumented); (3) undo via an inline Undo control rather than a bottom toast. Haptics: no reliable web equivalent on iOS Safari; lean on visual and `aria-live` feedback.

### Gaps

- No Apple documentation of the checkmark HUD ("Added to Library") pattern; could not cite.
- Did not verify `navigator.vibrate` support status on iOS Safari.

## 10. Divergences from Apple (skill files: components.md, patterns.md, plus related lines in foundations.md)

### Takeaway

The skill covers buttons, fields, dialogs, sheets, toasts, menus, nav, grouped lists, cards, and empty states, but contradicts Apple on toggle color, toasts as the default confirmation, button shape, capitalization, section headers, empty-state scope, and placeholder use, and has no entries at all for most iOS controls (toggles, segmented controls, steppers, sliders, pickers, progress, context menus, swipe actions, badges, search).

### Cited Findings

Contradictions

- foundations.md line 25: `accent` is the background of "the selected tab or toggle". Apple: switch default is green; change only if necessary. : [HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles)
- components.md Toasts + patterns.md Feedback/Interruptions table ("Passive status ('Saved') → Toast"; "brief toast that fades"): Apple has no toast; passive status is integrated near the content, success confirmation is reserved for significant tasks. : [HIG Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback)
- components.md Buttons "12px radius (fully rounded capsules for compact buttons)" and foundations.md "12px controls": iOS 26 bordered buttons are capsules by default at all sizes; rounded rects only for macOS mini/small/medium. : [WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/), [WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)
- foundations.md "Sentence case everywhere": Apple uses title-style capitalization for button labels, menu items, segment labels, column headings, alert button titles, and (iOS 26) section headers; sentence case for alert messages and macOS slider labels. : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [HIG Menus](https://developer.apple.com/design/human-interface-guidelines/menus), [HIG Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls), [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)
- components.md Grouped lists "group title above in Footnote `secondary-label`": that is the pre-iOS 26 size (and it was uppercase); iOS 26 headers are larger and in their own case with taller rows and rounder sections. : [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass); size per developer reports [GitHub issue](https://github.com/gariasf/green-friends/issues/32)
- components.md Empty states "Avoid: errors or permission problems": Apple's ContentUnavailableView explicitly covers network errors as well as empty lists and no search results. : [ContentUnavailableView](https://developer.apple.com/documentation/swiftui/contentunavailableview)
- components.md Text fields "placeholder-only labels" avoid, patterns.md "Placeholders only show format examples": Apple's own example placeholders are field names ("Email", "Password"), with a separate label optional; iOS forms put the label in the row's leading column. : [HIG Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields), [LabeledContent](https://developer.apple.com/documentation/swiftui/labeledcontent)
- patterns.md Destructive "Destructive color goes only on the button that destroys" and "confirm with a dialog": Apple refines this: no destructive style in an alert confirming a deliberately chosen destructive action; menus and pull-downs confirm via an action sheet with the destructive item at top and Cancel at bottom; don't alert for common undoable deletions. : [HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets), [HIG Pull-down buttons](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons)
- components.md Buttons loading "width stays stable when the label switches to loading": Apple changes the label text ("Checkout" to "Checking out…") next to the spinner. : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- components.md Menus "disabled item" state: true for regular menus, but context menus hide unavailable items instead of dimming. : [HIG Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus)
- components.md Tooltips (three-part header/body/footer tables): Apple's tooltips are a "brief phrase" explaining a control (macOS/visionOS); richer content belongs in a popover. : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)

Under-specified relative to Apple

- Buttons: missing the style ladder (plain, bordered/gray, prominent, glass, glassProminent), sizes (small to extra large), roles (cancel, destructive, confirm, close), "one or two prominent per view" (skill says one per section, roughly compatible), "style not size", macOS ellipsis rule, title-case verbs. : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [ButtonRole](https://developer.apple.com/documentation/swiftui/buttonrole)
- No toggle/switch entry: switch only in list rows, green default, toggle-button (`aria-pressed`) outside lists, checkbox/radio rules for desktop. : [HIG Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles)
- No segmented control entry (only a mention in data.md for time ranges and in text fields): limits of about 5 on phone, nouns, equal widths, no mixing text and icons. : [HIG Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls)
- No stepper, slider, picker/date picker, pop-up vs pull-down, color well, page control, gauge, or rating entries. : [HIG Steppers](https://developer.apple.com/design/human-interface-guidelines/steppers), [HIG Sliders](https://developer.apple.com/design/human-interface-guidelines/sliders), [HIG Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers), [HIG Pop-up buttons](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons), [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges)
- No progress indicator entry: patterns.md Loading covers skeletons and spinners but not "prefer determinate", "never switch spinner to bar", "avoid vague 'Loading' labels", Cancel/Pause. : [HIG Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators)
- Grouped lists: missing leading icon tile, subtitle, info (detail) button vs chevron rule, checkmark selection for option lists, persistent highlight for navigation lists, swipe actions (leading/trailing, full swipe, red destructive, match context menu top), edit mode (Edit/Done, delete, reorder), pull to refresh, plain vs inset grouped choice. The "about 10 rows per group" cap has no Apple basis found. : [HIG Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), [swipeActions](<https://developer.apple.com/documentation/swiftui/view/swipeactions(edge:allowsfullswipe:content:)>), [EditButton](https://developer.apple.com/documentation/swiftui/editbutton), [refreshable](<https://developer.apple.com/documentation/swiftui/view/refreshable(action:)>), [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)
- Menus: missing context-menu specifics (long press/right click, preview, three groups max, one submenu level, items duplicated in main UI), leading icons all-or-none per group, small/medium icon-row layouts, title case, ellipsis. : [HIG Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus), [HIG Menus](https://developer.apple.com/design/human-interface-guidelines/menus)
- No search field entry (bottom placement on iPhone, search as you type, suggestions, scopes, tokens). : [HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)
- Navigation bars: no badge rule (red oval, critical info only). : [HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- Text fields: missing trailing clear button, secure fields, size-to-content widths, Apple's validation timing split (email on leave; username/password before leaving). : [HIG Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields)
- No share/activity rule (Share button opens the system share sheet). : [HIG Activity views](https://developer.apple.com/design/human-interface-guidelines/activity-views)

Consistent with Apple (no change needed)

- 44px targets, press states, primary action last/trailing in dialogs, Cancel never default, prefer undo over confirmation, chevron only on navigating rows, separator inset, destructive menu item last and separated, no dialog on launch, skeletons that match layout. : [HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus), [HIG Loading](https://developer.apple.com/design/human-interface-guidelines/loading)

### Inferences

- Highest-impact fixes: (1) switch on-color to system green and add a Toggles entry; (2) demote toasts to a last resort behind in-place confirmation; (3) capsule buttons with a size scale; (4) title-style capitalization for controls and iOS 26-style section headers; (5) add segmented control, stepper, slider, picker, progress, context menu, swipe actions, search entries.
- Patterns.md timing rules (100 ms response, 1 s/4 s thresholds, 300 ms spinner delay) are general UX conventions with no Apple source found; keep them but don't attribute them to Apple.

### Gaps

- Did not re-read foundations.md and data.md fully; only grepped them for control terms. Other conflicts may exist there.
- Settings row metrics and iOS 26 control dimensions remain unpublished; any pixel values the skill adopts will be approximations.
