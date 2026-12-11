// Shown inside the dashboard layout (sidebar stays put) while a dashboard
// page loads its data from D1.
export default function DashboardLoading() {
  return (
    <div
      className="animate-pulse px-4 py-5 md:px-8 md:py-7"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading…</span>

      <div className="mb-4 md:mb-6">
        <div className="h-6 w-40 rounded-md bg-line" />
        <div className="mt-2 h-4 w-24 rounded-md bg-line" />
      </div>

      <div className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-xl border border-line bg-white" />
        ))}
      </div>

      <div className="mt-6 space-y-2 rounded-xl border border-line bg-white p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-9 rounded-md bg-page" />
        ))}
      </div>
    </div>
  );
}
