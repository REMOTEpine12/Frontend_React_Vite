import type { Book } from "../types";
import { mockBooks } from "../data/books";

const API_URL = import.meta.env.VITE_API_URL;

export async function getBooks(
  signal?: AbortSignal
): Promise<Book[]> {
  if (!API_URL) {
    return mockBooks;
  }

  const response = await fetch(
    `${API_URL.replace(/\/$/, "")}/books`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("No fue posible obtener los libros.");
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("El formato del catálogo no es válido.");
  }

  return data;
}