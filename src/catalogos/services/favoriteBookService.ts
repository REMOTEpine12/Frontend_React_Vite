import CustomAxios from "../../utility/customAxios";
import type { FavoriteBook } from "../types";

interface FavoriteBooksResponse {
  data: FavoriteBook[];
}

interface FavoriteBookResponse {
  data: FavoriteBook;
}

function authConfig(accessToken: string, signal?: AbortSignal) {
  return {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal
  };
}

export async function getFavoriteBooks(
  accessToken: string,
  signal?: AbortSignal
): Promise<FavoriteBook[]> {
  const response = await CustomAxios.get<FavoriteBooksResponse>(
    "/favorite-books",
    authConfig(accessToken, signal)
  );
  const favorites = response.data.data;

  if (!Array.isArray(favorites)) {
    throw new Error("El formato de favoritos recibido no es válido.");
  }

  return favorites;
}

export async function addFavoriteBook(
  idBooks: string,
  accessToken: string
): Promise<FavoriteBook> {
  const response = await CustomAxios.post<FavoriteBookResponse>(
    "/favorite-books",
    { idBooks },
    authConfig(accessToken)
  );
  return response.data.data;
}

export async function removeFavoriteBook(
  idFavoriteBooks: string,
  accessToken: string
): Promise<void> {
  await CustomAxios.delete(
    `/favorite-books/${encodeURIComponent(idFavoriteBooks)}`,
    authConfig(accessToken)
  );
}
