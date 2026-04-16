'use client';

import { useState } from 'react';

export default function DocumentsPage() {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setUploading(true);
    setMessage(null);
    const form = new FormData(e.currentTarget);
    const res = await fetch('/api/documents/upload', { method: 'POST', body: form });
    setUploading(false);
    setMessage(res.ok ? 'Upload received.' : 'Upload failed.');
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold text-meridian-ink">Documents</h1>
      <p className="text-sm text-slate-500">Upload compliance and certification documents.</p>

      <form
        onSubmit={onUpload}
        className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
      >
        <label className="block text-sm font-medium text-meridian-ink">Document file</label>
        <input
          type="file"
          name="file"
          required
          className="mt-2 block w-full text-sm text-slate-600"
        />
        <button
          type="submit"
          disabled={uploading}
          className="mt-4 rounded-md bg-meridian-signal px-4 py-2 text-sm font-semibold text-white hover:bg-meridian-steel disabled:opacity-50"
        >
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
        {message && <p className="mt-3 text-sm text-slate-600">{message}</p>}
      </form>
    </section>
  );
}
