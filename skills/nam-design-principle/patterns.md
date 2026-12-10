# Patterns

Recurring tasks and flows. Each builds on [foundations.md](foundations.md).

## Feedback and system status

- Every action responds within 100ms.
- Show progress for anything over 1 second; say what is happening for anything over 4 seconds.
- Confirm success in place, where it happened: the button turns into "Saved", the row updates, a badge changes. Give explicit confirmation only for significant tasks.
- A toast is a last resort, for an Undo or a result that happened out of view. Apple has no toast; treat it as a web convention.
- Errors stay until the person resolves or dismisses them.

✅ Do: turn the button itself into a sending state, then a success state.
❌ Don't: show a spinner with no context, a toast for something the person can already see, or a success modal that must be dismissed.

## Loading

- Use skeletons that match the final layout for content, and inline spinners for actions.
- Reserve space so nothing shifts when content arrives.
- Delay loading indicators about 300ms so fast responses don't flicker.
- Use optimistic updates for low-risk actions; roll back with a clear message on failure.
- Prefer a determinate progress bar whenever the duration is knowable, and report pace honestly. Never switch a spinner into a bar mid-task.
- Say what's happening ("Importing 240 rows"), not "Loading". Offer Cancel on long tasks, and Pause too if canceling would lose work.

❌ Don't: block the whole page for a partial update.

## Refresh and live updates

- Lists that change get pull to refresh on touch, and still refresh on their own. An optional "Updated 2 min ago" line may sit under the title; never instructions like "Pull to refresh".
- New data arriving while the view is open slots in place or bumps a badge; it doesn't trigger a notification or a toast.
- Badges mark only items that need attention, never totals or decoration.

## Forms and input

- Every field has a visible label: above it, or in the leading column of a grouped form row (label leading, value trailing, as in Settings). In that row pattern the placeholder may name the field; elsewhere placeholders only show format examples.
- Mark the minority case, required or optional, not both.
- Use the correct `type`, `inputmode`, and `autocomplete`.
- Validate on blur or submit, not on every keystroke during first entry.
- Put errors next to the field, say what's wrong and how to fix it, and move focus to the first error on submit.
- Keep entered data after an error.

✅ Do: "Enter an email like name@example.com."
❌ Don't: "Invalid input", silent disabled submit buttons, or clearing the form after a failed submit.

## Actions

- One or two prominent actions per view, one per toolbar; others use quieter styles. Style, not size, marks the preferred action.
- Label actions with a specific verb that says what happens, in title case.
- Links navigate, buttons act.
- Button placement follows Apple, by context:

| Context | Placement |
|---|---|
| Alert, buttons in a row | Cancel leading, the action trailing |
| Alert, buttons stacked | Preferred action on top, Cancel at the bottom |
| Confirmation dialog (action sheet) | Destructive choice on top, Cancel at the bottom; no Cancel when anchored to its trigger |
| Sheet on a phone | Cancel leading and Done trailing in the top bar; Done is the prominent one |
| Dialog footer on a wide screen | Primary action rightmost, Cancel to its left |

❌ Don't: "Submit", "Yes" and "No", or "Click here" when a specific verb fits. "OK" is fine only in a purely informational alert; the cancel button always says "Cancel".

## Destructive actions

- Prefer undo over confirmation. Common deletes that can be undone get no confirmation, just Undo.
- Confirm only uncommon, irreversible destruction. When the person just started the action, use a confirmation dialog anchored to the button they pressed, naming the object and the consequence, with the destructive verb on the button.
- The destructive item is red in confirmation dialogs, menus, and swipe actions. In an alert confirming an action the person deliberately chose, the confirm button is not red. A destructive button is never the default focus.

✅ Do: a confirmation dialog anchored to the Delete button: "Delete "Q3 Report"? This removes it for everyone." with a red Delete and Cancel.
❌ Don't: "Are you sure?" with Yes and No, or a confirmation for a delete that Undo could reverse.

## Interruptions

Interrupt only when the person must decide before continuing. Choose the lightest option that works:

