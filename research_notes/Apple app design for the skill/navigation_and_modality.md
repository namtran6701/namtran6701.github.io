# Apple navigation and modality patterns (iOS / iPadOS / macOS, Liquid Glass era) mapped to the web

Method note: HIG text was pulled from Apple's own HIG data endpoints (the JSON behind each developer.apple.com/design/human-interface-guidelines page) on 2026-12-10, so quotes reflect the live HIG, including change-log entries dated up to September 2026. WWDC transcripts were pulled from the developer.apple.com video pages. The separate "Navigation bars" HIG page no longer exists: per the Toolbars change log (June 9, 2025) its guidance was "incorporated" into Toolbars. Change-log dates are given so the report writer can tell 2025/2026 guidance from older guidance.

## Tab bars (count, labels, symbols, badges, Liquid Glass behavior, search tab, accessory, iPad tab bar vs sidebar)

### Takeaway

A tab bar is navigation only (never actions), always visible except under a modal, with single-word labels plus filled symbols, no disabled or hidden tabs, red badges only for critical info, and as few tabs as possible (Apple gives no hard number for iPhone; it says avoid the More overflow and keep customizable defaults to five or fewer). In the 2025+ design it floats on Liquid Glass at the bottom on iPhone, can minimize on scroll, can carry a persistent accessory (mini player), and can end with a dedicated search tab; on iPad it sits at the top and can convert to a sidebar.

### Cited Findings

