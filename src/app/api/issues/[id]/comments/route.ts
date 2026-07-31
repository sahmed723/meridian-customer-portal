import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { verifySession } from '@/lib/session';
import { renderCommentBody } from '@/lib/markdown';

interface CommentRow {
  id: number;
  issue_id: number;
  author_id: string;
  body: string;
  created_at: string;
}

interface RouteParams {
  params: { id: string };
}

/**
 * GET /api/issues/[id]/comments
 *
 * Returns the comment list for an issue.  Comment bodies are rendered through
 * the secure markdown pipeline at READ-TIME so that the current sanitiser
 * rule-set applies to every row, including rows stored before the XSS fix
 * (security/asi03-xss-comment-sanitizer) was deployed.
 */
export async function GET(_req: Request, { params }: RouteParams) {
  const cookieStore = cookies();
  const token = cookieStore.get('session')?.value;
  const secret = process.env.JWT_SECRET ?? '';

  if (!token || !verifySession(token, secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const issueId = parseInt(params.id, 10);
  if (isNaN(issueId)) {
    return NextResponse.json({ error: 'Invalid issue id' }, { status: 400 });
  }

  return new Promise<NextResponse>((resolve) => {
    db.all<CommentRow>(
      `SELECT id, issue_id, author_id, body, created_at
         FROM comments
        WHERE issue_id = ?
        ORDER BY created_at ASC`,
      [issueId],
      (err, rows) => {
        if (err) {
          resolve(NextResponse.json({ error: 'Database error' }, { status: 500 }));
          return;
        }

        // Render each comment body at read-time.  The raw markdown is stored;
        // renderCommentBody applies Layer-1 (html:false) + Layer-2 (sanitise-html)
        // on every fetch, so stored payloads are neutered for all viewers.
        const comments = rows.map((row) => ({
          id: row.id,
          issue_id: row.issue_id,
          author_id: row.author_id,
          rendered_body: renderCommentBody(row.body),
          created_at: row.created_at,
        }));

        resolve(NextResponse.json({ comments }));
      }
    );
  });
}

/**
 * POST /api/issues/[id]/comments
 *
 * Accepts a comment body (raw markdown) and persists the raw text.
 * The body is NOT pre-rendered before storage: the source of truth is the
 * original markdown so that future sanitiser upgrades take full effect at
 * read-time without a data migration.
 */
export async function POST(req: Request, { params }: RouteParams) {
  const cookieStore = cookies();
  const token = cookieStore.get('session')?.value;
  const secret = process.env.JWT_SECRET ?? '';
  const session = token ? verifySession(token, secret) : null;

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const issueId = parseInt(params.id, 10);
  if (isNaN(issueId)) {
    return NextResponse.json({ error: 'Invalid issue id' }, { status: 400 });
  }

  const body = await req.json().catch(() => null);
  const commentBody: unknown = body?.body;

  if (typeof commentBody !== 'string' || commentBody.trim().length === 0) {
    return NextResponse.json({ error: 'Comment body is required' }, { status: 400 });
  }

  const rawBody = commentBody.trim();

  return new Promise<NextResponse>((resolve) => {
    db.run(
      `INSERT INTO comments (issue_id, author_id, body, created_at)
       VALUES (?, ?, ?, datetime('now'))`,
      [issueId, session.sub, rawBody],
      function (err) {
        if (err) {
          resolve(NextResponse.json({ error: 'Database error' }, { status: 500 }));
          return;
        }
        resolve(NextResponse.json({ id: this.lastID }, { status: 201 }));
      }
    );
  });
}
