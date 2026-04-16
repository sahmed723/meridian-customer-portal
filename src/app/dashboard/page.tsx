const tiles = [
  { label: 'Open orders', value: '24', sub: '6 awaiting approval' },
  { label: 'Active accounts', value: '11', sub: 'across 4 plants' },
  { label: 'Compliance docs', value: '142', sub: 'last refresh: today' },
  { label: 'Support tickets', value: '3', sub: '1 priority' }
];

export default function DashboardOverview() {
  return (
    <section>
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-meridian-ink">Overview</h1>
          <p className="text-sm text-slate-500">Account snapshot for the past 30 days.</p>
        </div>
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Region: NA-East
        </span>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <article
            key={t.label}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.label}
            </p>
            <p className="mt-2 text-3xl font-semibold text-meridian-ink">{t.value}</p>
            <p className="mt-1 text-xs text-slate-500">{t.sub}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
