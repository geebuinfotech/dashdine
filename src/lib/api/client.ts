// Talks to the Spring Boot backend (dashdine-backend).
// Override the address with VITE_API_URL in a .env file.
export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

const TOKEN_KEY = 'dashdine_token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
}

/** remember=true keeps the token after the browser closes; false keeps it for this tab only. */
export function setToken(token: string, remember: boolean) {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
}

/** Swap in a renewed token, in the same storage (kept or tab-only) as the one it replaces. */
export function replaceToken(token: string) {
  if (localStorage.getItem(TOKEN_KEY) !== null) localStorage.setItem(TOKEN_KEY, token);
  else sessionStorage.setItem(TOKEN_KEY, token);
}

/** Fired when the server rejects our token (expired or invalid) so the app can sign out. */
export const SESSION_EXPIRED_EVENT = 'dashdine:session-expired';

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** fetch wrapper: adds the JSON headers and the login token, and throws ApiError on failure. */
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body) headers.set('Content-Type', 'application/json');
  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { ...init, headers });
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Is the backend running?');
  }

  if (res.status === 401 && token && path !== '/api/auth/login') {
    clearToken();
    window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
  }

  if (!res.ok) {
    let message = res.status === 401 ? 'Invalid email or password' : `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.message) message = body.message;
      // Spring's own wording for a rejected form is not meant for people.
      if (res.status === 400 && message.startsWith('Validation failed')) {
        message = 'Some of the details are not valid. Please check them and try again.';
      }
    } catch {
      /* no JSON body */
    }
    throw new ApiError(res.status, message);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}
