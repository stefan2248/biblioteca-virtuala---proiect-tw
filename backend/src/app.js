import express from "express";
import cors from "cors";
import cartiRouter from "./routes/carti.js";
import categoriiRouter from "./routes/categorii.js";
import authRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

// Frontendul si API-ul folosesc porturi diferite, deci au origini diferite.
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRouter);
app.use("/carti", requireAuth, cartiRouter);
app.use("/categorii", categoriiRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Ruta nu exista" });
});

// Express recunoaste tratarea erorilor dupa cei patru parametri.
app.use((err, req, res, next) => {
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({ error: "Categoria nu exista" });
  }

  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: status === 500 ? "Eroare interna" : err.message });
});

export default app;
