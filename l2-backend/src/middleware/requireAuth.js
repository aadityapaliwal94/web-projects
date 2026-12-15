import jwt from "jsonwebtoken";

function unauthorized(message) {
  const error = new Error(message);
  error.status = 401;
  return error;
}

export function requireAuth(req, _res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    next(unauthorized("Missing or invalid authorization header"));
    return;
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch {
    next(unauthorized("Invalid or expired token"));
  }
}
