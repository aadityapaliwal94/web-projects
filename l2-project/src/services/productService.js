const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function getSection(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

export const fetchCarouselImages = () => getSection("/api/carousel");

export const fetchProducts = () => getSection("/api/products");

export const fetchSponsors = () => getSection("/api/sponsors");
