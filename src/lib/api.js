export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const TOKEN_KEY = "resikpos_owner_token";
const USER_KEY = "resikpos_user_data";
const AUTH_CHANGE_EVENT = "resikpos-auth-change";

export function subscribeAuthStorage(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
  };
}

export function getTokenSnapshot() {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getUserRawSnapshot() {
  try {
    return window.localStorage.getItem(USER_KEY);
  } catch {
    return null;
  }
}

export function getNullServerSnapshot() {
  return null;
}

/**
 * Reads the stored owner token and user payload from localStorage on client.
 */
export function getStoredAuth() {
  if (typeof window === "undefined") {
    return { token: null, user: null };
  }

  try {
    const token = window.localStorage.getItem(TOKEN_KEY);
    const rawUser = window.localStorage.getItem(USER_KEY);
    const user = rawUser ? JSON.parse(rawUser) : null;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

/**
 * Clears stored owner authentication credentials.
 */
export function clearStoredAuth() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  } catch {
    // Ignore storage errors
  }
}

async function refreshAccessToken() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });

    if (!response.ok) return null;

    const result = await response.json();
    const newToken = result?.data?.token;
    if (result?.success && newToken && typeof window !== "undefined") {
      window.localStorage.setItem(TOKEN_KEY, newToken);
      return newToken;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Authenticated JSON fetch helper with automatic 401 refresh-token retry.
 */
export async function apiFetch(path, options = {}) {
  const { token } = getStoredAuth();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  let response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  if (response.status === 401) {
    const refreshedToken = await refreshAccessToken();
    if (refreshedToken) {
      response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: {
          ...headers,
          Authorization: `Bearer ${refreshedToken}`,
        },
        credentials: "include",
      });
    } else {
      clearStoredAuth();
    }
  }

  const data = await response.json().catch(() => ({
    success: false,
    message: "Respon server tidak valid.",
  }));

  return { ok: response.ok, status: response.status, data };
}

export async function logoutOwner() {
  try {
    await fetch(`${API_BASE_URL}/api/v1/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
  } catch {
    // Ignore network error on logout
  } finally {
    clearStoredAuth();
  }
}

export async function getSubscriptionStatus() {
  return apiFetch("/api/v1/subscriptions/status", { method: "GET" });
}

export async function validateSubscriptionPromo(plan, promoCode) {
  return apiFetch("/api/v1/subscriptions/validate-promo", {
    method: "POST",
    body: JSON.stringify({ plan, promo_code: promoCode }),
  });
}

export async function checkoutSubscription(plan, promoCode) {
  return apiFetch("/api/v1/subscriptions/checkout", {
    method: "POST",
    body: JSON.stringify({
      plan,
      ...(promoCode ? { promo_code: promoCode } : {}),
    }),
  });
}
