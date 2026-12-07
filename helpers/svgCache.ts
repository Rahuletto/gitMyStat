// Edge Cache API layer for the dynamic SVG routes.
//
// Successful SVG responses are stored in `caches.default` keyed by the full
// request URL (route + query params) and expire per their Cache-Control
// header (max-age/s-maxage=3600, set in helpers/send.ts). Error responses
// carry `no-store` and are never cached. Identical repeat requests are then
// served from the edge cache instead of re-running upstream fetches +
// satori rendering. Non-Workers runtimes without the Cache API simply
// fall through to the handler.

function getCache(): Cache | null {
  try {
    if (typeof caches === "undefined") return null;
    // DOM lib types CacheStorage without the Workers `caches.default`.
    return (caches as unknown as { default?: Cache }).default ?? null;
  } catch {
    return null;
  }
}

export async function matchSvgCache(request: Request): Promise<Response | null> {
  const cache = getCache();
  if (!cache) return null;
  try {
    const hit = await cache.match(new Request(request.url));
    return hit ?? null;
  } catch {
    return null;
  }
}

export async function putSvgCache(request: Request, response: Response): Promise<Response> {
  const cacheControl = response.headers.get("Cache-Control") ?? "";
  if (cacheControl.includes("no-store") || cacheControl.includes("no-cache")) {
    return response;
  }
  const cache = getCache();
  if (!cache) return response;
  try {
    await cache.put(new Request(request.url), response.clone());
  } catch {
    // Cache put failures (e.g. oversized / unsupported headers) must not
    // fail the SVG response itself.
  }
  return response;
}

export async function withSvgCache(
  request: Request,
  handler: (request: Request) => Promise<Response>
): Promise<Response> {
  const hit = await matchSvgCache(request);
  if (hit) return hit;
  const response = await handler(request);
  return putSvgCache(request, response);
}