| Need | Use |
|---|---|
| Passive status ("Saved") | Status shown in place, near the content |
| Issue tied to one place | Inline message |
| A few options tied to one control, wide screens | Popover (becomes a sheet at phone width) |
| A scoped task without leaving context | Sheet |
| An immersive task: media, an editor | Full-screen modal |
| Choice about an action the person just started | Confirmation dialog anchored to its trigger |
| Unexpected problem, or an uncommon irreversible action | Alert |

**Unsaved changes.** Any way of dismissing a sheet or modal (Cancel, swipe down, Escape, a backdrop click) that would lose what the person entered first shows a confirmation dialog: Save, Discard Changes, and Cancel. Popovers save on dismiss instead of asking.

❌ Don't: open more than one sheet or popover at a time, put anything but an alert on top of a modal, show two alerts, or open one on page load.

## Navigation and wayfinding

- People always know where they are, where they can go, and how to get back.
- Mark the current location with more than color: weight, an indicator, and `aria-current`.
- Keep navigation in the same place across views; don't hide primary navigation behind a menu on desktop.
- The back button works. Meaningful state like filters, tabs, and search lives in the URL.

Apple's structure, chosen by the shape of the content:

| Content | Structure |
|---|---|
| A few flat, top-level sections | Tab bar |
| A hierarchy (list, then detail) | Push: each level is its own URL with a back button; rows with a chevron always push |
| A hierarchy on a wide screen | Split view (sidebar, list, detail) that collapses to push at phone width |
| A self-contained task | Modal sheet, per [Interruptions](#interruptions) |

- Each tab keeps its own state (scroll, selection, pushed level) when people switch away and back.
- No catch-all Home tab that repeats what the other tabs hold.
- Layout adapts what's visible across widths, never what the app can do: every action exists at every width.

## Search

- Phone: the search field sits in a bottom bar, just above the keyboard when typing. Wide screens: trailing in the top bar, or at the top of a sidebar to filter it.
- Results update as people type. Before typing, show recent searches with a Clear button, plus suggestions when useful.
- Search the broadest useful scope by default; a scope bar narrows it, and removable token chips hold filters.
- Announce the result count to screen readers, and keep the query in the URL.

## Undo

- Undo goes many levels deep and is named after what it reverses: "Undo Delete", "Undo Move".
- Undoing scrolls to the restored item and briefly highlights it.
- Cmd/Ctrl+Z undoes and Shift+Cmd/Ctrl+Z redoes, without overriding the text field's own undo while one is focused.

## Launch and onboarding

- Open straight onto the real first screen; no splash screen. Restore where people left off, scroll position included.
- Onboarding is short, skippable, and never shown twice. Teach features in context, with a tip at the moment they're useful.
- **Permissions:** ask at first use, in response to a tap, never at launch. The purpose text is one specific full sentence ("Location shows stores near you"). A pre-permission explainer has a single Continue button, no Cancel, and is never titled "Allow".
- **What's New:** at most one sheet per release, shown once: a symbol, a bold title, one line per feature, and a single Continue button.

## Settings

- Few settings, good defaults. Options that affect one view live in that view, not in Settings.
- Don't repeat settings the system or browser already provides (appearance, text size, notifications).
- Changes apply immediately; no Save button (observed in Apple's apps).
- Desktop apps open Settings with Cmd/Ctrl+Comma.

## Sharing

- A Share button opens the system share sheet through `navigator.share()`, with a Copy Link fallback where it isn't supported. Don't build a custom grid of social icons.

## Empty, error, and edge states

- Design empty, loading, partial, error, and overflow versions of every view.
- Empty, no-results, and network-error states use the same component, as Apple's do: a symbol, a title, one sentence, and an action (Create, Clear Search, Retry).
- Empty states say what will appear and offer the action that fills them.
- Error states say what went wrong in plain words and offer a way forward.
- Test with very long names, zero items, one item, and thousands.

✅ Do: "No projects yet." with a Create Project button.
❌ Don't: a blank area, or a raw error code with no next step.
