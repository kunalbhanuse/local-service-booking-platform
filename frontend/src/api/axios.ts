import axios from "axios";

const TOKEN_KEY = "access_token";
export const AUTH_LOGOUT_EVENT = "auth:logout";

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t: string) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8000/api",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// One refresh in flight at a time; concurrent 401s all wait on it.
let refreshing: Promise<string> | null = null;

const refreshAccessToken = () => {
  if (!refreshing) {
    refreshing = api
      .post("/auth/rotateToken")
      .then((res) => {
        const token: string = res.data.access_token;
        tokenStore.set(token);
        return token;
      })
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
};

const NO_REFRESH = ["/auth/rotateToken", "/auth/login", "/auth/signup"];

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const url: string = original?.url ?? "";
    const shouldRefresh =
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      tokenStore.get() &&
      !NO_REFRESH.some((p) => url.includes(p));

    if (!shouldRefresh) return Promise.reject(error);

    original._retry = true;
    try {
      const token = await refreshAccessToken();
      original.headers.Authorization = `Bearer ${token}`;
      return api(original);
    } catch (refreshError) {
      tokenStore.clear();
      window.dispatchEvent(new Event(AUTH_LOGOUT_EVENT));
      return Promise.reject(refreshError);
    }
  },
);
