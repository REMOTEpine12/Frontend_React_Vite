export interface Book {
  id: string | number;
  title: string;
  author: string;
  category: string;
  year: number | null;
  isbn: string;
  description: string;
  cover: string;
  available: boolean;
  location: string;
}

export interface FavoriteBook {
  idFavoriteBooks: string | number;
  idBooks: string | number | null;
  estatus: boolean | null;
}