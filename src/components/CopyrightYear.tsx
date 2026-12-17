import { cacheLife } from "next/cache";

/** The current year for the © line. Cached and refreshed daily, so pages can still be prerendered. */
export default async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
