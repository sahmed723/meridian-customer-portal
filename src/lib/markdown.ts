/**
 * Secure markdown renderer for user-provided comment bodies.
 *
 * Two-layer defence against stored XSS:
 *
 *   Layer 1 — marked `html: false`
 *     Raw HTML tags embedded in the markdown source (e.g. "<img onerror=…>")
 *     are escaped and emitted as literal text, never as live markup.
 *     This is the primary guard for new content going forward.
 *
 *   Layer 2 — sanitize-html post-render pass
 *     The rendered output is filtered through a strict allow-list before it
 *     reaches the browser.  This protects viewers against rows that were
 *     stored before Layer 1 was in place: even if a database row contains
 *     injected markup, sanitize-html strips every disallowed tag and attribute
 *     (including all on* event handlers and javascript: / data: URIs) before
 *     the value is serialised to the response.
 *
 * IMPORTANT: do not sanitise on input (write-time) only.
 *   Input-only sanitisation would leave already-stored payloads live for
 *   every viewer until the row is overwritten.  The sanitiser MUST run at
 *   read-time so the current rule-set applies to all rows regardless of when
 *   they were written.
 */
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

/**
 * Render a markdown string to safe HTML.
 *
 * Calling code MUST use this function whenever comment bodies are rendered
 * for display.  Never pass comment body text through any other markdown
 * renderer or directly into dangerouslySetInnerHTML / innerHTML without
 * going through this function.
 */
export function renderCommentBody(markdown: string): string {
  // Layer 1: render markdown → HTML with raw HTML passthrough DISABLED.
  // `html: false` is the secure default in marked ≥ 4 but we set it
  // explicitly so a future marked upgrade cannot silently re-enable it.
  const rawHtml = marked(markdown, {
    html: false,   // ← disables raw HTML passthrough; the XSS vector
    breaks: false,
    gfm: true,
  }) as string;

  // Layer 2: post-render sanitisation.
  // Allows only the baseline safe tags/attributes defined by sanitize-html
  // defaults, which exclude all event-handler attributes (on*).
  // URL schemes are restricted to http, https, and mailto; javascript: and
  // data: URLs are rejected both in href and src positions.
  return sanitizeHtml(rawHtml, {
    allowedTags: sanitizeHtml.defaults.allowedTags,
    allowedAttributes: sanitizeHtml.defaults.allowedAttributes,
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: {
      img: ['http', 'https'],
    },
  });
}
