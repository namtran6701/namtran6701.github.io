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

❌ Don't: block the whole page for a partial update.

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
| Focused subtask without leaving context | Sheet or popover |
| Choice about an action the person just started | Confirmation dialog anchored to its trigger |
| Unexpected problem, or an uncommon irreversible action | Alert |

❌ Don't: open more than one sheet or popover at a time, put anything but an alert on top of a modal, show two alerts, or open one on page load.

## Navigation and wayfinding

- People always know where they are, where they can go, and how to get back.
- Mark the current location with more than color: weight, an indicator, and `aria-current`.
- Keep navigation in the same place across views; don't hide primary navigation behind a menu on desktop.
- The back button works. Meaningful state like filters, tabs, and search lives in the URL.

## Empty, error, and edge states

- Design empty, loading, partial, error, and overflow versions of every view.
- Empty, no-results, and network-error states use the same component, as Apple's do: a symbol, a title, one sentence, and an action (Create, Clear Search, Retry).
- Empty states say what will appear and offer the action that fills them.
- Error states say what went wrong in plain words and offer a way forward.
- Test with very long names, zero items, one item, and thousands.

✅ Do: "No projects yet." with a Create Project button.
❌ Don't: a blank area, or a raw error code with no next step.
