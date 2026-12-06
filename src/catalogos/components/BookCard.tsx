import { useState } from "react";
import { BookOpen, Heart, ArrowUpRight } from "lucide-react";
import type { Book } from "../types";

interface Props {
  book: Book;
  favorite: boolean;
  favoriteDisabled: boolean;
  onFavorite: () => void;
  onDetails: () => void;
}

export default function BookCard({
  book,
  favorite,
  favoriteDisabled,
  onFavorite,
  onDetails
}: Props) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="book-card">
      <div className="cover-container">
        <span className="category-tag">
          {book.category}
        </span>

        <button
          className={`favorite-button ${favorite ? "selected" : ""}`}
          onClick={onFavorite}
          aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
          aria-pressed={favorite}
          disabled={favoriteDisabled}
        >
          <Heart
            size={20}
            fill={favorite ? "currentColor" : "none"}
          />
        </button>

        {imageError || !book.cover ? (
          <div className="cover-placeholder">
            <BookOpen size={48} />
            <span>{book.title}</span>
          </div>
        ) : (
          <img
            src={book.cover}
            alt={`Portada de ${book.title}`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      <div className="book-info">
        <span className="book-year">{book.year}</span>

        <h3>{book.title}</h3>

        <p>{book.author}</p>

        <div className="book-footer">
          <span
            className={
              book.available
                ? "availability available"
                : "availability unavailable"
            }
          >
            {book.available ? "Disponible" : "No disponible"}
          </span>

          <button
            className="details-button"
            onClick={onDetails}
          >
            Ver libro
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}