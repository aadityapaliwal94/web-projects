import { request } from "./api";

export const createPurchase = ({ name, email, product }) =>
  request("/api/purchases", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, product }),
  });

export const fetchBuyers = (page, size) =>
  request(`/api/buyers?page=${page}&size=${size}`);

export const fetchInvoices = (page, size) =>
  request(`/api/invoices?page=${page}&size=${size}`);

export const fetchTopProducts = () => request("/api/invoices/top-products");
