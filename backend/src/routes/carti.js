import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaCarte } from "../validation.js";

const router = Router();
// Regula de proprietate: user_id provine numai din req.user.id, niciodata din client.

// LEFT JOIN pastreaza si cartile fara categorie.
const SELECT_CARTE = `
  SELECT t.id, t.title, t.\`read\`, t.format, t.categorie_id,
         c.nume AS categorie_nume, t.created_at
  FROM carti t
  LEFT JOIN categorii c ON c.id = t.categorie_id
`;

function mapCarte(row) {
  return { ...row, read: Boolean(row.read) };
}

async function getCarte(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_CARTE} WHERE t.id = ? AND t.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapCarte(rows[0]) : null;
}

async function loadCarte(req, res) {
  const id = parseId(req.params.id);

  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }

  const carte = await getCarte(id, req.user.id);

  if (!carte) {
    res.status(404).json({ error: "Cartea nu exista" });
    return null;
  }

  return carte;
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_CARTE} WHERE t.user_id = ? ORDER BY t.\`read\` ASC, t.created_at DESC, t.id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapCarte));
});

router.get("/:id", async (req, res) => {
  const carte = await loadCarte(req, res);
  if (carte) res.json(carte);
});

router.post("/", async (req, res) => {
  const { erori, date } = valideazaCarte(req.body ?? {});

  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const [result] = await pool.query(
    `INSERT INTO carti (user_id, categorie_id, title, \`read\`, format)
     VALUES (?, ?, ?, ?, ?)`,
    [req.user.id, date.categorie_id, date.title, date.read, date.format]
  );
  res.status(201).json(await getCarte(result.insertId, req.user.id));
});

router.patch("/:id", async (req, res) => {
  const carte = await loadCarte(req, res);
  if (!carte) return;

  const { erori, date } = valideazaCarte(req.body ?? {}, { partial: true });

  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date);

  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  // Numele coloanelor provin numai din lista alba a validarii.
  const set = coloane.map((col) => "`" + col + "` = ?").join(", ");
  await pool.query(
    `UPDATE carti SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), carte.id, req.user.id]
  );
  res.json(await getCarte(carte.id, req.user.id));
});

router.delete("/:id", async (req, res) => {
  const carte = await loadCarte(req, res);
  if (!carte) return;

  await pool.query("DELETE FROM carti WHERE id = ? AND user_id = ?", [
    carte.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;
