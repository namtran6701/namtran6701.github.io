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
- **States:** default, focus, filled, disabled, read-only, error with message, success where useful.
- **A11y:** `<label for>`; errors linked with `aria-describedby`; `aria-invalid` on error; correct `autocomplete`.

## Dialogs

- **Use:** a required decision or a short, focused task that blocks the flow.
- **Avoid:** passive messages (show status in place), long forms (page or sheet), opening on page load.
- **States:** open, closing, loading on confirm, error inside the dialog.
- **A11y:** native `<dialog>` with `showModal()` or equivalent focus trap; labeled by its title; Escape closes; focus returns to the trigger.

## Sheets and popovers

- **Use:** a subtask or extra options without leaving context. Sheets from the bottom on mobile, popovers anchored to a control on desktop.
- **Avoid:** critical decisions (dialog), content people need to compare with the page behind.
- **States:** closed, open, dragging (sheets), loading.
- **Dismissal:** sheets close with their Cancel button, a swipe down, or Escape, and any of those that would lose entered work first shows a confirmation dialog with a Save option. Outside click dismisses only popovers (which keep entered work) and nonmodal sheets.
- **A11y:** trigger has `aria-expanded`; focus moves in on open and back on close; Escape dismisses.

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
- **A11y:** arrow keys move between items, Enter selects, Escape closes, focus returns to the trigger.

## Navigation bars and sidebars

- **Use:** persistent movement between top-level sections. Phone: a floating tab bar at the bottom. Tablet widths: a tab bar at the top, with a sidebar toggle for complex apps. Desktop: a sidebar, visible by default, hideable, at most two levels.
- **Avoid:** more than five tabs on a phone, or a More overflow tab; actions in a tab bar (tabs only navigate); hiding or disabling tabs; hiding primary navigation on desktop.
- **Look:** the current tab tinted with `accent` on a glass bar, or a `fill` highlight in a sidebar; every other item in monochrome `label`, adapting to what's behind the glass. Tab icons are filled.
- **States:** default, hover, current, focus, collapsed (mobile).
- **A11y:** `<nav>` with a label; current item has `aria-current="page"` plus a visual indicator beyond color.

## Grouped lists

- **Use:** settings, details, and any set of rows people scan, styled like iOS Settings: rows on a `surface` block, inset from the edge, on the `canvas` background. The block's corners are concentric with the controls inside it.
- **Look:** rows about 52px tall (iOS 26); rows separated by a 1px `separator` inset to align with the text (not the icon); group title above in Headline size (about 17px semibold), `secondary-label`, title case; footnote text below the group; a trailing value in `secondary-label` and a chevron only on rows that navigate.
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
