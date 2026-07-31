'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

interface Comment {
  id: number;
  author_id: string;
  rendered_body: string;
  created_at: string;
}

/**
 * Issue detail page — renders the comment thread for an issue.
 *
 * Comment bodies arrive from /api/issues/[id]/comments as pre-sanitised HTML
 * (rendered server-side through renderCommentBody in src/lib/markdown.ts).
 * The dangerouslySetInnerHTML here is intentional and safe because:
 *   1. The value comes exclusively from renderCommentBody, which applies
 *      marked({html:false}) + sanitize-html before the data leaves the server.
 *   2. No client-side markdown or HTML processing is performed on the raw body.
 *
 * DO NOT pass comment.body (raw markdown) to dangerouslySetInnerHTML.
 */
export default function IssuePage() {
  const { id } = useParams<{ id: string }>();
  const [comments, setComments] = useState<Comment[]>([]);
  const [draft, setDraft] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadComments() {
    try {
      const res = await fetch(`/api/issues/${id}/comments`);
      if (!res.ok) return;
      const data = await res.json();
      setComments(data.comments ?? []);
    } catch {
      // swallow fetch errors; the list stays empty
    }
  }

  useEffect(() => {
    loadComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`/api/issues/${id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: draft }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? 'Failed to post comment');
        return;
      }
      setDraft('');
      await loadComments();
    } catch {
      setError('Network error — please try again');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold text-meridian-ink">Issue #{id}</h1>

      <div className="mt-6 space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-slate-500">No comments yet.</p>
        ) : (
          comments.map((c) => (
            <div
              key={c.id}
              className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="mb-1 flex items-center gap-2 text-xs text-slate-400">
                <span className="font-medium text-slate-600">{c.author_id}</span>
                <span>·</span>
                <time dateTime={c.created_at}>{new Date(c.created_at).toLocaleString()}</time>
              </div>
              {/*
               * Safe: rendered_body was produced server-side by renderCommentBody(),
               * which runs marked({html:false}) + sanitize-html.  Raw body text is
               * never placed here.
               */}
              <div
                className="prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: c.rendered_body }}
              />
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <label htmlFor="comment-body" className="block text-sm font-medium text-slateian-700">
          Add a comment (Markdown supported)
        </label>
        <textarea
          id="comment-body"
          className="mt-1 block w-full rounded-md border border-slate-300 p-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          rows={5}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Leave a comment…"
          disabled={submitting}
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={submitting || !draft.trim()}
          className="mt-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? 'Posting…' : 'Post comment'}
        </button>
      </form>
    </section>
  );
}
