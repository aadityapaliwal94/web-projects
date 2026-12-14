import { request } from "./api";

export const fetchCarouselImages = () => request("/api/carousel");

export const fetchProducts = () => request("/api/products");

export const fetchSponsors = () => request("/api/sponsors");
