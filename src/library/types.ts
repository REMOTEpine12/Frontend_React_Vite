export interface Book {
  id: string | number;
  title: string;
  author: string;
  category: string;
  year: number;
  isbn: string;
  description: string;
  cover: string;
  available: boolean;
  location: string;
}