import { request } from "./api";

export const login = ({ email, password }) =>
  request("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

export const fetchMe = () => request("/api/auth/me");
