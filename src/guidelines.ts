export interface Guideline {
  use: string[];
  avoid: string[];
  states: string[];
  a11y: string[];
}

export const guidelines: Record<string, Guideline> = {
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
