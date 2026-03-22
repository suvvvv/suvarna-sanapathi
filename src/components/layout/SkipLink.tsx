export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="pointer-events-none fixed left-4 top-4 z-[200] -translate-y-[140%] rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-transform focus:pointer-events-auto focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-violet-300"
    >
      Skip to main content
    </a>
  );
}
