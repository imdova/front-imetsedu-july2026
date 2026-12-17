"use client";

import { usePathname } from "next/navigation";

/**
 * Renders its children (the Meta Pixel, Google Analytics and Clarity loaders)
 * only outside the signed-in consoles.
 *
 * Visitors are measured; staff, instructors and students working inside
 * /admin, /staff, /instructor or /student are not. Loading the trackers there
 * cost every console page ~0.6 s of script time and sent staff clicks and
 * lead names to third parties for no reason. The pages are server-rendered with
 * the same markup, so nothing else changes.
 *
 * The check is on the URL, which keeps the root layout (one file for the whole
 * site) unchanged in shape: it passes the loaders in, this decides whether they
 * mount. A visitor who signs in on the public site and is then sent to a
 * console keeps the scripts already loaded for that tab, which is harmless.
 */
const PRIVATE_AREA = /^(?:\/(?:ar|en))?\/(?:admin|staff|instructor|student)(?:\/|$)/;

export function PublicOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "";
  if (PRIVATE_AREA.test(pathname)) return null;
  return <>{children}</>;
}
