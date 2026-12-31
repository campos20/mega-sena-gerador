// Runs after `vite build`. Writes one ready-to-read HTML file per page, plus the
// sitemap, so search engines and link previews do not depend on JavaScript.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const DIST = new URL("../dist/", import.meta.url);

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const replaceMarker = (html, marker, content) => {
  if (!html.includes(marker)) {
    throw new Error(`${marker} not found in index.html`);
  }
  return html.replace(marker, () => content);
};

const buildHead = (page, siteUrl) => {
  const url = siteUrl + page.path;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const image = `${siteUrl}og.png`;

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="Gerador Mega-Sena" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];

  if (page.path === "") {
    const data = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Gerador Mega-Sena",
      url,
      description: page.description,
      inLanguage: "pt-BR",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    };
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(data)}</script>`
    );
  }

  return tags.join("\n    ");
};

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
});

try {
  const { PAGES, SITE_URL, render } = await vite.ssrLoadModule(
    "/src/entry-server.jsx"
  );
  const template = await readFile(new URL("index.html", DIST), "utf8");

  for (const page of PAGES) {
    let html = replaceMarker(
      template,
      "<!--page-head-->",
      buildHead(page, SITE_URL)
    );
    html = replaceMarker(html, "<!--page-body-->", render(page.path));

    await mkdir(new URL(page.path, DIST), { recursive: true });
    await writeFile(new URL(`${page.path}index.html`, DIST), html);
  }

  const urls = PAGES.map(
    (page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`
  );
  await writeFile(
    new URL("sitemap.xml", DIST),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`
  );
} finally {
  await vite.close();
}