- Use a tab bar "to support navigation, not to provide actions"; controls that act on the current view belong in a toolbar ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- Keep the tab bar visible as people move between sections; hiding it makes people forget where they are. The only exception is a modal covering it, "because a modal is temporary and self-contained" ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- Number of tabs: no fixed number. "Use the appropriate number of tabs", "it's generally easier to navigate among fewer tabs"; for complex structures consider a sidebar or a tab bar that adapts to a sidebar ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- "Avoid overflow tabs": when space runs out, the trailing tab becomes a More tab in iOS/iPadOS that lists the rest, which hurts discoverability ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- If people can customize tabs (iPad), "aim for a default list of five or fewer to preserve continuity between compact and regular view sizes" ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- "Don't disable or hide tab bar buttons, even when their content is unavailable." If a section is empty, explain why ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- Include tab labels, "Use single words whenever possible." Icons sit above labels in compact width and beside labels in regular width. "Prefer filled symbols or icons" ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- Badge: "a red oval containing white text and either a number or an exclamation point"; "Reserve badges for critical information so you don't dilute their impact" ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- Avoid tinting tab labels a color similar to the content behind; with colorful content prefer a monochromatic tab bar ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- iOS: the tab bar "floats above content at the bottom of the screen" on a Liquid Glass background. With an attached accessory (Music MiniPlayer) you can minimize the tab bar and move the accessory inline when people scroll down; tapping a tab or scrolling to the top exits the minimized state ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)). Change log: Liquid Glass guidance added July 28, 2025, updated December 16, 2025, terminology/art updated June 8, 2026.
- Minimize behavior is opt-in (`tabBarMinimizeBehavior`, e.g. `.onScrollDown`); the bar "re-expands when scrolling in the opposite direction" ([WWDC25 Build a SwiftUI app with the new design](https://developer.apple.com/videos/play/wwdc2025/323/); [WWDC25 Build a UIKit app with the new design](https://developer.apple.com/videos/play/wwdc2025/284/)).
- Accessory views are for persistent features like playback; "Avoid placing screen-specific actions here: a checkout button, for example, belongs with the content it supports" (paraphrased) ([WWDC25 Get to know the new design system](https://developer.apple.com/videos/play/wwdc2025/356/)). When minimized, the accessory animates down inline with the tab bar and should adapt its content to the smaller space ([WWDC25 UIKit session](https://developer.apple.com/videos/play/wwdc2025/284/)).
- A tab bar "can include a dedicated search tab at the trailing end" ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)). iOS 26 introduced it as a separate Search tab at the bottom ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Search-tab styles (HIG updated June 8, 2026): Standard tab (looks like other tabs, opens a search landing page with field at top, good for discovery like Apple TV) vs Button appearance (separate button, tapping focuses the field and raises the keyboard, transient, returns to the previous tab on exit) ([HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)).
- iOS 27 was reported (Bloomberg via 9to5Mac, May 2026) to re-integrate search into the tab bar in Music, Podcasts, News and TV ([9to5Mac](https://9to5mac.com/2026/05/12/ios-27-to-make-key-design-changes-to-streamline-liquid-glass-report/)); this matches the HIG's new "Standard tab" style, but the report itself is secondhand.
- A third-party WWDC26 roundup mentions a new `.prominent` tab role for items like a cart or create button ([DEV Community roundup](https://dev.to/arshtechpro/wwdc26-whats-new-in-swiftui-a-developers-breakdown-1333)); not confirmed in the HIG text retrieved.
- iPadOS: tab bar "near the top of the screen", either fixed (`tabBarOnly`) or with a button that converts it to a sidebar (`sidebarAdaptable`). "Prefer a tab bar for navigation"; offer conversion to sidebar if the app is complex ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)). For a sidebar with no tab-bar option, use a navigation split view ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- iPadOS 26: Music's sidebar has a button that "fluidly morphs into a tab bar"; when rotated to portrait "a sidebar can respond by morphing back into a tab bar"; "If you're still not sure which navigation is best for your app, start with a tab bar" ([WWDC25 Elevate the design of your iPad app](https://developer.apple.com/videos/play/wwdc2025/208/)).
- iPadOS: toolbar and tab bar can share the same horizontal space at the top ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- Tab state: tabs give access to multiple top-level hierarchies and each tab's state should be preserved; avoid a catch-all "Home" tab that duplicates features from other tabs; "Always keep the tab bar persistent throughout your app" ([WWDC22 Explore navigation design for iOS](https://developer.apple.com/videos/play/wwdc2022/10001/), older but not contradicted by current HIG). The HIG says tab bars let people switch "while preserving the current navigation state within each section" ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).

### Inferences

- Web mapping, phone width: a fixed bottom `<nav aria-label="Primary">` floating pill (inset from screen edges, glass/blur background) with 3 to 5 links, each icon above a one-word label, `aria-current="page"` on the active one. Each tab is a real URL; keep per-tab sub-route and scroll position in memory (or sessionStorage) so returning to a tab restores where the person was, which mirrors Apple's per-tab state.
- Tapping the already-active tab should pop that tab to its root (common iOS behavior, not found stated in the HIG text retrieved; see Gaps).
- Minimize-on-scroll on the web: shrink the pill on scroll down, restore on scroll up or at top; only worth it when there is an accessory (mini player). Honor `prefers-reduced-motion` with an instant state change.
- Badge: red pill with white count, `aria-label` on the tab that includes the count (e.g. "Inbox, 3 unread"), used only for items needing attention.
- Desktop/tablet: the same destinations as a top tab bar or a sidebar, with a toggle between them for apps with many sections.

### Gaps

- The current HIG gives no maximum tab count for iPhone; the familiar "up to five tabs on iPhone" figure is from older HIG versions and was not found in the live text.
- "Tap active tab to scroll to top / pop to root" is a long-standing system behavior but was not found in the retrieved HIG text.
- Official iOS 27 / WWDC26 session content on tab bars (e.g., prominent tab role, whether minimize behavior changed) was not retrieved; only secondhand reports.

## Hierarchical (push) navigation: navigation bar, large vs inline title, back button, swipe back, toolbar placement

### Takeaway

Drill-down uses a push: the next screen slides in from the trailing edge, the top bar (now just "toolbar", formerly "navigation bar") shows a short title (large on root screens collapsing to inline on scroll), a standard back control, and at most a few grouped actions with a single prominent primary action on the trailing side. Swipe from the edge (and, since iOS 26, anywhere in the content) goes back. The tab bar stays visible during pushes.

### Cited Findings

- "In iOS, a navigation-specific toolbar is sometimes called a navigation bar." Navigation toolbars appear at the top; content includes the view title, navigation controls (back/forward, search), and actions ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- "Use the standard Back and Close buttons... Prefer the standard symbols for each, and don't use a text label that says Back or Close" ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- Older (WWDC22) guidance: "the back button in the navigation bar changes to reflect the title of the screen I just came from", so people never need to remember how to get back ([WWDC22 10001](https://developer.apple.com/videos/play/wwdc2022/10001/)).
- Titles: provide a useful title; don't use the app name; "keep the title under 15 characters"; leaving the title empty is acceptable when content provides context (Notes) ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- iOS: "Use a large title to help people stay oriented... a large title transitions to a standard title as people begin scrolling the content, and transitions back to large when people scroll to the top" ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- iOS 26: large titles "are now placed at the top of the content scroll view, and scroll with the content underneath the bar"; navigation items support a subtitle (Mail shows unread count) and a `largeSubtitleView` (Mail's current filter button below the large title) ([WWDC25 284](https://developer.apple.com/videos/play/wwdc2025/284/)).
- iOS 26 bars are transparent by default, buttons sit on glass, and a scroll edge effect (soft blur/fade) replaces the bar background; remove custom bar backgrounds ([WWDC25 284](https://developer.apple.com/videos/play/wwdc2025/284/); [WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)). Scroll edge effects are "not decorative", one per view; "soft" is the iOS default, "hard" mostly macOS ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Swipe back: in iOS 26 people can "swipe back anywhere within the content area, not just the leading edge"; swipe actions on rows take priority over content back-swipe; you can swipe back or tap Back repeatedly while a transition is still settling ([WWDC25 284](https://developer.apple.com/videos/play/wwdc2025/284/)). Earlier: swipe left-to-right to go back while other tabs keep their state ([WWDC22 10001](https://developer.apple.com/videos/play/wwdc2022/10001/)).
- Push = default for drilling into hierarchy; "all instances when a disclosure indicator is used" should push (a chevron that triggers a different transition breaks the mental model); push is flipped in RTL; use push for content people toggle between often (Messages threads), not modals ([WWDC22 10001](https://developer.apple.com/videos/play/wwdc2022/10001/)).
- "When using a push transition, it's really important that the tab bar remains persistently anchored to the bottom of the screen" ([WWDC22 10001](https://developer.apple.com/videos/play/wwdc2022/10001/)).
- Toolbar items: leading edge = back and sidebar toggle, then title, optional document menu (not customizable); center = common controls (collapse to overflow when narrow); trailing = always-visible important items, inspector buttons, optional search, More menu, and the primary action like Done ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- "Use the .prominent style for key actions such as Done or Submit... Only specify one primary action, and put it on the trailing side of the toolbar" ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- Groups: aim for a maximum of three; group navigation and critical actions (Done, Close, Save) in their own visually distinct sections; keep text-labeled buttons separate from symbol buttons so they don't read as one control; prefer borderless system symbols, text only for actions symbols don't express (e.g., Edit) ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)). Text buttons, system Done/Close, and prominent buttons get their own glass background ([WWDC25 284](https://developer.apple.com/videos/play/wwdc2025/284/)).
- iOS: put only the most important items in the main bar; use a More menu (ellipsis) for the rest; don't add a manual overflow menu where the system provides one (iPadOS/macOS) ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- Top vs bottom: toolbar buttons can sit in top corners or along the bottom (`topBarLeading`, `topBarTrailing`, `bottomBar`); a scrolling toolbar button (Mail's compose at top of inbox) can stay hidden until people scroll up ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)). Mail's iOS 26 layout: leading filter item and trailing group of search + compose in the bottom toolbar via flexible spacer ([WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/)).
- macOS: every toolbar item must also exist as a menu bar command ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).

### Inferences

- Web: each pushed level is its own URL (`/projects/42/tasks/7`), so browser Back = Apple's back button and deep links restore the stack. Render a top bar with a back link (chevron, accessible name "Back to Projects" or the parent title) whose `href` is the parent route, not `history.back()` alone, so it works on deep-linked entry.
- Large title: an `<h1>` at the top of the scroll content that collapses into a compact centered title in the sticky bar via IntersectionObserver; only on root/list screens.
- Swipe back on the web conflicts with browser edge-swipe gestures on iOS Safari; do not implement custom edge-swipe in a browser tab (inference; installed PWA is a different case).
- Push transition on the web: View Transitions API with a trailing-to-leading slide, mirrored for RTL, disabled under reduced motion.

### Gaps

- Whether iOS 26/27 still shows the previous screen's title next to the back chevron by default was not confirmed from an Apple source. Apple forum threads only discuss styling of the glass back button ([Apple Developer Forums thread](https://developer.apple.com/forums/thread/814816)). Treat "back label shows previous title" as pre-2025 guidance and "use the standard back symbol, no 'Back' text" as current.
- No current HIG number for maximum toolbar items on iPhone.

## Split views and sidebars (2 and 3 columns) and collapse on iPhone

### Takeaway

Sidebars list top-level areas or collections, float on Liquid Glass (inset, content extends behind them), show at most two levels of hierarchy, are visible by default and hideable; deeper hierarchies use a three-column split view (sidebar, content list, detail) with persistent selection highlighting in each pane. In compact width (iPhone portrait, narrow iPad windows) split views collapse into a push stack.

### Cited Findings

- Sidebar: leading side, for "areas of your app or top-level collections of content, like folders and playlists"; needs a lot of space, so a tab bar may be better when space is limited, or a tab bar that provides both ([HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)).
- "In general, show no more than two levels of hierarchy in a sidebar. When a data hierarchy is deeper than two levels, consider using a split view interface that includes a content list between the sidebar items and detail view"; use disclosure controls for lots of content; short group labels ([HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)).
- Let people hide the sidebar (iPad edge swipe; macOS button and View menu Show/Hide Sidebar) but "Avoid hiding the sidebar by default" ([HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)). Add the sidebar toggle to the View menu on iPad ([WWDC25 208](https://developer.apple.com/videos/play/wwdc2025/208/)).
- Sidebar icons use the app accent color by default; fixed colors only where they add meaning (Mail VIP yellow) ([HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)).
- Liquid Glass: sidebars are "inset and built with Liquid Glass", content scrolls beneath them, and background extension mirrors hero imagery under the sidebar ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/); [HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)).
- iOS/iPadOS: "Consider using a tab bar first"; `sidebarAdaptable` tab view lets people switch between sidebar and tab bar and responds to rotation and window resizing ([HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)).
- macOS: avoid putting critical items at the bottom of a sidebar (windows get positioned so the bottom is hidden); consider auto-hiding the sidebar when the window shrinks (Mail) ([HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)).
- Split views: primary pane selection drives secondary pane, optional tertiary pane; "persistently highlight the current selection in each pane that leads to the detail view" ([HIG Split views](https://developer.apple.com/design/human-interface-guidelines/split-views)).
- iOS: "Prefer using a split view in a regular, not a compact, environment" (paraphrase of "regular, not a compact"). iPadOS: two panes (Mail) or three (Keynote); "Account for narrow, compact, and intermediate window widths" and make navigation between panes logical ([HIG Split views](https://developer.apple.com/design/human-interface-guidelines/split-views)).
- "Apps that don't use a tab bar can also adapt its navigation by collapsing its columns down" ([WWDC25 208](https://developer.apple.com/videos/play/wwdc2025/208/)).
- macOS: thin 1pt dividers preferred, sensible min/max pane sizes, hideable panes with multiple ways to restore (toolbar button, menu command, shortcut); prefer a split view over a new window for supplementary info ([HIG Split views](https://developer.apple.com/design/human-interface-guidelines/split-views)).
- Layout: "Don't change your app's functionality based on the space it occupies"; you can change how much is visible, e.g. switch from tab bar to sidebar in larger spaces ([HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout)).
- Search in split views goes at the trailing side of the toolbar and searches across columns (Mail, Notes); compact iPad windows put search above the content list column ([HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)).

### Inferences

- Web: CSS grid with 2 or 3 columns at wide widths; each column's selection in the URL (`/mail/inbox/msg-123`). Below a breakpoint, render only the deepest selected column and turn column changes into pushes with a back link to the previous column. Same URLs work at every width, which matches "don't change functionality, change what's visible."
- Selected row in a sidebar/list keeps a persistent fill highlight plus `aria-current`, even when focus moves to the detail.

### Gaps

- Exact iPad width thresholds where columns collapse are system-managed and not stated in the HIG.

## Modality: sheets, full-screen covers, popovers, alerts, action sheets / confirmation dialogs, and when to use each

### Takeaway

Use modality only with a clear benefit, keep it short, give an obvious dismissal, confirm before discarding user content, and never stack modals (an alert may sit over a modal; never two alerts). Sheet = scoped task tied to context (detents, grabber, swipe to dismiss); full-screen cover = media or complex multistep task; popover = small transient content on wide layouts only (becomes a sheet on iPhone); alert = critical, unexpected info or irreversible uncommon action (title, optional message, max 3 buttons); action sheet / confirmation dialog = choices about an action the person just initiated, now springing from the source control.

### Cited Findings

General modality

- Modal = separate mode that blocks the parent and requires explicit dismissal; use only "when there's a clear benefit"; keep tasks "simple, short, and streamlined"; avoid "an app within your app"; if a modal needs subviews, provide a single path and no buttons that look like dismiss ([HIG Modality](https://developer.apple.com/design/human-interface-guidelines/modality)).
- Full-screen modal for "in-depth content or a complex task" such as video, photos, camera, document markup, photo editing ([HIG Modality](https://developer.apple.com/design/human-interface-guidelines/modality)).
- Dismissal: on iOS/iPadOS people expect a button in the top toolbar or a swipe down; on macOS a button in the content ([HIG Modality](https://developer.apple.com/design/human-interface-guidelines/modality)).
- "if closing the view could result in the loss of user-generated content", explain and offer resolution, e.g. "an action sheet that includes a save option", regardless of gesture or button ([HIG Modality](https://developer.apple.com/design/human-interface-guidelines/modality)).
- Title the modal with its task; don't show multiple modal views; "never... more than one alert at the same time" ([HIG Modality](https://developer.apple.com/design/human-interface-guidelines/modality)).
- Modals on iOS present from the bottom and cover the tab bar; three uses: simple task, multistep task, full-screen content; limit modal-over-modal, though occasionally required ([WWDC22 10001](https://developer.apple.com/videos/play/wwdc2022/10001/)).
- Liquid Glass: interrupting tasks pair glass with a dimming layer; parallel tasks use glass separation without dimming; dragging a sheet up makes it more opaque and larger to signal deeper engagement ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).

Sheets

- Scoped task closely related to current context; in iOS/iPadOS sheets can be modal or nonmodal (Notes formatting sheet stays open while editing) ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).
- Detents: large (full height) and medium (about half); custom detents allowed; large is always supported; adding medium lets it rest at both; medium only prevents full height. Use medium for progressive disclosure (share sheet); skip it when full height is needed (Mail/Messages compose) ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).
- Include a grabber in resizable sheets; tapping it cycles detents; it works with VoiceOver for resizing ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).
- "Support swiping to dismiss a sheet"; if there are unsaved changes when swipe-dismiss starts, use an action sheet to confirm ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).
- One sheet at a time from the main interface; if a sheet leads to another, close the first ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).
- iPad: prefer page or form sheet styles, centered over a dimmed background ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).
- iOS 26: "partial height sheets are inset by default with a Liquid Glass background"; at full height the background becomes opaque and anchors to the screen edge; sheets can morph out of the button that presented them ([WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/)).
- macOS: sheet floats on the dimmed parent window, reasonable default size, other app windows still usable; use a panel for repeated input-and-observe tasks ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).

Popovers

- Small amount of info or functionality; closes on outside tap or on selection; stays open for multi-select until dismissed ([HIG Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)).
- Arrow points at the source; don't cover the source or essential content; one popover at a time, never cascading; nothing on top except an alert; one tap closes one and opens another ([HIG Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)).
- "Always save work when automatically closing a nonmodal popover"; discard only on explicit Cancel ([HIG Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)).
- Don't use popovers for warnings (use an alert) ([HIG Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)).
- "Avoid displaying popovers in compact views"; use a sheet instead ([HIG Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)).
- Menus, alerts, popovers, and dialogs morph out of the Liquid Glass control that presents them ([WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/); [WWDC25 284](https://developer.apple.com/videos/play/wwdc2025/284/)).

Alerts

- For critical info needed right away: problems, data-destroying warnings, confirming important actions. Use sparingly; not merely informational; not for common undoable actions even if destructive; yes for uncommon destructive actions that can't be undone; not at app start ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).
- Content: title, optional informative text, up to three buttons; optional text field (iOS/iPadOS/macOS/visionOS). Title describes what happened, no "Error 329347", max two lines; sentence case with punctuation for full sentences, title case without punctuation for fragments; message only if it adds value; don't explain the buttons ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).
- Alert typography is "now bolder and left-aligned" in the 2025 design ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Buttons: one or two word verbs tied to the text ("View All", "Reply"); "OK" only in informational alerts; never Yes/No; "Always use 'Cancel'" for the cancel button; title case, no punctuation ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).
- Placement: most likely button "on the trailing side in a row of buttons or at the top in a stack"; default button always trailing in a row or top of a stack; Cancel "typically on the leading side of a row or at the bottom of a stack" ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).
- Destructive style only for a destructive action the person "didn't deliberately choose"; when they deliberately chose it (Empty Trash), the confirm button is not destructive-styled so Return confirms. With a destructive action, include Cancel; never make Cancel the default; to force reading, make no button default; a single-button default alert uses Done, not Cancel ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)). Changelog: default/Cancel guidance enhanced February 2, 2024.
- Contrast with Buttons page: "Don't assign the primary role to a button that performs a destructive action, even if that action is the most likely choice" ([HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)). The two pages are in tension for deliberately chosen destructive actions; see Divergences.
- Alternate cancel: Escape or Command-Period on a keyboard, Home on iOS ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).
- Avoid alerts that scroll ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).

Action sheets / confirmation dialogs

- "Use an action sheet, not an alert, to offer choices related to an intentional action" (Mail cancel draft: delete draft or save draft); alerts are usually unexpected ([HIG Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)).
- Short one-line title; message only if needed; Cancel at the bottom; destructive buttons styled destructive and placed "at the top of the action sheet"; avoid scrolling; use an action sheet (not a menu) for choices triggered by an action ([HIG Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)).
- iOS 26: the action sheet "springs from the action itself" instead of always appearing at the screen bottom ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)). "Action sheets presented inline don't have a cancel button because the cancel action is implicit by tapping anywhere else"; without a source they are centered and include Cancel ([WWDC25 284](https://developer.apple.com/videos/play/wwdc2025/284/)).
- Context menus list destructive items at the end, red ([HIG Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus)).

### Inferences

- Web decision table: push route (drill-in) > popover (`popover` attribute + anchor positioning, wide only) > bottom sheet at phone widths / centered `<dialog>` at wide widths (scoped task) > full-screen route or `<dialog>` filling viewport (media, editor) > confirmation dialog anchored to the triggering button (choices about an action just taken) > alert `<dialog role="alertdialog">` (unexpected problem or irreversible uncommon action).
- Bottom sheet on the web: `<dialog>` opened with `showModal()` for modal sheets (dim backdrop) or `show()` for nonmodal; snap heights via CSS scroll-snap or drag handling at ~50% and ~full; a visible grabber button (`aria-label="Resize sheet"`) that toggles detents on click and keyboard; drag-down to dismiss runs the same unsaved-changes guard as Cancel. At wide widths render as centered form sheet.
- Alerts on the web: max three buttons; two side by side (Cancel leading, action trailing), three stacked (preferred top, Cancel bottom); `autofocus` on the default button, or on none when the person must read.
- Modal sheets that hold form input should not dismiss on backdrop click without the unsaved-changes guard; popovers may light-dismiss but must keep the entered state.

### Gaps

- The HIG no longer states explicit alert layout rules for "2 buttons horizontal, 3+ vertical"; it only says "row" vs "stack". The row/stack threshold is inferred from system behavior.
- Whether tapping the dimmed area dismisses an iPad form sheet was not found in the HIG.

## Button placement in sheets and modal views (Cancel, Done, Back, 2025 glass close/checkmark)

### Takeaway

In iOS/iPadOS sheets, Cancel (or Close) goes top-leading, Done top-trailing and prominent; Done must be paired with Cancel or Back, never all three. Multi-step sheets replace Cancel with Back on later steps and keep Done disabled until the final step. In the Liquid Glass design these render as glass symbol buttons: xmark for Cancel/Close, a tinted (blue) checkmark for Done; use text when a symbol is ambiguous.

### Cited Findings

- Cancel (or Close) dismisses without saving; Done dismisses after completing or saving; Back goes to a previous step and "isn't intended to dismiss a sheet" ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).
- "for sheets with a single view, the Cancel button belongs on the leading edge of the top toolbar. When present, the Done button belongs on the trailing edge" ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)). Change log: button placement updated March 24, 2026.
- Multi-step: first step Cancel leading, Done trailing "in an inactive state"; subsequent steps "the Back button replaces the Cancel button"; final step Done becomes active (image captions) ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).
- "Provide an alternative to the Done button": pair Done with Cancel or Back. "Avoid showing all three buttons... together" ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)).
- "A primary action, like Done, stays separate and appears tinted, often as a blue checkmark on iOS and iPadOS, or as a prominent text button on macOS" ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Standard icons: Done = `checkmark`, Cancel = `xmark`, Close = (standard close symbol) ([HIG Icons](https://developer.apple.com/design/human-interface-guidelines/icons)). Don't use text labels "Back" or "Close" ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)).
- "A pencil might suggest annotate, and a checkmark can look like confirm, making actions like Select or Edit easy to misread. When there's no clear shorthand, a text label is always the better choice" ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Older guidance (WWDC22): preferred action on the right in bolder font; inactive until required input exists; Cancel on the left; if input was entered, Cancel shows an alert or action sheet; otherwise dismiss immediately. Close "X" only for modals with minimal interaction and no text input, because "What happens if I tap close?" is ambiguous after edits ([WWDC22 10001](https://developer.apple.com/videos/play/wwdc2022/10001/)).
- Popover: include Close/Cancel/Done only if it clarifies saving vs not ([HIG Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)).
- Primary role buttons respond to Return and can close temporary views (sheets, alerts) ([HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)).
- macOS dialogs: buttons sit in the lower corner (a help/extra button sits in the opposite lower corner from dismissal buttons) ([HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)).

### Inferences

- Web phone-width sheet header: `[xmark Cancel]  Title  [checkmark Done]`, 44px round glass buttons, accessible names "Cancel" and "Done" (or the specific verb like "Save"), Done uses accent fill and `disabled`/`aria-disabled` until valid. On desktop `<dialog>`, follow macOS: buttons bottom-trailing, primary rightmost, Cancel to its left; Enter triggers primary, Escape triggers Cancel.
- Content-only modals (article, image viewer): single xmark close top-trailing (Apple's App Store Today pattern) is acceptable; forms need explicit labels.

### Gaps

- The exact current HIG wording on whether a no-input modal uses xmark trailing or leading was not found; WWDC22 example (App Store story) shows trailing X, while HIG Sheets places Cancel/Close leading in task sheets.

## Onboarding, launch, "What's new", permission requests

### Takeaway

Launch instantly into a launch screen identical to the first screen (no logo, no text, no ads), restore prior state, and skip onboarding when possible; if needed, make it short, interactive, optional, never repeated after skipping, and prefer contextual tips. Ask for permissions in context when the feature is first used, with a clear purpose string; a pre-permission screen may have exactly one button ("Continue"/"Next") that opens the system prompt, with no Cancel or Close.

### Cited Findings

- "Launch instantly"; launch screen "nearly identical to the first screen", no text, no branding unless part of the first screen, "Don't advertise"; restore previous state, including scroll position ([HIG Launching](https://developer.apple.com/design/human-interface-guidelines/launching)).
- Splash screen only briefly, ideally at the start of onboarding ([HIG Launching](https://developer.apple.com/design/human-interface-guidelines/launching); [HIG Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding)).
- Onboarding: "fast, fun, and optional"; teach through interactivity; prefer context-specific tips (TipKit) shown near the relevant UI; optional tutorial not re-shown after skipping but findable in help/settings; don't teach the system; no licensing in onboarding; postpone nonessential setup with good defaults; ask for ratings/purchases only after engagement ([HIG Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding)). Last updated June 10, 2024.
- Typography for onboarding is bolder and left-aligned in the 2025 design ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).
- Permissions: request "only when your app clearly needs access", ideally when people use the feature; avoid at launch unless the app can't function without it (navigation app + location); purpose string is a brief, active, specific full sentence ending in a period (good: "The app records during the night to detect snoring sounds."; bad: "Microphone access is needed for a better experience.") ([HIG Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)).
- Pre-alert screens: "Include only one button and make it clear that it opens the system alert"; don't title it "Allow"; use "Continue" or "Next"; don't offer cancel/close or other ways out ([HIG Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)).
- Tracking: no incentives, no fake alert images, no arrows pointing at Allow; these cause App Review rejection ([HIG Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)).
- If permission is a prerequisite, integrating it into onboarding lets you explain the benefit; otherwise ask at first use ([HIG Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding)).
- Don't show an alert at app start; show cached data and a nonintrusive label instead (e.g., no network) ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).

### Inferences

- Web: no splash/interstitial; server-render or skeleton the real first screen. Browser permission prompts (`Notification.requestPermission`, geolocation, camera) only on a user gesture inside the feature; any explainer before it has one "Continue" button.
- "What's new": render as a one-time sheet after an update with a short list of features (symbol, bold title, one line) and a single Continue button, dismissible, shown once per version, stored in localStorage. This is inferred from Apple's first-party apps, not from HIG text.

### Gaps

- No HIG page found covering "What's New" screens; Apple's in-app What's New sheets (Notes, Freeform, etc.) are observed patterns only. No source retrieved.

## Settings pattern and in-app settings

### Takeaway

Few settings, good defaults, general rarely changed options in a settings area, task-specific options in the view they affect, and no duplicates of system-wide settings. Settings open with standard shortcuts (Command-Comma) and, on Mac, a non-customizable toolbar of panes that restores the last pane.

### Cited Findings

- Defaults that work for most people; "Minimize the number of settings"; don't ask for info you can detect (Dark Mode, controllers); respect system settings and don't duplicate them (accessibility, scrolling, authentication) ([HIG Settings](https://developer.apple.com/design/human-interface-guidelines/settings)).
- General, infrequently changed settings go in the custom settings area; task options (show/hide parts, reorder, filter) belong on the screens they affect ([HIG Settings](https://developer.apple.com/design/human-interface-guidelines/settings)).
- Only the rarest options go in the system Settings app; consider a button that opens it ([HIG Settings](https://developer.apple.com/design/human-interface-guidelines/settings)).
- Command-Comma opens settings with a keyboard ([HIG Settings](https://developer.apple.com/design/human-interface-guidelines/settings)).
- macOS settings window: noncustomizable toolbar that indicates the active pane, title reflects the visible pane ("App Name Settings" if single pane), restore last-viewed pane, dim minimize/maximize ([HIG Settings](https://developer.apple.com/design/human-interface-guidelines/settings)).
- Settings on iPad/Mac uses search at the top of the sidebar to filter deep sections; iOS Settings puts search alone in a bottom toolbar ([HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)).

### Inferences

- Web: `/settings/<section>` routes; grouped inset lists (the skill's Grouped lists already match iOS Settings visually); sidebar of sections with search-to-filter at wide widths, list then push at phone widths; `Ctrl/Cmd+,` shortcut; changes apply immediately (iOS Settings has no Save button), with toasts not needed.

### Gaps

- The HIG does not specify whether settings changes should auto-apply vs explicit save; "apply immediately" is observed iOS Settings behavior, not cited.

## Search: field placement, scope bars, suggestions, tokens, search tab

### Takeaway

If search matters, give it a primary spot: iPhone bottom toolbar (expanded field or button that becomes a field above the keyboard) or a search tab; iPad/Mac trailing edge of the toolbar, or top of the sidebar when filtering it. Start searching as people type, show recents and suggestions, show the current scope, default broad then narrow with a scope bar or tokens, and let people clear history.

### Cited Findings

- Primary position if important (Notes bottom toolbar; Photos and TV search tab); one search location for everything where possible, local filter search for distinct sections (Music library); show current scope (placeholder, scope bar, title); suggestions and recents; let people clear search history ([HIG Searching](https://developer.apple.com/design/human-interface-guidelines/searching)). Updated June 8, 2026.
- Field anatomy: Search icon, Clear button, placeholder describing what's searchable; start search immediately on typing; prioritize and categorize results ([HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)).
- Scope bar for clearly defined categories (Mail: all mailboxes vs current); default to broader scope; tokens are selectable/editable chips for common filters (a contact in Mail); pair tokens with suggestions so people discover them ([HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)).
- iOS placements: tab, toolbar (bottom or top), inline. "Place search at the bottom if there's room" (Settings alone; Mail and Notes alongside controls); top when bottom content must not be covered (Wallet); inline fields above the list they filter, optionally pinned on scroll ([HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)).
- The system may minimize bottom search into a button; tapping it shows a full-width field above the keyboard; `searchToolbarBehavior` opts in when search isn't central ([WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/)).
- iPad/macOS: trailing toolbar placement, ideal for split views; sidebar-top search to filter navigation (Settings); search as a sidebar/tab item for discovery (Music, TV); focus the field immediately in a dedicated search area, except on iPad with only a virtual keyboard ([HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)).
- With a search tab on iPad/Mac, the field appears centered above browsing suggestions ([WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/)); UIKit supports `integratedCentered` placement ([WWDC25 284](https://developer.apple.com/videos/play/wwdc2025/284/)).

### Inferences

- Web: `<search>` element containing `<input type="search">` with a visible or `aria-label` label, results in a live region count; query, scope, and tokens in the URL (`?q=&scope=&tag=`); phone widths put the field in a bottom bar that lifts above the on-screen keyboard (use `visualViewport` to position); desktop puts it trailing in the top bar; `/` or `Cmd+K` focus shortcut; recents with a Clear action.

### Gaps

- The search-tab "Button appearance" vs "Standard tab" naming is from the June 2026 HIG; matching official WWDC26 session content was not retrieved.

## Undo and destructive actions

### Takeaway

Prefer undo to confirmation: no alert for common, undoable deletions; alert (or action sheet for an intentional action with alternatives) only for uncommon, irreversible destruction. Undo is multi-level, predictable (name the action: "Undo Typing"), visibly shows its result, and uses standard triggers (Edit menu, Cmd-Z / Shift-Cmd-Z, three-finger swipe, shake on iPhone).

### Cited Findings

- Help people predict the result (shake alert describes it; menu labels like "Undo Typing", "Redo Bold"); show the result, scrolling to restored content if off screen; allow many undos since the last logical step; consider batch undo / revert all ([HIG Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)).
- Dedicated undo/redo buttons only when necessary, using standard symbols, in a toolbar ([HIG Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)); symbols `arrow.uturn.backward` / `arrow.uturn.forward` ([HIG Icons](https://developer.apple.com/design/human-interface-guidelines/icons)).
- iOS: don't redefine three-finger swipe or shake; undo alert titles are "Undo " + one or two words ("Undo Name", "Redo Address Change") ([HIG Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)).
- macOS: Undo/Redo at top of Edit menu, Cmd-Z and Shift-Cmd-Z ([HIG Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)).
- No alerts for common undoable destructive actions (deleting an email or file); alert for uncommon irreversible ones ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).
- Destructive red: in alerts only for destruction the person didn't deliberately choose ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)); in action sheets destructive buttons go at the top ([HIG Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)); in context menus at the end ([HIG Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus)); never give a destructive button the primary role ([HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)).
- macOS: caution symbol only when extra attention is truly needed, not for routine overwrite/remove like save or empty trash ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).

### Inferences

- Web: global undo stack bound to `Cmd/Ctrl+Z` and `Shift+Cmd/Ctrl+Z` (not overriding native undo inside text fields); the toast "Undo" button names the action ("Deleted 'Q3 report'. Undo"); undo scrolls to and briefly highlights the restored item; soft-delete server-side to make undo real.

### Gaps

- Apple has no toast component in iOS HIG; the web "toast with Undo" is not an Apple pattern (Apple uses shake/menu/shortcut undo and Mail's inline banners). No Apple source found endorsing toasts.

## Divergences from Apple (nam-design-principle: patterns.md and components.md)

### Takeaway

The skill's dialog and destructive-action rules are web-generic and partly contradict Apple (button order, destructive styling, outside-click dismissal), and it is missing whole Apple patterns: push navigation, sheet anatomy (detents, grabber, Cancel/Done placement, unsaved-change guard), confirmation dialogs, full-screen covers, tab bar rules, search placement, onboarding/permissions, settings, and undo specifics.

### Cited Findings

Contradictions

1. patterns.md Actions: "In dialogs and forms, the primary action goes last." Apple: in an alert row the default goes trailing (matches "last") but in a stack it goes at the top, with Cancel at the bottom ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)); action sheets put destructive choices at the top and Cancel at the bottom ([HIG Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)); iOS sheets put Cancel top-leading and Done top-trailing in the toolbar, not in a bottom button row ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)). "Last" is ambiguous for stacks and wrong for iOS sheet headers.
2. patterns.md Destructive actions: "Destructive color goes only on the button that destroys. It is never the default focus." Apple applies destructive styling only when the person did not deliberately choose the destructive action; for a deliberately chosen one (Empty Trash) the confirm button is not red and may be the Return default ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)). The Buttons page separately says never give a destructive button the primary role ([HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)), which agrees with the skill's "never default focus". So Apple is internally split; the skill's "always red" rule contradicts Alerts guidance.
3. components.md Sheets and popovers A11y: "Escape and outside click dismiss." For sheets Apple's dismissals are swipe down and a toolbar button, and any dismissal that would lose user content must confirm first, via an action sheet with a save option ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets); [HIG Modality](https://developer.apple.com/design/human-interface-guidelines/modality)). Outside-tap dismissal is the popover behavior, and even then work must be saved, not discarded ([HIG Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)).
4. components.md Buttons: Cancel as "ghost or outline". In Liquid Glass sheet headers Cancel is an xmark glass button and Done a tinted checkmark glass button ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/); [HIG Icons](https://developer.apple.com/design/human-interface-guidelines/icons)); in alerts all buttons are plain text in the alert body. The skill does not distinguish these contexts.
5. components.md Navigation bars and sidebars: "Sidebar on wide screens." Apple on iPad says prefer a tab bar first (at the top) and offer sidebar conversion for complex apps ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars); [HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars); [WWDC25 208](https://developer.apple.com/videos/play/wwdc2025/208/)). macOS apps do use sidebars by default.
6. components.md Navigation: "Avoid more than about 7 top-level items." Apple gives no number for iPhone, says fewer is easier, avoid the More overflow, and keep customizable defaults to five or fewer ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)). Seven tabs would overflow an iPhone tab bar.
7. patterns.md Interruptions table maps "Required decision" to "Modal dialog" only. Apple splits this: alert for unexpected problems or uncommon irreversible actions; action sheet / confirmation dialog for choices about an action the person just initiated ([HIG Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)). The skill's Destructive example ("Delete 'Q3 report'?" dialog) would be an anchored confirmation dialog in iOS 26, springing from the Delete button, with no Cancel when anchored ([WWDC25 284](https://developer.apple.com/videos/play/wwdc2025/284/)).
8. components.md Menus: "destructive item last and separated" matches context menus ([HIG Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus)) but is the opposite of action sheets, where destructive goes first ([HIG Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)). The skill should say which applies where.

Under-specified or missing 9. No push (hierarchical) navigation guidance: top bar with title under 15 characters, large title collapsing to inline on scroll, standard back chevron (no "Back" text), swipe back, chevron rows must push, tab bar stays visible during pushes, one prominent trailing primary action, max three toolbar groups, More (ellipsis) menu ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars); [WWDC22 10001](https://developer.apple.com/videos/play/wwdc2022/10001/); [WWDC25 284](https://developer.apple.com/videos/play/wwdc2025/284/)). 10. Tab bar rules missing: navigation not actions; never hide (except under modals) or disable tabs; one-word labels; filled symbols; red badge only for critical info; per-tab state preservation; no catch-all Home tab; trailing search tab; persistent accessory not screen actions; minimize on scroll ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars); [WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/); [WWDC22 10001](https://developer.apple.com/videos/play/wwdc2022/10001/)). 11. Sheets missing: detents (medium about half, large full, custom), grabber that also cycles detents and works with screen readers, swipe-to-dismiss, nonmodal sheets, Cancel leading / Done trailing, Done disabled until valid, Back replaces Cancel on later steps, never all three, Done always paired, one sheet at a time, iPad centered form sheet, iOS 26 inset partial-height sheets that become edge-anchored at full height ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets); [WWDC25 323](https://developer.apple.com/videos/play/wwdc2025/323/)). 12. Full-screen modal missing entirely (media, camera, complex multistep editing) ([HIG Modality](https://developer.apple.com/design/human-interface-guidelines/modality)). 13. Popovers: skill says "popovers anchored to a control on desktop" but lacks: compact width must use a sheet instead, arrow points at source, don't cover the source, one at a time, nothing over a popover except an alert, single tap swaps popovers, no warnings in popovers ([HIG Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)). 14. Dialogs/alerts missing: max three buttons; title describes the situation in at most two lines; message only if it adds value; always label cancel "Cancel"; OK only for informational alerts; no default button when people must read; never two alerts; alert may appear over another modal; avoid scrolling alerts ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts); [HIG Modality](https://developer.apple.com/design/human-interface-guidelines/modality)). 15. "Don't stack dialogs" is close to Apple but under-specified: Apple allows alert-over-modal and occasional modal-over-modal for subflows, but one sheet and one popover at a time ([HIG Modality](https://developer.apple.com/design/human-interface-guidelines/modality); [WWDC22 10001](https://developer.apple.com/videos/play/wwdc2022/10001/)). 16. Destructive actions: "Prefer undo over confirmation" matches Apple, but missing Apple's rule of when to confirm (uncommon and irreversible only), action sheet with Save option for discarding edits, named undo ("Undo Typing"), multi-level undo, showing the undone result, standard shortcuts ([HIG Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts); [HIG Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)). 17. Split views missing: three-column layout for hierarchies deeper than two levels, sidebar max two levels, persistent selection highlight in each pane, sidebar visible by default but hideable, collapse to push stack at compact width ([HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars); [HIG Split views](https://developer.apple.com/design/human-interface-guidelines/split-views)). 18. Search missing: placement rules (bottom on phone, trailing top bar on wide, sidebar-top for filtering navigation), search-as-you-type, recents and suggestions with clearable history, scope bar defaulting broad, tokens ([HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields); [HIG Searching](https://developer.apple.com/design/human-interface-guidelines/searching)). 19. Onboarding, launch, permissions missing (skill only says don't open a dialog on page load, which matches Apple's "avoid showing an alert when your app starts"): launch into the real first screen, restore state, optional skippable onboarding, contextual tips, permission at first use with one "Continue" button explainer ([HIG Launching](https://developer.apple.com/design/human-interface-guidelines/launching); [HIG Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding); [HIG Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)). 20. Settings pattern missing beyond Grouped lists styling: few settings, task options in context, no duplicated system settings, Cmd-Comma ([HIG Settings](https://developer.apple.com/design/human-interface-guidelines/settings)). 21. Toolbar text vs symbol rule missing: prefer borderless symbols, text for actions without clear symbols (Edit, Select), never place a text button and symbol button in the same group ([HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars); [WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)). 22. Glass bars: skill mentions "glass bar for mobile tabs" but not that bars float, have no custom backgrounds, and use a soft scroll edge blur instead of a divider, one per view ([WWDC25 356](https://developer.apple.com/videos/play/wwdc2025/356/)).

### Inferences

- Suggested replacement for rule 1: "Alert row: Cancel leading, action trailing. Alert stack (3 buttons): preferred top, Cancel bottom. Confirmation dialog: destructive top, Cancel bottom (omit Cancel when anchored to its trigger). Phone sheet header: Cancel/xmark leading, Done/checkmark trailing, prominent. Desktop dialog footer: primary rightmost."
- Where the skill's web rules are arguably better than Apple for the web (URL-backed state, Escape always closes), keep them and add Apple's unsaved-changes guard rather than dropping Escape.

### Gaps

- iOS 27 / WWDC26 changes to these components (beyond the June/September 2026 HIG text captured here) were not verified from Apple sessions; reported changes (search back in the tab bar, prominent tab role) come from secondhand sources.
- Whether the iOS 26+ back button shows the previous title remains open.
