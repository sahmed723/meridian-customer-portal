const accounts = [
  { id: 'ACC-1042', name: 'Cleveland Plant 02', owner: 'Priya Shah', tier: 'Enterprise' },
  { id: 'ACC-1043', name: 'Houston Plant 04', owner: 'Marcus Lee', tier: 'Enterprise' },
  { id: 'ACC-1051', name: 'Tijuana Assembly', owner: 'Ana Ruiz', tier: 'Standard' },
  { id: 'ACC-1059', name: 'Greenville Distribution', owner: 'Daniel Park', tier: 'Standard' }
];

export default function AccountsPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold text-meridian-ink">Accounts</h1>
      <p className="text-sm text-slate-500">Linked customer accounts under your organization.</p>
      <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Account ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Owner</th>
              <th className="px-4 py-3">Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {accounts.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3 font-mono text-meridian-signal">{a.id}</td>
                <td className="px-4 py-3 text-meridian-ink">{a.name}</td>
                <td className="px-4 py-3 text-slate-600">{a.owner}</td>
                <td className="px-4 py-3 text-slate-600">{a.tier}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
