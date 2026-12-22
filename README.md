# Faces

A configurable **shadcn/ui** component registry of expressive illustrated monochrome SVG faces that attach to buttons, inputs, cards, and any UI element.

- **12 expressions**: `neutral`, `happy`, `excited`, `thinking`, `surprised`, `cool`, `wink`, `nervous`, `sad`, `celebrate`, `sleeping`, `angry`
- **9 hairstyles**: `classic`, `curly`, `bob`, `bun`, `wavy`, `spiky`, `buzz`, `beanie`, `none`
- **8 accessories**: `none`, `round-glasses`, `square-glasses`, `sunglasses`, `monocle`, `blush`, `bandaid`, `earrings`
- **5 facial hair styles**: `none`, `stubble`, `mustache`, `beard`, `goatee`
- **6 ink tones**: `ink`, `graphite`, `cobalt`, `emerald`, `amber`, `crimson`
- **Accessible by default**: respects `prefers-reduced-motion`, adapts to light/dark themes, and supports decorative or labeled `aria-*` modes.

## Quick Install

Install the complete kit in one command:

```bash
npx shadcn@latest add https://shadcn-faces.vercel.app/r/faces-kit.json
```

Or with `pnpm` / `bun`:

```bash
pnpm dlx shadcn@latest add https://shadcn-faces.vercel.app/r/faces-kit.json
bunx --bun shadcn@latest add https://shadcn-faces.vercel.app/r/faces-kit.json
```

### Namespace Setup (optional)

Add the `@faces` namespace to your project's `components.json`:

```json
{
  "registries": {
    "@faces": "https://shadcn-faces.vercel.app/r/{name}.json"
  }
}
```

Then install individual items:

```bash
npx shadcn@latest add @faces/face
npx shadcn@latest add @faces/face-attach
npx shadcn@latest add @faces/face-button
npx shadcn@latest add @faces/faces-kit
```

## Registry Items

| Item | Type | Description |
| --- | --- | --- |
| `faces-kit` | `registry:component` | Self-contained bundle with `Face`, `FaceAttach`, `FaceButton`, hooks, types, and animation CSS. |
| `face` | `registry:ui` | Core monochrome SVG face component with ambient expression animation CSS. |
| `face-attach` | `registry:ui` | Composable wrapper that attaches a reactive `Face` next to or peeking over any UI element. |
| `face-button` | `registry:ui` | CVA-styled button with an integrated expression-reactive `Face` (`faceButtonVariants` exported). |
| `use-cursor-look` | `registry:hook` | `useCursorLook` pointer-tracking hook and `useNaturalBlink` blinking hook. |
| `face-types` | `registry:lib` | TypeScript types, expression definitions, ink palettes, and character presets. |

## Development

```bash
npm install
npm run dev
```

### Validate & Build Registry

```bash
npm run registry:validate   # Runs shadcn registry validate
npm run registry:build      # Runs shadcn build -> public/r/*.json
npm run lint                # Type-check with tsc --noEmit
npm run build               # Builds registry + Vite app
```

A zero-dependency fallback compiler is also available at `scripts/build-registry.mjs`:

```bash
node scripts/build-registry.mjs
```

## Hosting

This repository includes [vercel.json](vercel.json) with JSON `Content-Type`, CORS (`Access-Control-Allow-Origin: *`), and caching headers for `/r/*`. Netlify/Cloudflare Pages headers are included in [public/_headers](public/_headers).

## License

MIT
