import { Options } from "@/types/AnimateOptions";
import { animate } from "./animate";


export default function Send(image: string, options?: Options) {
  const cacheControl = options?.error
    ? "no-cache, no-store, must-revalidate, max-age=0"
    : "public, max-age=3600, s-maxage=43200, stale-while-revalidate=604800, stale-if-error=86400";

  return new Response(animate(image, options), {
    headers: {
      "Accept-Encoding": "gzip, deflate, br, zstd",
      "Cache-Control": cacheControl,
      "Content-Type": "image/svg+xml",
    },
  });
}
