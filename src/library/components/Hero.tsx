import { Search, Sparkles } from "lucide-react";

interface Props {
  query: string;
  onSearch: (value: string) => void;
}

export default function Hero({ query, onSearch }: Props) {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">
          <Sparkles size={15} />
          UN ESPACIO PARA LA CURIOSIDAD
        </span>

        <h1>
          Cada libro, un universo
          <br />
          <em>por descubrir.</em>
        </h1>

        <p>
          Explora historias, encuentra nuevas ideas
          y descubre tu próxima lectura.
        </p>

        <div className="search-box">
          <Search size={24} />

          <input
            type="search"
            aria-label="Buscar libros"
            placeholder="Busca por título, autor o ISBN..."
            value={query}
            onChange={(e) => onSearch(e.target.value)}
          />

          <span className="search-label">
            Buscar
          </span>
        </div>
      </div>
    </section>
  );
}