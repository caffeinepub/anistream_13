import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { Download, Play, Star } from "lucide-react";
import { motion } from "motion/react";
import type { AnimeSeriesWithId } from "../types";
import {
  GENRE_LABELS,
  SAMPLE_COVER_IMAGES,
  STATUS_COLORS,
  STATUS_LABELS,
} from "../types";

interface AnimeCardProps {
  series: AnimeSeriesWithId;
  index?: number;
  episodeCount?: number;
}

export default function AnimeCard({
  series,
  index = 0,
  episodeCount = 0,
}: AnimeCardProps) {
  const coverUrl = series.coverImage
    ? series.coverImage.getDirectURL()
    : (SAMPLE_COVER_IMAGES[index % 6] ?? SAMPLE_COVER_IMAGES[0]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="group relative rounded-lg overflow-hidden cursor-pointer"
      style={{ background: "oklch(var(--card))" }}
      data-ocid={`anime.item.${index + 1}`}
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={coverUrl}
          alt={series.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Rating badge */}
        <div
          className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
          style={{
            background: "oklch(var(--surface))",
            color: "oklch(var(--star))",
          }}
        >
          <Star size={10} fill="currentColor" />
          <span>{(8 + (index % 2) * 0.5).toFixed(1)}</span>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link
            to="/anime/$id"
            params={{ id: series.id.toString() }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-transform hover:scale-105"
              style={{ background: "oklch(var(--orange))", color: "white" }}
              data-ocid={`anime.primary_button.${index + 1}`}
            >
              <Play size={12} fill="white" />
              WATCH
            </button>
          </Link>
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-transform hover:scale-105"
            style={{
              borderColor: "oklch(var(--border))",
              color: "white",
              background: "rgba(0,0,0,0.5)",
            }}
            data-ocid={`anime.secondary_button.${index + 1}`}
          >
            <Download size={12} />
            SAVE
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <Link to="/anime/$id" params={{ id: series.id.toString() }}>
          <h3
            className="font-semibold text-sm text-foreground truncate hover:text-orange transition-colors"
            style={{ "--tw-text-opacity": "1" } as any}
          >
            {series.title}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-xs" style={{ color: "oklch(var(--text-dim))" }}>
            {GENRE_LABELS[series.genre] ?? series.genre}
          </span>
          <div className="flex items-center gap-1">
            <span
              className={`text-xs px-1.5 py-0.5 rounded ${STATUS_COLORS[series.status] ?? ""}`}
            >
              {STATUS_LABELS[series.status] ?? series.status}
            </span>
          </div>
        </div>
        {episodeCount > 0 && (
          <p
            className="text-xs mt-1"
            style={{ color: "oklch(var(--text-dim))" }}
          >
            {episodeCount} Episode{episodeCount !== 1 ? "s" : ""}
          </p>
        )}
      </div>
    </motion.div>
  );
}
