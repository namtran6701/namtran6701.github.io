export interface Guideline {
  use: string[];
  avoid: string[];
  states: string[];
  a11y: string[];
}

export const guidelines: Record<string, Guideline> = {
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
  "before-after-slider": {
    use: ["Compare two aligned versions of the same image, page, or design."],
    avoid: [
      "Keep controls out of the comparison layers. Put real actions beside the slider.",
    ],
    states: ["Before", "Split view", "After", "Keyboard focus"],
    a11y: [
      "The divider is a native range input. It works with arrow keys or a click anywhere on the comparison. Describe the visual difference in words.",
    ],
  },
  "tilt-card": {
    use: [
      "Add a short tactile response to an asset card, a portfolio item, or a feature spotlight.",
    ],
    avoid: [
      "Skip decorative tilt on dense dashboards and where the user reads for long periods.",
    ],
    states: ["Resting", "Pointer movement", "Reduced motion"],
    a11y: [
      "The effect carries no information and introduces no extra focus stop. Content stays available on touch and with reduced motion.",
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
  "profile-card": {
    use: [
      "Introducing a person on About, team, or contact pages.",
      "When the card leads to one clear next step, like contacting them.",
    ],
    avoid: [
      "Long lists of people. Use a compact list or table instead.",
      "Packing in every social link and stat. Pick what matters.",
      "Making the whole card and its button separately clickable.",
    ],
    states: [
      "Available",
      "Booked",
      "Hover on action",
      "Focus",
      "Long name wrap",
    ],
    a11y: [
      "Initials avatar is aria-hidden since the name follows it.",
      "Availability is written out, not shown by color alone.",
      "Name is a real heading in the page outline.",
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
