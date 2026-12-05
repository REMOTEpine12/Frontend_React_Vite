import { BookOpen, Heart, LibraryBig } from "lucide-react";

interface Props {
  favoritesCount: number;
  onlyFavorites: boolean;
  onCatalog: () => void;
  onFavorites: () => void;
}

export default function Header({
  favoritesCount,
  onlyFavorites,
  onCatalog,
  onFavorites
}: Props) {
  return (
    <header className="header">
      <button className="brand" onClick={onCatalog}>
        <LibraryBig size={34} />
        <div>
          <strong>VASCONCELOS</strong>
          <span>Biblioteca digital</span>
        </div>
      </button>

      <nav>
        <button
          className={!onlyFavorites ? "nav-active" : ""}
          onClick={onCatalog}
        >
          <BookOpen size={18} />
          Catálogo
        </button>

        <button
          className={onlyFavorites ? "nav-active" : ""}
          onClick={onFavorites}
        >
          <Heart size={18} />
          Favoritos ({favoritesCount})
        </button>
      </nav>
    </header>
  );
}