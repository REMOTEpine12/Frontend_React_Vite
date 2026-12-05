export function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function loadFavorites(): string[] {
  try {
    const stored = localStorage.getItem("library-favorites");
    const data = stored ? JSON.parse(stored) : [];

    return Array.isArray(data)
      ? data.filter((id) => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}
