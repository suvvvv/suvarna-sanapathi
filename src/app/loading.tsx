/**
 * Route loading UI — shown during navigations / suspense boundaries.
 * Replace copy in `site-content` does not affect this skeleton.
 */
export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl animate-pulse space-y-10">
        <div className="h-4 w-40 rounded bg-zinc-800" />
        <div className="h-12 max-w-lg rounded-lg bg-zinc-800" />
        <div className="h-24 max-w-2xl rounded-lg bg-zinc-800/80" />
        <div className="flex gap-3">
          <div className="h-11 w-32 rounded-xl bg-zinc-800" />
          <div className="h-11 w-40 rounded-xl bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}
