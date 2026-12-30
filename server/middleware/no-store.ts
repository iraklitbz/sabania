export default defineEventHandler((event) => {
  const path = event.path.split("?")[0];
  if (path.startsWith("/_nuxt/") || path.startsWith("/_ipx/")) return;
  if (path.startsWith("/api/") || !/\.[^/]+$/.test(path) || path.endsWith(".xml")) {
    setHeader(event, "Cache-Control", "private, no-store");
    setHeader(event, "CDN-Cache-Control", "no-store");
  }
});
