const TOKEN_KEY = 'admin_token';
const REFRESH_KEY = 'admin_refresh_token';
const EXPIRY_KEY = 'admin_token_expiry';
const USER_KEY = 'admin_user';

let refreshPromise;

export function saveAdminSession({ idToken, refreshToken, expiresIn }, user) {
  localStorage.setItem(TOKEN_KEY, idToken);
  localStorage.setItem(REFRESH_KEY, refreshToken);
  localStorage.setItem(EXPIRY_KEY, String(Date.now() + Number(expiresIn || 3600) * 1000));
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAdminSession() {
  [TOKEN_KEY, REFRESH_KEY, EXPIRY_KEY, USER_KEY].forEach(key => localStorage.removeItem(key));
}

export function refreshAdminToken() {
  if (refreshPromise) return refreshPromise;
  const refreshToken = localStorage.getItem(REFRESH_KEY);
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
  if (!refreshToken || !apiKey) return Promise.reject(new Error('Admin session cannot be refreshed'));

  refreshPromise = fetch(`https://securetoken.googleapis.com/v1/token?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken })
  }).then(async response => {
    const result = await response.json();
    if (!response.ok || !result.id_token) throw new Error('Admin session expired');
    localStorage.setItem(TOKEN_KEY, result.id_token);
    localStorage.setItem(REFRESH_KEY, result.refresh_token || refreshToken);
    localStorage.setItem(EXPIRY_KEY, String(Date.now() + Number(result.expires_in || 3600) * 1000));
    return result.id_token;
  }).finally(() => { refreshPromise = null; });
  return refreshPromise;
}

export async function getUsableAdminToken() {
  const token = localStorage.getItem(TOKEN_KEY);
  const expiresAt = Number(localStorage.getItem(EXPIRY_KEY) || 0);
  if (!token) return null;
  return expiresAt && expiresAt < Date.now() + 120000 ? refreshAdminToken() : token;
}
