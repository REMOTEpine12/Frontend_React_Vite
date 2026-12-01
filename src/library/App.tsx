import { useEffect, useMemo, useState } from "react";
import { BookOpen, SearchX, LibraryBig } from "lucide-react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import BookCard from "./components/BookCard";
import BookDetails from "./components/BookDetails";

import { getBooks } from "./services/bookService";
import type { Book } from "./types";

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function loadFavorites(): string[] {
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

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");

  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [favorites, setFavorites] =
    useState<string[]>(loadFavorites);

  const [selectedBook, setSelectedBook] =
    useState<Book | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getBooks(controller.signal)
      .then(setBooks)
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [retry]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "library-favorites",
        JSON.stringify(favorites)
      );
    } catch {
      // La app puede seguir funcionando sin almacenamiento.
    }
  }, [favorites]);

  const categories = useMemo(
    () => [
      "Todos",
      ...new Set(books.map((book) => book.category))
    ],
    [books]
  );

  const filteredBooks = useMemo(() => {
    const search = normalize(query.trim());

    return books.filter((book) => {
      const matchesSearch =
        normalize(book.title).includes(search) ||
        normalize(book.author).includes(search) ||
        normalize(book.isbn).includes(search);

      const matchesCategory =
        category === "Todos" ||
        book.category === category;

      const matchesAvailability =
        !onlyAvailable || book.available;

      const matchesFavorites =
        !onlyFavorites ||
        favorites.includes(String(book.id));

      return (
        matchesSearch &&
        matchesCategory &&
        matchesAvailability &&
        matchesFavorites
      );
    });
  }, [
    books,
    query,
    category,
    onlyAvailable,
    onlyFavorites,
    favorites
  ]);

  function toggleFavorite(id: string | number) {
    const key = String(id);

    setFavorites((previous) =>
      previous.includes(key)
        ? previous.filter((item) => item !== key)
        : [...previous, key]
    );
  }

  function resetFilters() {
    setQuery("");
    setCategory("Todos");
    setOnlyAvailable(false);
  }

  return (
    <>
      <Header
        favoritesCount={favorites.length}
        onlyFavorites={onlyFavorites}
        onCatalog={() => {
          setOnlyFavorites(false);
          resetFilters();
        }}
        onFavorites={() => {
          setOnlyFavorites(true);
          resetFilters();
        }}
      />

      <Hero query={query} onSearch={setQuery} />

      <main className="catalog">
        <section className="stats">
          <div>
            <strong>{books.length}</strong>
            <span>Libros en el catálogo</span>
          </div>

          <div>
            <strong>{Math.max(categories.length - 1, 0)}</strong>
            <span>Categorías</span>
          </div>

          <div>
            <strong>
              {books.filter((book) => book.available).length}
            </strong>
            <span>Libros disponibles</span>
          </div>
        </section>

        <section className="catalog-heading">
          <div>
            <span className="eyebrow">NUESTRA COLECCIÓN</span>

            <h2>
              {onlyFavorites
                ? "Tus libros favoritos"
                : "Encuentra tu próxima lectura"}
            </h2>

            <p>
              Un espacio donde el conocimiento no tiene límites.
            </p>
          </div>

          <label className="availability-filter">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) =>
                setOnlyAvailable(e.target.checked)
              }
            />
            Solo disponibles
          </label>
        </section>

        <div className="filters">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="empty-state">
            Cargando catálogo...
          </div>
        ) : error ? (
          <div className="empty-state">
            <p>{error}</p>
            <button
              className="primary-button"
              onClick={() => {
                setError("");
                setLoading(true);
                setRetry((value) => value + 1);
              }}
            >
              Reintentar
            </button>
          </div>
        ) : (
          <>
            <p className="results-count">
              {filteredBooks.length} libros encontrados
            </p>

            {filteredBooks.length === 0 ? (
              <div className="empty-state">
                {onlyFavorites
                  ? <BookOpen size={48} />
                  : <SearchX size={48} />}

                <h3>No encontramos libros</h3>

                <p>
                  Prueba otra búsqueda o modifica los filtros.
                </p>

                <button
                  className="primary-button"
                  onClick={resetFilters}
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="book-grid">
                {filteredBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    favorite={favorites.includes(String(book.id))}
                    onFavorite={() => toggleFavorite(book.id)}
                    onDetails={() => setSelectedBook(book)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {selectedBook && (
        <BookDetails
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}

      <footer className="footer">
        <LibraryBig size={25} />

        <div>
          <strong>Vasconcelos · Biblioteca digital</strong>

          <p>
            Proyecto educativo independiente.
            No es el sitio oficial de la biblioteca.
          </p>
        </div>

        <span>
          {new Date().getFullYear()} · React & TypeScript
        </span>
      </footer>
    </>
  );
}