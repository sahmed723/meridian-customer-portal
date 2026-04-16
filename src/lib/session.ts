import jwt from 'jsonwebtoken';

const SESSION_TTL_SECONDS = 60 * 60 * 8;

export function issueSession(userId: string, secret: string): string {
  return jwt.sign({ sub: userId }, secret, { expiresIn: SESSION_TTL_SECONDS });
}

export function verifySession(token: string, secret: string): { sub: string } | null {
  try {
    return jwt.verify(token, secret) as { sub: string };
  } catch {
    return null;
  }
}
