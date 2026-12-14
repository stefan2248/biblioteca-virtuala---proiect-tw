export const FORMATE = ["fizica", "digital", "audiobook"];
const TITLU_MAX = 100;

// PATCH valideaza doar campurile trimise; date contine numai campurile permise.
export function valideazaCarte(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { erori: ["Corpul cererii trebuie sa fie un obiect JSON"], date };
  }

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
      erori.push("title este obligatoriu");
    } else if (body.title.trim().length > TITLU_MAX) {
      erori.push(`title are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.title = body.title.trim();
    }
  }

  if (!partial || body.format !== undefined) {
    const format = body.format === undefined ? "fizica" : body.format;

    if (!FORMATE.includes(format)) {
      erori.push(`format trebuie sa fie unul din: ${FORMATE.join(", ")}`);
    } else {
      date.format = format;
    }
  }

  if (body.read !== undefined) {
    if (typeof body.read !== "boolean") {
      erori.push("read trebuie sa fie true sau false");
    } else {
      date.read = body.read;
    }
  } else if (!partial) {
    date.read = false;
  }

  if (!partial || body.categorie_id !== undefined) {
    const categorieId = body.categorie_id ?? null;

    if (categorieId !== null && (!Number.isSafeInteger(categorieId) || categorieId <= 0)) {
      erori.push("categorie_id trebuie sa fie un id valid sau null");
    } else {
      date.categorie_id = categorieId;
    }
  }

  return { erori, date };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}
