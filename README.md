# Cloudflare Free Tier Limits

A small Vite app that renders Cloudflare product free tier limits as shareable images. Built with Puppeteer screenshots and hash-based routing.

Covers Workers, Pages, R2, Workers KV, D1, Durable Objects, Queues, Workers AI, Vectorize, Cloudflare Images, AI Gateway, and Workflows.

## Getting started


```bash
bun install
bun run dev
```

`dev` uses [portless](https://github.com/vercel-labs/portless).
```bash
bun install -g portless@latest
```

## Generate screenshots

```bash
bun run screenshots
```

This builds the site, serves it locally, then uses Puppeteer to screenshot each product card into `output/`. Each PNG is transparent-background, sized at 600x800.

## Project structure

- `src/data.ts` - Product definitions (names, icons, limits)
- `src/main.ts` - Hash router and rendering
- `src/style.css` - Styling (dark theme, orange accents)
- `screenshots.ts` - Puppeteer screenshot script
- `public/icons/` - Product SVG icons

## Adding a product

Add an entry to the `products` array in `src/data.ts`:

```ts
{
  id: "my-product",
  name: "My Product",
  icon: "/icons/my-product.svg",
  description: "Short description",
  limits: [
    { label: "Something", value: "10,000 / day" },
  ],
}
```

Drop the icon in `public/icons/` and re-run screenshots.

## License

MIT
