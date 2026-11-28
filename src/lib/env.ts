export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Public demo account shown on the login page (portfolio deployment only).
// When unset, the login form starts empty.
export const DEMO_USERNAME = import.meta.env.VITE_DEMO_USERNAME ?? "";
export const DEMO_PASSWORD = import.meta.env.VITE_DEMO_PASSWORD ?? "";
export const IS_DEMO_ENABLED = DEMO_USERNAME !== "" && DEMO_PASSWORD !== "";
