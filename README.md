# t128n design

The t128n design language as a [shadcn/ui registry](https://ui.shadcn.com/docs/registry): stock shadcn components (Base UI, `nova` preset, neutral) with a thin theme on top. The page in `src/` is the specimen.

## Use it in an app

Install the style straight from GitHub. The app needs no `registries` entry in `components.json`:

```bash
bunx shadcn@latest add t128n/design/t128n          # theme + Geist fonts
bunx shadcn@latest add t128n/design/status-badge   # optional
```

Re-running `add t128n/design/t128n` pulls theme changes into an app. Append `#<ref>` to pin a tag or commit.

## Rules

- Change the theme in `registry.json`, not in components.
- Never fork a stock component. Wrap it in `registry/t128n/` (see `status-badge.tsx`) so `shadcn add <component>` stays conflict-free.
- In `registry.json`, refer to an item of this registry by its GitHub address (`t128n/design/font-geist`), never `@t128n/<item>`. An `@t128n/` name only resolves in an app that maps that namespace, so it breaks `add t128n/design/<item>`.
- A `registry:font` item applies itself to `html` unless it sets `selector`. Geist Mono is scoped to `code, kbd, pre, samp` for that reason.

## Develop

```bash
bun install
bun run dev              # specimen
bun run registry:build   # writes public/r/*.json
bun run check            # lint, format, types, build: run before pushing
```

There is no GitHub Actions CI. Cloudflare Pages builds and deploys `main` through its Git integration: build command `bun run build`, output `dist`, environment variable `BUN_VERSION=1.4.2`. The registry ships inside the specimen at `/r/`.

The specimen's `src/index.css` was produced by installing this registry into itself, so it matches what apps receive. After changing `registry.json`, rebuild and reinstall (`add http://localhost:<port>/r/t128n.json` against `bun run dev`) to keep them in sync.
