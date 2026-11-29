/**
 * Suspense fallback for lazy-loaded routes (not shown on the eager landing page).
 */

export function RouteLoadingFallback() {
  return (
    <div
      className="flex min-h-[50vh] w-full items-center justify-center bg-bg-primary px-4"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div
        className="spinner h-10 w-10 rounded-full border-2 border-border-light border-t-primary"
        aria-hidden
      />
    </div>
  )
}