# Faces Registry

A configurable **shadcn/ui** component registry of expressive illustrated monochrome SVG faces, built following the [Vercel Registry Starter](https://github.com/vercel/registry-starter) architecture (Next.js App Router, Tailwind CSS v4, Open in v0, and MCP support).

## Features

- **12 expressions**, **9 hairstyles**, **8 accessories**, **5 facial hair styles**, **6 ink tones**
- **Live registry UI**: searchable sidebar, dedicated `/registry/[name]` pages with iframe previews, `/tokens` design tokens & expression specimen sheet, and light/dark mode
- **Open in v0** button for every item
- **MCP ready**: Cursor & Windsurf integration tabs pointing at `/r/registry.json`
- **Accessible by default**: respects `prefers-reduced-motion`, adapts to light/dark themes, and supports decorative or labeled `aria-*` modes

## Quick Install

Install the complete kit in one command:

```bash
npx shadcn@latest add https://shadcn-faces.vercel.app/r/faces-kit.json
```

Or add the `@faces` namespace to your project's `components.json`:

```json
{
  "registries": {
    "@faces": "https://shadcn-faces.vercel.app/r/{name}.json"
  }
}
```

Then install any item:

```bash
npx shadcn@latest add @faces/face
npx shadcn@latest add @faces/face-attach
npx shadcn@latest add @faces/face-button
npx shadcn@latest add @faces/face-studio
```

## Registry Items

| Item | Type | Description |
| --- | --- | --- |
| `theme` | `registry:theme` | Minimal monochrome theme tokens (Tailwind v4 CSS variables). |
| `face-studio` | `registry:block` | Interactive Face Studio & Element Attachment Playground block. |
| `faces-kit` | `registry:component` | Self-contained bundle with `Face`, `FaceAttach`, `FaceButton`, hooks, types, and animation CSS. |
| `face` | `registry:ui` | Core monochrome SVG face component with ambient expression animation CSS. |
| `face-attach` | `registry:ui` | Composable wrapper attaching a reactive `Face` next to or peeking over any UI element. |
| `face-button` | `registry:ui` | CVA-styled button with an integrated expression-reactive `Face` (`faceButtonVariants` exported). |
| `use-cursor-look` | `registry:hook` | `useCursorLook` pointer-tracking hook and `useNaturalBlink` blinking hook. |
| `face-types` | `registry:lib` | TypeScript types, expression definitions, ink palettes, and character presets. |

## File Structure

- `src/app/(registry)/` — Registry home, `/tokens`, and `/registry/[name]` detail pages
- `src/app/demo/[name]/` — Standalone interactive preview routes rendered in component cards
- `src/components/registry/` — `RegistrySidebar`, `ComponentCard`, `OpenInV0Button`, `MCPTabs`, `AddToCursor`, `ModeToggle`
- `src/components/ui/` — Registry UI primitives (`face`, `face-attach`, `face-button`) and starter shell primitives
- `src/hooks/` — `use-cursor-look` (registry item) and `use-mobile`
- `src/lib/` — `face-types` (registry item), `registry.ts`, and `utils.ts`
- `registry.json` — Official shadcn/ui registry manifest compiled into `public/r/*.json`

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
