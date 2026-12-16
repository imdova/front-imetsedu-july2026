"use client";

import "./globals.css";

/**
 * Last resort: the root layout itself failed, so there is no provider, header or
 * locale layout to lean on. It brings its own document.
 */
export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  const ar = typeof window !== "undefined" && /^\/ar(\/|$)/.test(window.location.pathname);

  return (
    <html lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"}>
      <body className="grid min-h-svh place-items-center bg-background px-4 text-center text-foreground">
        <title>{ar ? "حدث خطأ | IMETS" : "Something went wrong | IMETS"}</title>
        <main className="max-w-md space-y-4">
          <h1 className="text-2xl font-bold">{ar ? "حدث خطأ" : "Something went wrong"}</h1>
          <p className="text-muted-foreground">
            {ar ? "تعذّر عرض الموقع. حاول مرة أخرى." : "The site could not be shown. Please try again."}
          </p>
          {error.digest && (
            <p className="text-xs text-muted-foreground">
              {ar ? "رمز الخطأ" : "Error code"}: <span dir="ltr">{error.digest}</span>
            </p>
          )}
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            {ar ? "حاول مرة أخرى" : "Try again"}
          </button>
        </main>
      </body>
    </html>
  );
}
