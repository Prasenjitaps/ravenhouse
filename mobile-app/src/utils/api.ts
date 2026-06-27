import * as SecureStore from 'expo-secure-store';

const BASE_URL = 'https://ravenhouse.pages.dev';

export interface UserSession {
  username: string;
  passwordHash: string;
  displayName: string;
  avatarId: string;
}

const SESSION_KEY = 'ravenhouse_mobile_session';

/**
 * Save user session data securely on the device
 */
export async function saveUserSession(session: UserSession): Promise<void> {
  try {
    await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
  } catch (err) {
    console.error('Failed to save secure session:', err);
  }
}

/**
 * Retrieve saved user session
 */
export async function getUserSession(): Promise<UserSession | null> {
  try {
    const raw = await SecureStore.getItemAsync(SESSION_KEY);
    if (raw) {
      return JSON.parse(raw) as UserSession;
    }
  } catch (err) {
    console.error('Failed to get secure session:', err);
  }
  return null;
}

/**
 * Clear saved session (Logout)
 */
export async function clearUserSession(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(SESSION_KEY);
  } catch (err) {
    console.error('Failed to delete secure session:', err);
  }
}

/**
 * Global custom fetch wrapper that automatically appends authentication headers
 * and targets the Cloudflare Pages backend API.
 */
export async function apiFetch(endpoint: string, options: RequestInit = {}): Promise<Response> {
  const session = await getUserSession();
  const headers = new Headers(options.headers || {});
  
  if (session) {
    headers.set('X-Auth-Username', session.username);
    headers.set('X-Auth-Password-Hash', session.passwordHash);
  }
  
  // Set default Content-Type to JSON if sending a body and not already specified
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;
  
  return fetch(url, {
    ...options,
    headers,
  });
}

/**
 * Helper to safely extract error message from response
 */
export async function parseApiError(response: Response, defaultMsg: string): Promise<string> {
  try {
    const text = await response.text();
    try {
      const data = JSON.parse(text);
      return data.error || defaultMsg;
    } catch {
      return text || `${response.status} ${response.statusText}`;
    }
  } catch {
    return defaultMsg;
  }
}
