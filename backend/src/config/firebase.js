import { createHash } from 'node:crypto';

const TOKEN_LOOKUP_URL = 'https://identitytoolkit.googleapis.com/v1/accounts:lookup';
const verifiedTokens = new Map();
const pendingVerifications = new Map();

export function initializeFirebase() {
  if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_API_KEY) {
    console.warn('⚠️  Firebase project settings are incomplete - admin authentication is unavailable');
    return null;
  }
  return process.env.FIREBASE_PROJECT_ID;
}

async function lookupFirebaseToken(token) {
  const apiKey = process.env.FIREBASE_API_KEY;
  if (!apiKey) return { success: false, message: 'Firebase authentication is not configured on the server' };

  try {
    const response = await fetch(`${TOKEN_LOOKUP_URL}?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: token }),
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      if (result.error?.message === 'API_KEY_INVALID') {
        return { success: false, message: 'Firebase API key is invalid in the backend configuration' };
      }
      if (result.error?.message === 'PROJECT_NOT_FOUND') {
        return { success: false, message: 'Firebase project configuration was not found' };
      }
      return { success: false, message: 'Invalid or expired token' };
    }

    const result = await response.json();
    const account = result.users?.[0];
    if (!account?.localId) return { success: false, message: 'Invalid or expired token' };

    return {
      success: true,
      decodedToken: {
        email: account.email,
        uid: account.localId,
        sub: account.localId
      }
    };
  } catch (error) {
    if (error.name === 'TimeoutError' || error.name === 'AbortError' || error instanceof TypeError) {
      return { success: false, message: 'The backend could not reach Firebase to verify the sign-in' };
    }
    return { success: false, message: 'Firebase token verification failed' };
  }
}

export async function verifyIdToken(token) {
  const tokenHash = createHash('sha256').update(token).digest('hex');
  const now = Date.now();
  const cached = verifiedTokens.get(tokenHash);
  if (cached && cached.expiresAt > now) return { success: true, decodedToken: cached.decodedToken };
  if (cached) verifiedTokens.delete(tokenHash);

  const existingCheck = pendingVerifications.get(tokenHash);
  if (existingCheck) return existingCheck;

  const verification = lookupFirebaseToken(token).then(result => {
    if (result.success) {
      verifiedTokens.set(tokenHash, { decodedToken: result.decodedToken, expiresAt: Date.now() + 30_000 });
    }
    return result;
  }).finally(() => pendingVerifications.delete(tokenHash));

  pendingVerifications.set(tokenHash, verification);
  return verification;
}

export default { initializeFirebase, verifyIdToken };
