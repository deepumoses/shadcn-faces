# Faces Registry

A **shadcn/ui** component registry of expressive illustrated monochrome SVG faces and ready-to-copy UI variations (buttons, inputs, empty states, avatars, status badges, feedback pickers, notifications, and expression grids).

## Quick Install

Install the core kit:

```bash
npx shadcn@latest add https://shadcn-faces.vercel.app/r/faces-kit.json
```

Or install any individual variation:

```bash
npx shadcn@latest add https://shadcn-faces.vercel.app/r/face-button-peek.json
npx shadcn@latest add https://shadcn-faces.vercel.app/r/face-button-danger.json
npx shadcn@latest add https://shadcn-faces.vercel.app/r/face-input-validation.json
npx shadcn@latest add https://shadcn-faces.vercel.app/r/face-avatar-stack.json
npx shadcn@latest add https://shadcn-faces.vercel.app/r/face-feedback-picker.json
```

### Namespace Setup (optional)

Add `@faces` to your `components.json`:

```json
{
  "registries": {
    "@faces": "https://shadcn-faces.vercel.app/r/{name}.json"
  }
}
```

Then run `npx shadcn@latest add @faces/<name>`.

## Components

### Variations
- `face-button-peek` — Peeking Action Button
- `face-button-danger` — Destructive Confirm Button
- `face-button-sleep` — Sleep / Wake Button
- `face-button-group` — Reaction Button Variants
- `face-input-validation` — Validation-Aware Input
- `face-search-bar` — Reactive Search Bar
- `face-empty-state` — Empty State Card
- `face-avatar-stack` — Team Avatar Stack
- `face-feedback-picker` — Mood Feedback Picker
- `face-status-badge` — Status Badge Pills
- `face-toast-card` — Notification Cards
- `face-expressions-grid` — Expressions Specimen Grid

### Core Primitives & Bundles
- `faces-kit` — Complete self-contained core bundle
- `face` — Core monochrome SVG face component + animation CSS
- `face-attach` — Reactive wrapper for any UI element
- `face-button` — CVA-styled button with integrated `Face`
- `use-cursor-look` — Pointer-tracking and blinking hooks
- `face-types` — TypeScript types, expressions, tones, and presets

## Development

```bash
npm install
npm run dev                 # Builds registry + starts Next.js dev server
npm run registry:validate   # Runs shadcn registry validate
npm run registry:build      # Runs shadcn build + copies public/r/registry.json
npm run lint                # Type-check with tsc --noEmit
npm run build               # Builds registry + Next.js production build
```

## License

MIT
