import { useEffect, useMemo, useState } from "react";
import { BookOpen, SearchX, LibraryBig } from "lucide-react";

import { getAuthErrorMessage, getStoredAccessToken } from "../services/authService";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BookCard from "./components/BookCard";
import BookDetails from "./components/BookDetails";

import { getBooks } from "./services/bookService";
import {
  addFavoriteBook,
  getFavoriteBooks,
  removeFavoriteBook
} from "./services/favoriteBookService";
import type { Book } from "./types";
import { normalize } from "./utils/catalogUtils";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");

  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [favoriteIdsByBookId, setFavoriteIdsByBookId] =
    useState<Record<string, string>>({});
  const [favoritesLoading, setFavoritesLoading] = useState(true);
  const [favoritesError, setFavoritesError] = useState("");
  const [favoriteBusyId, setFavoriteBusyId] = useState<string | null>(null);

  const [selectedBook, setSelectedBook] =
    useState<Book | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [favoritesRetry, setFavoritesRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getBooks(controller.signal)
      .then(setBooks)
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(getAuthErrorMessage(err));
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
    const controller = new AbortController();
    setFavoritesLoading(true);
    setFavoritesError("");

    const loadFavoriteBooks = async () => {
      try {
        const accessToken = getStoredAccessToken();
        const favoriteBooks = await getFavoriteBooks(accessToken, controller.signal);
        if (!controller.signal.aborted) {
          const favorites: Record<string, string> = {};
          favoriteBooks.forEach((favorite) => {
            if (favorite.estatus && favorite.idBooks !== null) {
              favorites[String(favorite.idBooks)] = String(favorite.idFavoriteBooks);
            }
          });
          setFavoriteIdsByBookId(favorites);
        }
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setFavoritesError(getAuthErrorMessage(loadError));
        }
      } finally {
        if (!controller.signal.aborted) {
          setFavoritesLoading(false);
        }
      }
    };

    void loadFavoriteBooks();
    return () => controller.abort();
  }, [favoritesRetry]);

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
        Object.hasOwn(favoriteIdsByBookId, String(book.id));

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
    favoriteIdsByBookId
  ]);

  async function toggleFavorite(id: string | number) {
    const key = String(id);
    setFavoriteBusyId(key);
    setFavoritesError("");

    try {
      const accessToken = getStoredAccessToken();
      const favoriteId = favoriteIdsByBookId[key];
      if (favoriteId) {
        await removeFavoriteBook(favoriteId, accessToken);
        setFavoriteIdsByBookId((previous) => {
          const next = { ...previous };
          delete next[key];
          return next;
        });
      } else {
        const favorite = await addFavoriteBook(key, accessToken);
        setFavoriteIdsByBookId((previous) => ({
          ...previous,
          [key]: String(favorite.idFavoriteBooks)
        }));
      }
    } catch (favoriteError) {
      setFavoritesError(getAuthErrorMessage(favoriteError));
    } finally {
      setFavoriteBusyId(null);
    }
  }

  function resetFilters() {
    setQuery("");
    setCategory("Todos");
    setOnlyAvailable(false);
  }

  return (
    <>
      <Header
        favoritesCount={Object.keys(favoriteIdsByBookId).length}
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
        {favoritesError && (
          <div className="empty-state" role="alert">
            <p>{favoritesError}</p>
            <button
              className="primary-button"
              onClick={() => setFavoritesRetry((value) => value + 1)}
            >
              Reintentar favoritos
            </button>
          </div>
        )}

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
                    favorite={Object.hasOwn(favoriteIdsByBookId, String(book.id))}
                    favoriteDisabled={favoritesLoading || favoriteBusyId !== null}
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