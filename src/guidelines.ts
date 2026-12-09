export interface Guideline {
  use: string[];
  avoid?: string[];
  states: string[];
  a11y: string[];
}

export const guidelines: Record<string, Guideline> = {
  "agent-status": {
    use: [
      "Give an AI assistant a labeled status while it searches, processes, or drafts.",
    ],
    avoid: [
      "Use a progress bar for a job with a measured completion percentage.",
    ],
    states: ["Searching", "Working", "Drafting", "Complete", "Reduced motion"],
    a11y: [
      "The visible status is announced politely and follows the real task. The orb is decorative and renders a still frame with reduced motion.",
    ],
  },
  skeleton: {
    use: [
      "Reserve the shape of a table, report, or card while its content loads.",
    ],
    avoid: [
      "Use a progress bar when a reliable amount of work completed is available.",
    ],
    states: ["Loading", "Reduced motion"],
    a11y: [
      "Placeholders are decorative. Announce loading from the surrounding content region and mark that region busy.",
    ],
  },
  progress: {
    use: [
      "Show work completed out of a known total, such as rows imported or files processed.",
    ],
    avoid: ["Use the indeterminate state while there is no measured value."],
    states: ["Measured", "Complete", "Indeterminate", "Reduced motion"],
    a11y: [
      "The progress bar is labeled and exposes its value. Provide a format with units when a percentage alone is ambiguous.",
    ],
  },
  "resizable-panels": {
    use: [
      "Let someone adjust the space between a record list and its details while keeping both in view.",
    ],
    avoid: [
      "Avoid split layouts when each panel needs the entire screen to be useful.",
    ],
    states: ["Even split", "Resized", "Focused handle", "Minimum panel size"],
    a11y: [
      "A labeled separator supports keyboard resizing. Named size presets offer a pointer and touch alternative to dragging.",
    ],
  },
  "toggle-group": {
    use: [
      "Keep a small set of independently selectable dashboard filters visible.",
    ],
    avoid: [
      "Use tabs for switching between full views and a multi-select when the list is too long to show all choices.",
    ],
    states: ["Unselected", "Selected", "Keyboard focus", "Disabled"],
    a11y: [
      "Each filter exposes its pressed state. Arrow keys move focus, and Enter or Space toggles the focused choice.",
    ],
  },
  "deployment-checklist": {
    use: [
      "Show the state of a multi-stage deployment, import, or report generation job.",
    ],
    avoid: ["Use a simple status for operations with one indivisible step."],
    states: ["Pending", "Running", "Passed", "Failed", "Skipped"],
    a11y: [
      "Every step has a written status. The summary announces progress, and running actions can remain disabled until the job finishes.",
    ],
  },
  "revision-history": {
    use: [
      "Inspect versions of edited records and compare the exact fields that changed.",
    ],
    avoid: [
      "Show routine activity without saved field values in an activity timeline.",
    ],
    states: [
      "Latest revision",
      "Earlier revision",
      "No recorded changes",
      "Empty",
    ],
    a11y: [
      "Use the native labeled selector to choose a revision. Before and After are visible labels and stay distinct without color.",
    ],
  },
  "validated-input": {
    use: [
      "Use this for contact details, titles, and other short fields with inline validation.",
    ],
    states: ["Labeled input", "Hint", "Error", "Valid"],
    a11y: [
      "Validate when the person leaves the field or submits. Keep errors near the input and describe how to fix them.",
    ],
  },
  "select-field": {
    use: [
      "Use for short, familiar sets such as report grouping or access level.",
    ],
    states: ["Default", "Focus", "Disabled"],
    a11y: [
      "Provide a placeholder or reasonable default. For long lists, use the searchable combobox.",
    ],
  },
  "searchable-combobox": {
    use: [
      "Use for assignees, accounts, and other long lists where the person knows part of a name.",
    ],
    states: ["Closed", "Search", "No matches", "Selected"],
    a11y: [
      "Search results support arrow keys and Enter. Put a visible label on the field and distinguish records with the same name.",
    ],
  },
  "multi-select": {
    use: [
      "Use for tags, team filters, and other choices where several values can apply.",
    ],
    states: ["Empty", "Filter", "Selected", "Remove"],
    a11y: [
      "Selected chips have named remove buttons. Use checkboxes for a short list that fits in view.",
    ],
  },
  "animated-radio-group": {
    use: [
      "Use for a small set such as review visibility or account permissions.",
    ],
    states: ["Selected", "Unselected", "Disabled", "Focus"],
    a11y: [
      "Native radios support arrow keys. Keep each option label distinct and describe its consequence.",
    ],
  },
  "date-range-field": {
    use: ["Use when filtering data by a known calendar period."],
    states: ["Empty", "Partial", "Valid range", "Reversed range"],
    a11y: [
      "The native date inputs have visible labels and announce reversed dates. Apply a range only after validating both dates.",
    ],
  },
  "file-upload": {
    use: ["Use for CSV imports, document intake, and attachments."],
    states: ["Choose files", "Drag over", "Accepted", "Rejected"],
    a11y: [
      "The file chooser works without dragging. Validate contents and authorization again on the server.",
    ],
  },
  "sortable-data-table": {
    use: [
      "Use for forecast entries, orders, invoices, and other records with consistent columns.",
    ],
    states: ["Unsorted", "Ascending", "Descending", "Selected", "Empty"],
    a11y: [
      "Use semantic columns and exact numeric comparators. Headers announce sort direction. Keep empty results explicit.",
    ],
  },
  "metric-card": {
    use: [
      "Use a card for one decision-making metric with enough context to interpret it.",
    ],
    states: ["Value", "Comparison", "Supporting trend"],
    a11y: [
      "Pair changes with text and identify the comparison period. A table fits dense comparisons better.",
    ],
  },
  "metric-sparkline": {
    use: [
      "Use as a compact companion to a named KPI, with points ordered by time.",
    ],
    states: ["Trend", "Flat", "Empty"],
    a11y: [
      "Provide unit-aware formatting. The series is also available as text for assistive technology.",
    ],
  },
  "report-bar-chart": {
    use: [
      "Use for nonnegative amounts such as spend, volume, and work assigned by team.",
    ],
    states: ["Values", "All zero", "Empty"],
    a11y: [
      "Labels and values remain visible alongside the bars. Use one scale across categories.",
    ],
  },
  "distribution-chart": {
    use: ["Use for shares such as tickets by status or spending by category."],
    states: ["Distribution", "Zero total", "Empty"],
    a11y: [
      "The legend lists names and exact values. Limit categories so adjacent slices remain distinguishable.",
    ],
  },
  "file-tree": {
    use: [
      "Use when parent-child structure matters to finding records or attachments.",
    ],
    states: ["Collapsed", "Expanded", "Selected", "Empty"],
    a11y: [
      "Native disclosures and buttons support keyboard and touch. Mark the selected file separately from expanded folders.",
    ],
  },
  "activity-timeline": {
    use: [
      "Use for a record’s history or a short audit trail with clear event titles.",
    ],
    states: ["Events", "Empty"],
    a11y: [
      "Provide machine-readable datetimes when available. Include actor and action in text when important.",
    ],
  },
  "reorder-list": {
    use: [
      "Use when order reflects an intentional priority, such as a review or publishing queue.",
    ],
    states: ["Idle", "Moving", "First and last", "Empty"],
    a11y: [
      "Move buttons offer a keyboard and touch alternative to dragging. Changes are announced with their new position.",
    ],
  },
  "action-menu": {
    use: [
      "Use for record actions such as copying, exporting, and opening details.",
    ],
    states: ["Closed", "Open", "Highlighted", "Disabled"],
    a11y: [
      "The menu uses arrow-key navigation and Escape. Keep destructive items last and confirm actions that cannot be undone.",
    ],
  },
  "filter-popover": {
    use: [
      "Use when a table has several filters that would otherwise crowd its toolbar.",
    ],
    states: ["Closed", "Open", "Active filters"],
    a11y: [
      "The trigger shows active filter count. Keep controls labeled and let Escape return focus to the trigger.",
    ],
  },
  "help-tooltip": {
    use: [
      "Use for short supplementary context, such as how a metric is calculated.",
    ],
    states: ["Idle", "Hover", "Focus", "Dismissed"],
    a11y: [
      "Critical instructions belong in the interface. Keep the tooltip brief and free of interactive controls.",
    ],
  },
  "command-palette": {
    use: [
      "Use when actions or destinations are spread across several parts of an app.",
    ],
    states: ["Closed", "Searching", "No matches", "Command chosen"],
    a11y: [
      "Keep a visible trigger alongside any global shortcut. Arrow keys, Enter, and Escape work inside the palette.",
    ],
  },
  "record-drawer": {
    use: [
      "Use to inspect a record or make a short contextual edit from a list.",
    ],
    states: ["Closed", "Open", "Reduced motion"],
    a11y: [
      "The dialog traps focus and Escape restores it to the trigger. Use a page for workflows that need more space.",
    ],
  },
  "confirmation-dialog": {
    use: ["Use for high-impact actions that need a clear, explicit decision."],
    states: ["Closed", "Open", "Cancelled", "Confirmed"],
    a11y: [
      "Name the outcome and the affected item. Cancel receives focus first.",
    ],
  },
  "workspace-sidebar": {
    use: ["Use for persistent navigation between major internal app sections."],
    states: ["Expanded", "Collapsed", "Current page"],
    a11y: [
      "The active page is marked with aria-current. Collapsed links keep accessible names and pointer labels.",
    ],
  },
  "bulk-action-bar": {
    use: ["Use for applying the same action across selected table rows."],
    states: ["Hidden", "Selection active", "Cleared"],
    a11y: [
      "Selection counts are announced, and a named button clears the selection. Keep only actions valid for every selected row.",
    ],
  },
  "app-theme-toggle": {
    use: [
      "Use when users benefit from choosing app appearance independently of the OS.",
    ],
    states: ["Light", "Dark", "Reduced motion"],
    a11y: [
      "The button names the mode it will switch to. Keep the saved preference in your app and respect reduced motion.",
    ],
  },
  "toast-stack": {
    use: ["Use to confirm a recent action or provide a short-lived Undo."],
    states: ["Stacked", "Paused", "Action", "Dismissed"],
    a11y: [
      "Toasts remain for at least five seconds and pause on hover or focus. Important errors need persistent feedback.",
    ],
  },
  "notification-inbox": {
    use: [
      "Use for work someone may need to revisit, such as approvals or review requests.",
    ],
    states: ["Unread", "Read", "All read", "Empty"],
    a11y: [
      "The trigger spells out the unread count, and read actions are labeled. Keep new and read items distinct in more than color.",
    ],
  },
  "workflow-stepper": {
    use: ["Use for imports, setup, or short forms with a meaningful order."],
    states: ["First step", "In progress", "Back", "Complete"],
    a11y: [
      "Announce step changes and preserve draft fields when going back. Block continuation only when a required step is incomplete.",
    ],
  },
  "animated-work-queue": {
    use: [
      "Use for an approval queue or a short list that drives a detail panel.",
    ],
    states: ["Idle", "Focused", "Selected", "Empty"],
    a11y: [
      "Arrow keys move focus. Enter or Space selects a record. The active item is exposed as a pressed button.",
    ],
  },
  "copy-field": {
    use: [
      "Use for values people routinely copy to another tool, such as record IDs.",
    ],
    states: ["Ready", "Copied", "Copy failed"],
    a11y: [
      "The original value is selectable. If clipboard access fails, the UI says how to copy it manually.",
    ],
  },
  "keyboard-shortcuts": {
    use: ["Use in Help, an onboarding panel, or beside a command palette."],
    states: ["Reference"],
    a11y: [
      "Use text labels and key names that match the actual OS and app bindings.",
    ],
  },
  "password-field": {
    use: [
      "Use in authentication forms where people may need to verify what they typed.",
    ],
    states: ["Hidden", "Visible", "Focus", "Disabled"],
    a11y: [
      "Keep the input labeled and specify the right autocomplete. Visibility is off when the field mounts.",
    ],
  },
  "animated-switch": {
    use: [
      "Toggle a preference that takes effect immediately, such as notifications.",
    ],
    avoid: ["Select several values in a form. Use checkboxes for that."],
    states: ["On", "Off", "Focus", "Disabled", "Reduced motion"],
    a11y: [
      "The native checkbox exposes switch state and works with Space. Keep the label the same in both states.",
    ],
  },
  "animated-checkbox": {
    use: [
      "Select independent options or use the mixed state for a parent checkbox whose children are partly selected.",
    ],
    avoid: ["Use radios when people must choose exactly one option."],
    states: ["Checked", "Unchecked", "Mixed", "Focus", "Disabled"],
    a11y: [
      "The visible label names the native checkbox. Space toggles it, and assistive technology can read the mixed state.",
    ],
  },
  "range-slider": {
    use: [
      "Adjust a numeric value in a known range, such as image quality or volume.",
    ],
    avoid: [
      "Provide a number field when the user must enter an exact value over a wide range.",
    ],
    states: ["Idle", "Adjusting", "Focus", "Disabled"],
    a11y: [
      "A native range input supports the keyboard and tapping the track. Supply aria-valuetext when the units need to be spoken.",
    ],
  },
  "adaptive-stepper": {
    use: [
      "Adjust a small bounded quantity in single steps, such as seats or ticket count.",
    ],
    avoid: ["Use a number field for large changes or direct numeric entry."],
    states: ["Between bounds", "Minimum", "Maximum", "Reduced motion"],
    a11y: [
      "Both buttons have named 44px targets. Unavailable steps are disabled, and the quantity is exposed as a native output.",
    ],
  },
  "color-selector": {
    use: ["Choose one color from a short list of named presets."],
    avoid: ["Use a full color picker when custom values or opacity matter."],
    states: ["Selected", "Unselected", "Focus", "Disabled", "Reduced motion"],
    a11y: [
      "Native radios provide arrow-key selection. Give each swatch a meaningful name and show the chosen name in the surrounding UI.",
    ],
  },
  "animated-tabs": {
    use: [
      "Switch between peer views in one workspace when panels are available immediately.",
    ],
    avoid: [
      "Use links for separate pages, or a disclosure when several sections should remain visible.",
    ],
    states: ["Selected", "Unselected", "Focus", "Disabled", "Reduced motion"],
    a11y: [
      "Arrow keys, Home, and End select among enabled tabs. Each tab is associated with its panel, and only the selected panel is shown.",
    ],
  },
  "animated-pagination": {
    use: ["Step through a paginated list that updates in place."],
    avoid: [
      "Use actual page links when results have separate URLs or should open in a new tab.",
    ],
    states: [
      "Current page",
      "First page",
      "Last page",
      "Compact",
      "Reduced motion",
    ],
    a11y: [
      "Previous and Next are named buttons. The full layout marks the current page, and the compact layout spells out the page position.",
    ],
  },
  "animated-breadcrumb": {
    use: [
      "Show where a page sits in a hierarchy and provide links back to its parents.",
    ],
    avoid: [
      "Use tabs for peer views and browser history for the route someone took to get here.",
    ],
    states: [
      "Current page",
      "Collapsed parents",
      "Expanded parents",
      "Reduced motion",
    ],
    a11y: [
      "The current page is identified in a named navigation region. Escape closes the parent list and returns focus to its trigger.",
    ],
  },
  "animated-badge": {
    use: ["Show one brief state such as Draft, In review, or Approved."],
    avoid: [
      "Put actions or long explanations in an inline alert or beside the badge.",
    ],
    states: ["Neutral", "Pending", "Success", "Warning", "Error", "Info"],
    a11y: [
      "Status is written out and never relies on color. Enable polite announcements only when changes should be spoken.",
    ],
  },
  "animated-alert": {
    use: [
      "Explain a success, warning, or error where it applies and keep the message visible while needed.",
    ],
    avoid: [
      "Reserve assertive announcements for urgent updates. Routine confirmations can be polite.",
    ],
    states: [
      "Info",
      "Success",
      "Warning",
      "Error",
      "Dismissible",
      "Reduced motion",
    ],
    a11y: [
      "Always include a descriptive title. If the alert can be dismissed, return focus to the relevant control when you remove it.",
    ],
  },
  "animated-avatar-group": {
    use: ["Summarize a project's contributors or people with access."],
    avoid: [
      "Use a full list when names, roles, or individual actions need to be visible together.",
    ],
    states: ["Collapsed", "Expanded", "Initials fallback", "Reduced motion"],
    a11y: [
      "People have accessible names, and the overflow button exposes its expanded state and the hidden count.",
    ],
  },
  "loading-indicator": {
    use: [
      "Describe a genuine wait when progress cannot be measured, such as preparing an export.",
    ],
    avoid: ["Use a progress bar when a reliable percentage is available."],
    states: ["Dots", "Bars", "Spinner", "Reduced motion"],
    a11y: [
      "The visible text provides a status announcement. Decorative movement stops for reduced motion.",
    ],
  },
  "nam-button": {
    use: [
      "Primary for the single most important action in a view.",
      "Secondary for supporting actions next to a primary.",
      "Outline for low-emphasis actions like Cancel or Back.",
    ],
    avoid: [
      "More than one primary button in the same section.",
      "Navigating to another page. Use a link styled as a button.",
      "Vague labels like OK or Submit when a verb fits.",
    ],
    states: ["Default", "Hover", "Pressed", "Focus", "Disabled", "Loading"],
    a11y: [
      "Minimum 44 × 44px target.",
      "Icon-only buttons need aria-label.",
      "Prefer explaining why an action is unavailable over disabling it silently.",
    ],
  },
  "motion-button": {
    use: [
      "Expressive surfaces where tactile feedback adds delight: onboarding, marketing, hero CTAs.",
      "Ripple for touch-first contexts where press feedback is otherwise weak.",
      "Icon size for compact toolbars with a clear accessible name.",
    ],
    avoid: [
      "Dense data tables or forms with many buttons. The motion becomes noise.",
      "Mixing with Everyday buttons in the same group.",
      "Large press scales on destructive actions.",
    ],
    states: ["Default", "Hover", "Pressed (spring)", "Focus", "Disabled"],
    a11y: [
      "Springs collapse to instant changes under reduced motion.",
      "Ripple is decorative and never the only press feedback.",
      "Keep variant contrast at 4.5:1 or higher on its background.",
    ],
  },
  "empty-state": {
    use: [
      "First use, before any content exists.",
      "After someone clears all items.",
      "Filtered views with zero results, with a reset action.",
    ],
    avoid: [
      "Errors or permission issues. Say what went wrong instead.",
      "While content is still loading. Show a skeleton.",
      "Clever copy that hides what the page is for.",
    ],
    states: ["First use", "Cleared", "No results", "Focus on action"],
    a11y: [
      "Title is a heading at the right level for the page.",
      "Decorative icon is aria-hidden.",
      "Action is a real button with a specific verb.",
    ],
  },
  "feedback-widget": {
    use: [
      "Collecting quick, optional feedback without leaving the page.",
      "Products in beta or early access where signals matter.",
    ],
    avoid: [
      "Support requests that need a reply or tracking. Link to support.",
      "Pages with another floating corner element, like chat.",
      "Opening it automatically.",
    ],
    states: ["Idle", "Open", "Sending", "Sent", "Error with retry"],
    a11y: [
      "Focus moves into the panel on open and returns to the trigger on close.",
      "Escape closes the panel.",
      "Sending and error states are announced in a live region.",
    ],
  },
  "hook-sidebar": {
    use: [
      "Long single pages with 4 to 10 sections on desktop.",
      "Documentation and reports where readers jump between sections.",
    ],
    avoid: [
      "Screens under 1024px. Use Scroll progress instead.",
      "Primary site navigation across pages.",
      "Fewer than 3 sections. The rail adds nothing.",
    ],
    states: ["Default", "Hover", "Active section", "Focus", "Reduced motion"],
    a11y: [
      "Wrapped in nav with an aria-label.",
      "Active item uses aria-current, not color alone.",
      "Rail animation is decorative and hidden from assistive technology.",
    ],
  },
  "expandable-tabs": {
    use: [
      "Give a workspace quick access to a few related panels, such as files, activity, and team.",
      "Use familiar icons and short labels that fit on a narrow screen.",
    ],
    avoid: [
      "Primary navigation between pages.",
      "Long forms or content that needs the available page width.",
    ],
    states: ["Collapsed", "Expanded", "Hover", "Focus", "Reduced motion"],
    a11y: [
      "Every trigger is a named button linked to its panel, with a 44 × 44px minimum target.",
      "Tab, the left and right arrows, Home, and End move focus. Enter and Space toggle the focused panel.",
      "Escape closes an open panel and returns focus to its trigger.",
      "Reduced motion shows each state immediately.",
    ],
  },
  "preview-rail": {
    use: [
      "Give people a short preview of a destination before they follow a link.",
      "Use it for a small group of related pages, such as project resources or documentation.",
    ],
    avoid: [
      "Long site menus or previews that contain interactive controls.",
      "Putting information someone needs before navigation exclusively in a hover preview.",
    ],
    states: [
      "Current destination",
      "Hover",
      "Keyboard focus",
      "Reduced motion",
    ],
    a11y: [
      "Links have visible labels, descriptions, and 44 × 44px minimum targets.",
      "Keyboard focus shows the same preview as hover. The current page uses aria-current.",
      "Touch links work on the first tap. Reduced motion updates the markers and preview immediately.",
    ],
  },
  "spring-accordion": {
    use: [
      "Group optional details in settings, help pages, or product FAQs.",
      "Keep related headings visible while one panel is open.",
    ],
    avoid: [
      "Hiding important errors, required form fields, or content people need to compare side by side.",
    ],
    states: [
      "Collapsed",
      "Expanded",
      "Disabled",
      "Keyboard focus",
      "Reduced motion",
    ],
    a11y: [
      "Each heading contains a 44px button. Enter and Space open or close its panel.",
      "Buttons expose aria-expanded. Closed panels are hidden from focus and assistive technology.",
      "Reduced motion shows the final layout immediately.",
    ],
  },
  "number-ticker": {
    use: [
      "Draw attention to a meaningful update in a dashboard total, balance, or KPI.",
      "Pass an Intl.NumberFormat for the format your app uses, such as currency or percentage.",
    ],
    avoid: [
      "Fast polling feeds where a rolling transition could make the figure difficult to read.",
    ],
    states: ["Current value", "Value changed", "Unavailable", "Reduced motion"],
    a11y: [
      "Assistive technology reads the current formatted value once. Enable polite announcements when updates matter.",
      "Reduced motion immediately displays the new value.",
    ],
  },
  "scroll-progress": {
    use: [
      "Long reads and single pages on mobile.",
      "When readers want progress and a quick way to jump sections.",
    ],
    avoid: [
      "Desktop layouts with room for a sidebar. Use Hook sidebar.",
      "Short pages that fit in two screens.",
      "Pages with another floating bottom element.",
    ],
    states: [
      "Collapsed",
      "Expanded",
      "Active section",
      "Focus",
      "Reduced motion",
    ],
    a11y: [
      "Trigger exposes aria-expanded.",
      "Focus moves to the first section on open and back on close.",
      "Escape collapses the menu.",
    ],
  },
};
