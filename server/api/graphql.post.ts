export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const body = await readBody(event);

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (config.strapiToken) {
    headers["Authorization"] = `Bearer ${config.strapiToken}`;
  }

  return $fetch(`${config.strapiUrl}/graphql`, {
    method: "POST",
    cache: "no-store",
    headers,
    body,
  });
});
