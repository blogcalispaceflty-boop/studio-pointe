
import axios from "axios";

export const api = axios.create({
  baseURL: "/",

  withCredentials: true,
  withXSRFToken: true,

  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

// Read Laravel CSRF token from Blade
const csrfToken = document
  .querySelector('meta[name="csrf-token"]')
  ?.getAttribute("content");

if (csrfToken) {
  api.defaults.headers.common["X-CSRF-TOKEN"] =
    csrfToken;
}

export default api;
