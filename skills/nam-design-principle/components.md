# Components

Each component lists when to use it, when not to, its required states, and accessibility. Build from [foundations.md](foundations.md) tokens and follow [patterns.md](patterns.md).

## Buttons

- **Use:** prominent (filled) for the most important action, secondary for supporting actions, plain text for low emphasis. Cancel depends on context: an xmark or "Cancel" in a sheet's top bar, a plain text button in an alert, a secondary button in a desktop dialog footer.
- **Look:** Apple-style. Prominent is an `accent` fill with `on-accent` text; secondary is a `fill` background with `accent` text; plain is `accent` text only. Subhead at the emphasized weight (600), title case, starting with a verb. Capsule shape at regular size and up; a rounded rectangle only for small, dense desktop controls. No borders or shadows.
- **Avoid:** more than one or two prominent buttons per view; marking the preferred action with size instead of style; buttons that navigate (use a link styled as a button); arrows on every button. A trailing arrow goes only on the one action that moves forward or leaves the page.
- **States:** default, hover, pressed, focus, disabled, loading. Loading changes the label to say what's happening ("Checkout" becomes "Checking Out…") beside a spinner.
- **A11y:** 44px target; icon-only buttons need `aria-label` and a tooltip; a min-width keeps the layout from jumping when the label changes.

## Text fields

- **Use:** short free-form input with a visible label above.
- **Avoid:** placeholder-only labels; text fields for fixed choices (use select, radio, or segmented control).
- **Look:** a trailing clear button once there's text; width sized to the expected input (a ZIP code field is short); passwords in a secure field with a show toggle.
- **States:** default, focus, filled, disabled, read-only, error with message, success where useful. Validate usernames and passwords when people leave the field, not on submit.
- **A11y:** `<label for>`; errors linked with `aria-describedby`; `aria-invalid` on error; correct `autocomplete`.

## Search fields

