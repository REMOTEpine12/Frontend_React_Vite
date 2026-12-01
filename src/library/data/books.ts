import type { Book } from "../types";

export const mockBooks: Book[] = [
  {
    id: 1,
    title: "Cien años de soledad",
    author: "Gabriel García Márquez",
    category: "Literatura",
    year: 1967,
    isbn: "9780307474728",
    description:
      "La historia de la familia Buendía y el pueblo de Macondo, una obra fundamental del realismo mágico.",
    cover: "https://covers.openlibrary.org/b/isbn/9780307474728-L.jpg",
    available: true,
    location: "Nivel 2 · Literatura"
  },
  {
    id: 2,
    title: "El hombre que calculaba",
    author: "Malba Tahan",
    category: "Matemáticas",
    year: 1938,
    isbn: "9788474327298",
    description:
      "Una colección de aventuras y problemas que muestran la belleza del razonamiento matemático.",
    cover: "https://covers.openlibrary.org/b/isbn/9788474327298-L.jpg",
    available: true,
    location: "Nivel 3 · Matemáticas"
  },
  {
    id: 3,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    category: "Ciencia",
    year: 1988,
    isbn: "9780553380163",
    description:
      "Una exploración del universo, los agujeros negros, el espacio y el tiempo.",
    cover: "https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg",
    available: false,
    location: "Nivel 3 · Ciencias"
  },
  {
    id: 4,
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    category: "Literatura",
    year: 1943,
    isbn: "9780156012195",
    description:
      "Una reflexión sobre la amistad, el amor y la manera en que comprendemos el mundo.",
    cover: "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg",
    available: true,
    location: "Nivel 2 · Literatura"
  },
  {
    id: 5,
    title: "Gödel, Escher, Bach",
    author: "Douglas Hofstadter",
    category: "Matemáticas",
    year: 1979,
    isbn: "9780465026562",
    description:
      "Una conexión entre las matemáticas, el arte, la música y la inteligencia.",
    cover: "https://covers.openlibrary.org/b/isbn/9780465026562-L.jpg",
    available: true,
    location: "Nivel 3 · Matemáticas"
  },
  {
    id: 6,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "Historia",
    year: 2011,
    isbn: "9780062316097",
    description:
      "Un recorrido por la historia de la humanidad y su evolución cultural.",
    cover: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg",
    available: true,
    location: "Nivel 4 · Historia"
  },
  {
    id: 7,
    title: "1984",
    author: "George Orwell",
    category: "Literatura",
    year: 1949,
    isbn: "9780451524935",
    description:
      "Una novela distópica sobre la vigilancia, el poder y la libertad individual.",
    cover: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
    available: false,
    location: "Nivel 2 · Literatura"
  },
  {
    id: 8,
    title: "The Selfish Gene",
    author: "Richard Dawkins",
    category: "Ciencia",
    year: 1976,
    isbn: "9780198788607",
    description:
      "Una introducción a la evolución desde la perspectiva de los genes.",
    cover: "https://covers.openlibrary.org/b/isbn/9780198788607-L.jpg",
    available: true,
    location: "Nivel 3 · Ciencias"
  }
];