import puppeteer from "puppeteer";
import { products } from "./src/data";
import { mkdir } from "node:fs/promises";
import { createServer } from "http";
import { join, dirname } from "node:path";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

function startServer(port: number): Promise<string> {
  const distDir = join(__dirname, "dist");
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      const url = req.url === "/" ? "/index.html" : req.url!;
      try {
        const data = await readFile(join(distDir, url));
        const ext = url.endsWith(".html")
          ? "text/html"
          : url.endsWith(".js")
            ? "application/javascript"
            : url.endsWith(".css")
              ? "text/css"
              : url.endsWith(".svg")
                ? "image/svg+xml"
                : "application/octet-stream";
        res.writeHead(200, { "Content-Type": ext });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end("Not found");
      }
    });
    server.listen(port, () => resolve(`http://localhost:${port}`));
    return server;
  });
}

async function main() {
  const outDir = "output";
  await mkdir(outDir, { recursive: true });

  const port = 8199;
  const baseUrl = await startServer(port);

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 600, height: 800 });

  for (const product of products) {
    await page.goto(`${baseUrl}/#/${product.id}`, {
      waitUntil: "networkidle0",
    });

    const overlay = await page.$(".overlay");
    if (!overlay) {
      console.error(`No .overlay found for ${product.id}`);
      continue;
    }

    await overlay.screenshot({
      path: `${outDir}/${product.id}.png`,
      omitBackground: true,
    });

    console.log(`Saved ${outDir}/${product.id}.png`);
  }

  await browser.close();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});