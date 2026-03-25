import {
  Compass,
  Cpu,
  Drama,
  Ghost,
  Heart,
  Laugh,
  LayoutGrid,
  Sparkles,
  Sword,
  Zap,
} from "lucide-react";
import type { AnimeGenre } from "../types";
import { GENRE_LABELS } from "../types";

const GENRE_ICONS: Record<string, React.ElementType> = {
  action: Sword,
  thriller: Zap,
  adventure: Compass,
  scienceFiction: Cpu,
  comedy: Laugh,
  horror: Ghost,
  drama: Drama,
  romance: Heart,
  fantasy: Sparkles,
};

interface GenreSidebarProps {
  selected: AnimeGenre | null;
  onSelect: (genre: AnimeGenre | null) => void;
}

export default function GenreSidebar({
  selected,
  onSelect,
}: GenreSidebarProps) {
  const genres = Object.keys(GENRE_LABELS) as AnimeGenre[];

  return (
    <aside
      className="hidden lg:flex flex-col w-48 flex-shrink-0 rounded-xl p-3 h-fit sticky top-24"
      style={{ background: "oklch(var(--surface))" }}
    >
      <h3
        className="text-xs font-bold uppercase tracking-widest mb-3 px-2"
        style={{ color: "oklch(var(--text-dim))" }}
      >
        Genres
      </h3>

      <button
        type="button"
        onClick={() => onSelect(null)}
        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium w-full transition-colors ${
          selected === null ? "text-foreground" : ""
        }`}
        style={{
          background:
            selected === null ? "oklch(var(--orange) / 0.15)" : "transparent",
          color:
            selected === null
              ? "oklch(var(--orange))"
              : "oklch(var(--text-secondary))",
        }}
        data-ocid="genre.tab"
      >
        <LayoutGrid size={16} />
        <span>All Genres</span>
      </button>

      {genres.map((genre) => {
        const Icon = GENRE_ICONS[genre] ?? Sparkles;
        const isActive = selected === genre;
        return (
          <button
            type="button"
            key={genre}
            onClick={() => onSelect(genre)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium w-full transition-colors"
            style={{
              background: isActive
                ? "oklch(var(--orange) / 0.15)"
                : "transparent",
              color: isActive
                ? "oklch(var(--orange))"
                : "oklch(var(--text-secondary))",
            }}
            data-ocid="genre.tab"
          >
            <Icon size={16} />
            <span>{GENRE_LABELS[genre]}</span>
          </button>
        );
      })}
    </aside>
  );
}
