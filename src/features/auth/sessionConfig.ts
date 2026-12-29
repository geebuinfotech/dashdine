// Session timing. Keep IDLE_TIMEOUT_MS in step with the backend's JWT_EXPIRY_MINUTES (default 30):
// the app renews the login token while the user is active, so both run out together when idle.
export const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // sign out after this long with no activity
export const WARNING_MS = 60 * 1000; // show "still there?" this long before signing out
export const RENEW_EVERY_MS = 10 * 60 * 1000; // renew the login token this often while active
