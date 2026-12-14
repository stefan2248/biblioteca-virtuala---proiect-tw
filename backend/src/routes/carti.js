import { Router } from "express";
import { parseId, valideazaCarte } from "../validation.js";

const router = Router();

// Etapa 9: datele stau in memorie si se pierd la repornirea serverului.
let carti = [
  { id: 1, title: "Ion", read: false, format: "fizica" },
  { id: 2, title: "Moara cu Noroc", read: true, format: "digital" },
  { id: 3, title: "Enigma Otiliei", read: false, format: "audiobook" },
];
let nextId = 4;

function gasesteIndex(req, res) {
  const id = parseId(req.params.id);

  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }

  const index = carti.findIndex((carte) => carte.id === id);

  if (index === -1) {
    res.status(404).json({ error: "Cartea nu exista" });
  }

  return index;
}

router.get("/", (req, res) => {
  res.json(carti);
});

router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(carti[index]);
});

router.post("/", (req, res) => {
  const { erori, date } = valideazaCarte(req.body ?? {});

  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const carte = { id: nextId++, ...date };
  carti.push(carte);
  res.status(201).json(carte);
});

router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  const { erori, date } = valideazaCarte(req.body ?? {}, { partial: true });

  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  carti[index] = { ...carti[index], ...date };
  res.json(carti[index]);
});

router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  carti.splice(index, 1);
  res.status(204).end();
});

export default router;
