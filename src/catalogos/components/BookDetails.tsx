import { useEffect, useRef } from "react";
import { MapPin, X, BookOpen } from "lucide-react";
import type { Book } from "../types";

interface Props {
  book: Book;
  onClose: () => void;
}

export default function BookDetails({ book, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();

    return () => {
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="book-dialog"
      onCancel={onClose}
      aria-labelledby="book-detail-title"
    >
      <button
        className="close-button"
        onClick={onClose}
        aria-label="Cerrar detalles"
      >
        <X size={24} />
      </button>

      <div className="detail-icon">
        <BookOpen size={32} />
      </div>

      <span className="eyebrow">{book.category}</span>

      <h2 id="book-detail-title">{book.title}</h2>

      <p className="detail-author">{book.author}</p>

      <p>{book.description}</p>

      <div className="detail-metadata">
        <div>
          <small>Año de publicación</small>
          <strong>{book.year}</strong>
        </div>

        <div>
          <small>ISBN</small>
          <strong>{book.isbn}</strong>
        </div>

        <div>
          <small>Disponibilidad</small>
          <strong>
            {book.available ? "Disponible" : "No disponible"}
          </strong>
        </div>
      </div>

      <div className="location-box">
        <MapPin size={22} />
        <div>
          <small>Ubicación en el catálogo</small>
          <strong>{book.location}</strong>
        </div>
      </div>

      <button className="primary-button" onClick={onClose}>
        Volver al catálogo
      </button>
    </dialog>
  );
}