import jwt from "jsonwebtoken";

// Id-ul utilizatorului provine exclusiv din tokenul verificat.
export function requireAuth(req, res, next) {
  const [tip, token] = (req.headers.authorization || "").split(" ");

  if (tip !== "Bearer" || !token) {
    return res.status(401).json({ error: "Autentificare necesara" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch {
    return res.status(401).json({ error: "Token invalid sau expirat" });
  }
}