- **Use:** finding content in the current scope; placement per [patterns](patterns.md#search).
- **Look:** a leading magnifying glass, a placeholder naming the scope ("Search Reports"), a trailing clear button, `fill` background in a capsule. Optional scope bar below, and removable token chips for filters.
- **States:** empty with recents, typing with live results, no results (the empty state with Clear Search).
- **A11y:** `type="search"` inside `role="search"`; the result count announced through an `aria-live` region; Escape clears, then blurs.

## Alerts

- **Use:** an unexpected problem, or confirming an uncommon action that can't be undone.
- **Avoid:** anything passive or routine, anything that needs scrolling, opening on page load.
- **Look:** a title of at most two lines, a message only if it adds something, up to three buttons in title case. Two buttons sit in a row (Cancel leading); three stack. The cancel button says "Cancel".
- **States:** open, loading on confirm, closing. No default button when people must read before choosing.
- **A11y:** `role="alertdialog"` (or native `<dialog>` with `showModal()`), labeled by its title and described by its message; focus trapped; Escape cancels; focus returns to the trigger.

## Confirmation dialogs

- **Use:** a choice about an action the person just started, such as which way to delete or discard.
- **Look:** anchored to the button that opened it and springing from it; the destructive choice on top in red; at most four choices; Cancel at the bottom, omitted when the dialog is anchored (tapping outside cancels). At phone width it rises from the bottom as an action sheet.
- **A11y:** labeled by its question; arrow keys move between choices; Escape cancels; focus returns to the trigger.

## Sheets

- **Use:** a scoped task without leaving context, from the bottom on phones and as a centered form sheet on wide screens.
- **Avoid:** critical decisions (alert), content people need to compare with the page behind.
- **Look:** medium and large detents with a grabber; inset with Regular glass at partial height, opaque and edge to edge at full height. Top bar: Cancel leading, Done trailing (prominent, disabled until the input is valid). On later steps Back replaces Cancel; never all three.
- **States:** closed, medium, large, dragging, loading, unsaved-changes guard ([patterns](patterns.md#interruptions)).
- **A11y:** focus moves in on open and back to the trigger on close; Escape dismisses through the unsaved-changes guard; the grabber is a button that cycles detents by click and keyboard.

## Popovers

- **Use:** a few options or details tied to one control, on wide screens. At phone width the same content opens as a sheet.
- **Avoid:** warnings, covering the control that opened it, opening a second popover on top. One tap on another control swaps popovers; only an alert may sit above one.
- **Look:** an arrow pointing to the source control.
- **A11y:** trigger has `aria-expanded`; focus moves in on open and back on close; Escape and outside click dismiss, saving what was entered.

## Toasts

Apple has no toast; this is a web convention and a last resort. Prefer in-place feedback ([patterns](patterns.md#feedback-and-system-status)).

- **Use:** an Undo for an action whose result is out of view.
- **Avoid:** confirming anything the person can already see, errors that need action, anything longer than one line plus one action.
- **States:** entering, visible, with optional Undo, dismissing.
- **A11y:** `role="status"` (or `alert` for urgent); dismiss button; stays at least 5 seconds and pauses on hover and focus.

## Tooltips

- **Use:** extra context for something already on screen: a definition, the exact value, or who changed it and why. Apple's tooltip is a brief phrase naming a control; anything with structure is an info popover, which is what the structure below describes (the `help-tooltip` pattern).
- **Structure:** always the same three parts, top to bottom.
  1. **Header:** the title in bold on the left; the scope (period, unit) in secondary text on the right. Nothing else.
  2. **Body:** label and value rows in a table, labels left in secondary text, values right-aligned and tabular. A result row gets a rule above it and weight 600. Put a shared qualifier (period, unit) in the header once, not in every label.
  3. **Footer:** notes and attribution, below a hairline divider. Quote a note, then "who, when" in secondary text.
- **Avoid:** text that restates the title or the trigger (a hand-edit pencil doesn't need "not calculated"); mixing prose and figures on one line; more than one total; actions or links (use a popover); content needed to complete a task.
- **Touch:** there is no hover, so a tap on the trigger toggles the tooltip and a tap outside closes it. Charts open the tooltip for the mark under the finger while scrubbing. Every tooltip must be reachable this way at phone width (the `help-tooltip` registry item does it).
- **States:** hidden, shown on hover, focus, and tap, positioned to stay inside the viewport.
- **A11y:** the trigger is focusable and shows the same tooltip on focus; Escape hides it; the trigger has an accessible name.

## Menus

- **Use:** a list of actions or options tied to one control.
- **Avoid:** primary actions people need constantly; navigation between pages (use nav).
- **States:** closed, open, item hover and focus, disabled item (dimmed in menus; context menus hide unavailable items instead), destructive item in red, last and separated. Confirmation dialogs (action sheets) put the destructive choice first.
- **Pop-up vs pull-down:** a pop-up button shows the current exclusive choice as its label (a select). A pull-down button holds at least three commands and never the view's primary action.
- **A11y:** arrow keys move between items, Enter selects, Escape closes, focus returns to the trigger.

## Context menus

- **Use:** shortcuts to actions on one item, opened by right-click or long press.
- **Avoid:** being the only way to reach an action: every item also exists in the main UI, and a visible More (ellipsis) button opens the same menu.
- **Look:** about three groups, one submenu level at most, unavailable items hidden, leading icons on all items in a group or none, the destructive item last in red. On touch, a preview of the item appears above the menu.
- **A11y:** the More button is the keyboard and screen-reader path; arrow keys navigate; Escape closes.

## Swipe actions

- **Use:** frequent actions on list rows, such as archive, delete, flag.
- **Look:** actions on the leading and trailing edges; a full swipe fires the first action; destructive actions in red. The first items of the row's context menu match the swipe actions.
- **A11y:** every swipe action is also in the row's context menu and More button, so keyboard and screen-reader users reach it.

## Switches

- **Use:** on or off for a setting, inside a list row, taking effect immediately.
- **Avoid:** switches outside lists (use a toggle button with `aria-pressed` and a filled background when on); switches that need a Save button.
- **Look:** `switch-on` green track when on, `fill-medium` when off; the whole row is the label and the hit target.
- **A11y:** `<input type="checkbox" switch>` or `role="switch"`; the row's text is the accessible name; the knob's position, not only the color, shows the state.

## Checkboxes and radio buttons

- **Use:** dense desktop forms. Radios for 2 to 5 exclusive options; more than that, a pop-up button. Checkboxes for independent options, with a mixed state on a parent that controls a group.
- **Avoid:** checkboxes for settings that apply immediately (use a switch in a row).
- **A11y:** native inputs grouped in a `<fieldset>` with a `<legend>`; `aria-checked="mixed"` (or `indeterminate`) on the parent.

## Segmented controls

- **Use:** switching between 2 to about 5 closely related views or modes.
- **Look:** a capsule with equal-width segments; labels are title-case nouns, all text or all icons, never mixed; the selected segment raised on `surface`.
- **Avoid:** mixing actions with selection; more segments than fit at phone width.
- **A11y:** `role="radiogroup"` when it selects a value, `role="tablist"` when it switches subviews; arrow keys move the selection.

## Steppers, sliders, and pickers

- **Stepper:** minus and plus buttons beside a visible value, for small adjustments; disable each end at its limit.
- **Slider:** a capsule track in `fill-strong` with the filled part in `accent`; the minimum on the leading side; optional icons at each end for the range's meaning.
- **Compact date picker:** shows the chosen date in `accent` text and opens a calendar popover (a sheet at phone width).
- **A11y:** native `<input type="range">` or `role="slider"` with `aria-valuetext`; the stepper value is announced on change.

## Progress indicators and page controls

- **Progress:** a determinate bar (`<progress>` with a label) when the amount is known, a spinner (`role="status"` with a label) when it isn't; per [patterns](patterns.md#loading).
- **Page control:** dots for at most about 10 pages, uncolored (`label` at full and reduced opacity), centered under paged content; each dot is a button with "Page 3 of 7".

## Badges

- **Use:** a count of items that need attention, such as unread messages.
- **Look:** a red (`destructive`) oval with a white number, on the corner of a tab or icon.
- **Avoid:** fake or decorative badges, totals that need no action, or a badge on every item.
- **A11y:** the count is part of the control's accessible name ("Inbox, 3 unread").

## Top bars

- **Use:** the title and actions of the current view.
- **Look:** a large title that collapses into the sticky bar on scroll and returns at the top; titles under 15 characters. Back is a chevron with no "Back" text (its accessible name is the parent's title). At most three groups of items, text buttons and symbol buttons in separate groups, one prominent trailing action, and a More (ellipsis) menu for the rest. The bar is transparent, with a scroll edge effect once content passes under it.
- **A11y:** a `<header>` with the title as the page's `<h1>`; every symbol button named.

## Navigation bars and sidebars

- **Use:** persistent movement between top-level sections. Phone: a floating tab bar at the bottom. Tablet widths: a tab bar at the top, with a sidebar toggle for complex apps. Desktop: a sidebar, visible by default, hideable, at most two levels.
- **Avoid:** more than five tabs on a phone, or a More overflow tab; actions in a tab bar (tabs only navigate); hiding or disabling tabs; hiding primary navigation on desktop.
- **Look:** the current tab tinted with `accent` on a glass bar, or a `fill` highlight in a sidebar; every other item in monochrome `label`, adapting to what's behind the glass. Tab icons are filled, with one-word labels. An optional search tab sits trailing. An accessory above the bar holds a persistent feature (a now-playing control), never a screen's actions; the bar minimizes on scroll only when there's an accessory.
- **States:** default, hover, current, focus, collapsed (mobile).
- **A11y:** `<nav>` with a label; current item has `aria-current="page"` plus a visual indicator beyond color.

## Grouped lists

- **Use:** settings, details, and any set of rows people scan, styled like iOS Settings: rows on a `surface` block, inset from the edge, on the `canvas` background. The block's corners are concentric with the controls inside it.
- **Look:** rows about 52px tall (iOS 26); rows separated by a 1px `separator` inset to align with the text (not the icon); group title above in Headline size (about 17px semibold), `secondary-label`, title case; footnote text below the group; a trailing value in `secondary-label` and a chevron only on rows that navigate.
- **Rows:** an optional subtitle; a trailing value; a checkmark on the selected option in a choice list; a persistent highlight on the current row in a navigation list; an info button only for details about the row. An Edit/Done mode adds delete and reorder controls.
- **Plain or inset grouped:** inset grouped for settings and forms, plain (edge to edge on `plain`) for long content lists like mail or files.
- **Avoid:** cards for each row, or separators running the full width.
- **A11y:** a real list (`<ul>`) per group, labeled by its title; the whole row is the hit target.

## Cards

- **Use:** grouping a self-contained item with a title and at most one or two actions.
- **Avoid:** cards inside cards; dense data that belongs in a table; wrapping every section in a card; the default row of three icon cards.
- **Don't:** add a colored accent stripe (thick `border-left` or `border-top` in a brand or segment color) to cards, banners, callouts, or stat tiles. It's decoration that reads as AI-generated boilerplate. Separate cards with surface color, a 1px `separator` border, or spacing. If a card needs identity (segment, status), put the color in content that carries meaning: an icon, a badge, the key number, or a chart mark.
- **Do (identity cards):** when a card belongs to a segment or persona, tint the whole card instead: a soft wash of the identity color and a hairline border in the same hue, e.g. `background: color-mix(in srgb, var(--pc) 7%, var(--surface)); border: 1px solid color-mix(in srgb, var(--pc) 28%, var(--separator));`. Keep body text and key numbers in `label` color so contrast holds for every hue.
- **States:** default, hover (if interactive), focus, selected, loading skeleton.
- **A11y:** title is a real heading; if the whole card is clickable, make it one link and don't nest other controls.

## Empty states

- **Use:** first use, cleared content, zero search or filter results, and network errors. Always a symbol, a title, one sentence, and an action.
- **Avoid:** content that's still loading (skeleton).
- **States:** first use, cleared, no results with Clear Search, network error with Retry.
- **A11y:** title is a heading at the right level; decorative illustration is hidden; the action is a real button with a specific verb.
