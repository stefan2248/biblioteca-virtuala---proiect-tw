
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }

  return res.status === 204 ? null : res.json();
}

export function fetchCarti() {
  return request("/carti");
}

export function fetchCarte(id) {
  return request(`/carti/${id}`);
}

export function createCarte(carte) {
  return request("/carti", {
    method: "POST",
    body: JSON.stringify(carte),
  });
}

export function updateCarte(id, changes) {
  return request(`/carti/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteCarte(id) {
  return request(`/carti/${id}`, {
    method: "DELETE",
  });
}

export function fetchCategorii() {
  return request("/categorii");
}
