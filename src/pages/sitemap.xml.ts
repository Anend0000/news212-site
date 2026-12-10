import type { APIRoute } from "astro";

const routes = [
  "/",
  "/about",
  "/team",
  "/directions",
  "/projects",
  "/news",
  "/join",
  "/contacts",
  "/privacy",
  "/rules"
];

export const GET: APIRoute = () => {
  const base = "https://pressa21.2bd.net";

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url><loc>${base}${route}</loc><changefreq>weekly</changefreq><priority>${route === "/" ? "1.0" : "0.7"}</priority></url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8"
    }
  });
};
