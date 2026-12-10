# Nam Design System

React + Tailwind v4 gallery and shadcn registry. Toolchain: npm, Vite, TypeScript, Prettier.

## Design rules

`skills/nam-design-principle/` is the source of truth for every design decision in this repo. Start at its `SKILL.md`, read the files it points to before designing or changing any UI, and follow them, including the Do/Don't lines and the checklist. Don't duplicate its rules elsewhere; edit those files when a principle changes.

It is a copy of the `nam-design-principle` skill (`~/.claude/skills/nam-design-principle/`). When one changes, copy the change to the other. The landing page renders every file in that folder and zips it for download, so a new file there shows up without code changes. Prettier ignores the folder so the copies stay byte-identical.

## Adding or changing a component

1. Put the component in `registry/<name>.tsx` and register it in `registry.json`.
2. Add a live preview to the `previews` map in `src/App.tsx`.
3. Add an entry to `src/guidelines.ts`: when to use, when not to use, states, accessibility. Every a11y claim must match the actual code.
4. Before calling it done, check against the principles:
   - All states exist: hover, pressed, focus, disabled, loading, empty, error, success where relevant.
   - 44px touch targets, visible focus, accessible names, keyboard and Escape support.
   - Reduced motion shows the final state; motion uses transform and opacity.
   - Colors use role tokens, not raw hex; status color is paired with text or an icon.
   - Works at phone width with no horizontal scroll, and with long text, zero items, and many items.
   - No copy the UI already communicates.

## Verify

- `npm run build` (registry build, typecheck, Vite build) must pass.
- `npm run format` before committing.
- Check the page in a browser at desktop and mobile widths.
