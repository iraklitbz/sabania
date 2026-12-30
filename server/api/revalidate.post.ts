export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  if (!config.enableCachePurge) {
    return { ok: true, skipped: true, reason: "Cache purge disabled" };
  }

  const revalidateSecret = process.env.NUXT_REVALIDATE_SECRET || process.env.REVALIDATE_SECRET || config.revalidateSecret;
  const cloudflareApiToken = process.env.NUXT_CLOUDFLARE_API_TOKEN || process.env.CLOUDFLARE_API_TOKEN || config.cloudflareApiToken;
  const cloudflareZoneId = process.env.NUXT_CLOUDFLARE_ZONE_ID || process.env.CLOUDFLARE_ZONE_ID || config.cloudflareZoneId;
  // Validate webhook secret (header or Bearer token)
  const headerSecret = getHeader(event, "x-webhook-secret");
  const authHeader = getHeader(event, "authorization");
  const bearerSecret = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!revalidateSecret) {
    throw createError({ statusCode: 500, statusMessage: "REVALIDATE_SECRET is not configured" });
  }
  if (headerSecret !== revalidateSecret && bearerSecret !== revalidateSecret) {
    throw createError({ statusCode: 401, statusMessage: "Invalid webhook secret" });
  }
  if (!cloudflareApiToken || !cloudflareZoneId) {
    throw createError({ statusCode: 500, statusMessage: "CLOUDFLARE_API_TOKEN and CLOUDFLARE_ZONE_ID are required" });
  }

  const result = await $fetch<{ success: boolean; errors?: unknown[] }>(
    `https://api.cloudflare.com/client/v4/zones/${cloudflareZoneId}/purge_cache`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cloudflareApiToken}`,
        "Content-Type": "application/json",
      },
      body: { purge_everything: true },
    },
  );

  if (!result.success) {
    throw createError({ statusCode: 502, statusMessage: "Cloudflare purge failed", data: result.errors ?? [] });
  }

  return { ok: true };
});
