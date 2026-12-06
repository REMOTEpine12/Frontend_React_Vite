import CustomAxios from "../../utility/customAxios";
import { hardcodedBookCovers } from "../data/books";
import type { Book } from "../types";

interface ApiBook {
  idBooks: string | number;
  title: string | null;
  author: string | null;
  category: string | null;
  year: number | null;
  description: string | null;
  isbn: string | null;
  coverUrl: string | null;
  available: boolean | null;
  location: string | null;
}

interface BooksResponse {
  data: ApiBook[];
}

export async function getBooks(
  signal?: AbortSignal
): Promise<Book[]> {
  const response = await CustomAxios.get<BooksResponse>("/books", { signal });
  const books = response.data.data;

  if (!Array.isArray(books)) {
    throw new Error("El formato del catálogo recibido no es válido.");
  }

  return books.map((book) => ({
    id: book.idBooks,
    title: book.title ?? "Sin título",
    author: book.author ?? "Autor desconocido",
    category: book.category ?? "Sin categoría",
    year: book.year,
    isbn: book.isbn ?? "",
    description: book.description ?? "Sin descripción disponible.",
    cover: hardcodedBookCovers[book.isbn ?? ""] ?? "",
    available: book.available ?? false,
    location: book.location ?? "Ubicación no especificada"
  }));
}