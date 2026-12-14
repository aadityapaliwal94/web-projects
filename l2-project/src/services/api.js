const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  let body = {};
  try {
    body = await response.json();
  } catch {
    body = {};
  }

  if (!response.ok) {
    throw new Error(body.message || `Request failed: ${response.status}`);
  }

  return body;
}
