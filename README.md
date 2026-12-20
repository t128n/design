# t128n design

The t128n design language as a [shadcn/ui registry](https://ui.shadcn.com/docs/registry): stock shadcn components (Base UI, `nova` preset, neutral) with a thin theme on top. The page in `src/` is the specimen.

## Use it in an app

Add the registry to the app's `components.json`, then install the style:

```json
"registries": { "@t128n": "<registry host>/r/{name}.json" }
```

```bash
bunx shadcn@latest add @t128n/t128n          # theme + Geist fonts
bunx shadcn@latest add @t128n/status-badge   # optional
```

Re-running `add @t128n/t128n` pulls theme changes into an app.

## Rules

- Change the theme in `registry.json`, not in components.
- Never fork a stock component. Wrap it in `registry/t128n/` (see `status-badge.tsx`) so `shadcn add <component>` stays conflict-free.
- A `registry:font` item applies itself to `html` unless it sets `selector`. Geist Mono is scoped to `code, kbd, pre, samp` for that reason.

## Develop

```bash
bun install
bun run dev              # specimen
bun run registry:build   # writes public/r/*.json
bun run check            # lint, format, types, build: run before pushing
```

There is no GitHub Actions CI. Cloudflare Pages builds and deploys `main` through its Git integration: build command `bun run build`, output `dist`, environment variable `BUN_VERSION=1.4.2`. The registry ships inside the specimen at `/r/`.

The specimen's `src/index.css` was produced by installing this registry into itself, so it matches what apps receive. After changing `registry.json`, rebuild and reinstall (`add @t128n/t128n` against a local server) to keep them in sync.
