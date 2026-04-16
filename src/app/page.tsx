import Link from 'next/link';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-meridian-signal">
        Meridian Industries
      </p>
      <h1 className="mt-3 text-5xl font-semibold leading-tight text-meridian-ink">
        Customer Portal
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        Manage your account, review open orders, download compliance
        documentation, and submit support requests for your manufacturing
        operations.
      </p>
      <div className="mt-10 flex gap-4">
        <Link
          href="/login"
          className="rounded-md bg-meridian-signal px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-meridian-steel"
        >
          Sign in
        </Link>
        <Link
          href="/dashboard"
          className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-meridian-ink hover:bg-slate-50"
        >
          Continue to dashboard
        </Link>
      </div>
    </main>
  );
}
