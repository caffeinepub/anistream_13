import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Download, Play, Star, Tv } from "lucide-react";
import { motion } from "motion/react";
import { useGetEpisodesBySeries, useGetSeriesById } from "../hooks/useQueries";
import {
  GENRE_LABELS,
  SAMPLE_COVER_IMAGES,
  SAMPLE_SERIES,
  STATUS_COLORS,
  STATUS_LABELS,
} from "../types";

function formatDuration(seconds: bigint): string {
  const mins = Number(seconds) / 60;
  if (mins < 60) return `${Math.round(mins)}m`;
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  return `${h}h ${m}m`;
}

export default function AnimeDetailPage() {
  const { id } = useParams({ from: "/anime/$id" });
  const seriesId = BigInt(id);

  const { data: series, isLoading: seriesLoading } = useGetSeriesById(seriesId);
  const { data: episodes, isLoading: epsLoading } =
    useGetEpisodesBySeries(seriesId);

  // Fallback to sample
  const displaySeries =
    series ?? SAMPLE_SERIES[Number(id) % SAMPLE_SERIES.length];
  const coverUrl = displaySeries?.coverImage
    ? displaySeries.coverImage.getDirectURL()
    : SAMPLE_COVER_IMAGES[Number(id) % 6];

  if (seriesLoading) {
    return (
      <main className="flex-1 max-w-[1400px] mx-auto px-4 py-8">
        <Skeleton className="h-8 w-40 mb-6" />
        <div className="flex gap-8">
          <Skeleton className="w-64 h-96 rounded-xl flex-shrink-0" />
          <div className="flex-1 space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </main>
    );
  }

  if (!displaySeries) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold">Series not found</p>
          <Link to="/">
            <Button className="mt-4">Back to Browse</Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1">
      {/* Backdrop */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={coverUrl}
          alt={displaySeries.title}
          className="w-full h-full object-cover object-top"
          style={{ filter: "blur(2px) brightness(0.3)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 30%, oklch(var(--background)) 100%)",
          }}
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 -mt-32 relative z-10 pb-12">
        {/* Back */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-6 text-sm hover:text-foreground transition-colors"
          style={{ color: "oklch(var(--text-secondary))" }}
          data-ocid="detail.link"
        >
          <ArrowLeft size={16} />
          Back to Browse
        </Link>

        {/* Hero info */}
        <div className="flex gap-6 md:gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-shrink-0"
          >
            <img
              src={coverUrl}
              alt={displaySeries.title}
              className="w-40 md:w-56 rounded-xl shadow-card object-cover"
              style={{ aspectRatio: "2/3" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 pt-8"
          >
            <div className="flex items-center gap-2 mb-3">
              <Badge
                style={{
                  background: "oklch(var(--orange) / 0.15)",
                  color: "oklch(var(--orange))",
                  border: "none",
                }}
              >
                {GENRE_LABELS[displaySeries.genre] ?? displaySeries.genre}
              </Badge>
              <Badge
                className={STATUS_COLORS[displaySeries.status] ?? ""}
                style={{ border: "none" }}
              >
                {STATUS_LABELS[displaySeries.status] ?? displaySeries.status}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              {displaySeries.title}
            </h1>
            <div
              className="flex items-center gap-4 mb-4 text-sm"
              style={{ color: "oklch(var(--text-secondary))" }}
            >
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {displaySeries.year.toString()}
              </span>
              <span className="flex items-center gap-1">
                <Star size={14} style={{ color: "oklch(var(--star))" }} />
                8.5
              </span>
              <span className="flex items-center gap-1">
                <Tv size={14} />
                {episodes?.length ?? 0} Episodes
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-xl"
              style={{ color: "oklch(var(--text-secondary))" }}
            >
              {displaySeries.description}
            </p>

            <div className="flex gap-3 mt-6">
              {episodes && episodes.length > 0 ? (
                <Link
                  to="/watch/$seriesId/$episodeId"
                  params={{
                    seriesId: id,
                    episodeId: episodes[0].id.toString(),
                  }}
                >
                  <Button
                    className="rounded-full px-6 font-semibold"
                    style={{
                      background: "oklch(var(--orange))",
                      color: "white",
                    }}
                    data-ocid="detail.primary_button"
                  >
                    <Play size={16} className="mr-2" fill="white" /> Watch
                    Episode 1
                  </Button>
                </Link>
              ) : (
                <Button
                  className="rounded-full px-6 font-semibold"
                  style={{ background: "oklch(var(--orange))", color: "white" }}
                  data-ocid="detail.primary_button"
                >
                  <Play size={16} className="mr-2" fill="white" /> Watch Now
                </Button>
              )}
              <Button
                variant="outline"
                className="rounded-full px-6 font-semibold"
                style={{ borderColor: "oklch(var(--border))" }}
                data-ocid="detail.secondary_button"
              >
                <Download size={16} className="mr-2" /> Download All
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Episode List */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-4 text-foreground">
            Episodes
          </h2>
          <Separator
            className="mb-4"
            style={{ background: "oklch(var(--border))" }}
          />

          {epsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={String(i)} className="h-16 w-full rounded-lg" />
              ))}
            </div>
          ) : !episodes || episodes.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 rounded-xl"
              style={{ background: "oklch(var(--surface))" }}
              data-ocid="episodes.empty_state"
            >
              <span className="text-3xl mb-3">📺</span>
              <p className="font-semibold text-foreground">No episodes yet</p>
              <p
                className="text-sm mt-1"
                style={{ color: "oklch(var(--text-dim))" }}
              >
                Check back soon for new episodes
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {episodes.map((ep, i) => (
                <motion.div
                  key={ep.id.toString()}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-xl transition-colors hover:brightness-110"
                  style={{ background: "oklch(var(--card))" }}
                  data-ocid={`episodes.item.${i + 1}`}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{
                      background: "oklch(var(--orange) / 0.15)",
                      color: "oklch(var(--orange))",
                    }}
                  >
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">
                      S{ep.seasonNumber.toString()}E
                      {ep.episodeNumber.toString()} · {ep.title}
                    </p>
                    <p
                      className="text-xs mt-0.5 truncate"
                      style={{ color: "oklch(var(--text-dim))" }}
                    >
                      {ep.description} · {formatDuration(ep.duration)}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Link
                      to="/watch/$seriesId/$episodeId"
                      params={{ seriesId: id, episodeId: ep.id.toString() }}
                    >
                      <Button
                        size="sm"
                        className="rounded-full text-xs px-3"
                        style={{
                          background: "oklch(var(--orange))",
                          color: "white",
                        }}
                        data-ocid={`episodes.primary_button.${i + 1}`}
                      >
                        <Play size={12} className="mr-1" fill="white" /> WATCH
                      </Button>
                    </Link>
                    {ep.videoFile && (
                      <a
                        href={ep.videoFile.getDirectURL()}
                        download
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-full text-xs px-3"
                          style={{ borderColor: "oklch(var(--border))" }}
                          data-ocid={`episodes.secondary_button.${i + 1}`}
                        >
                          <Download size={12} className="mr-1" /> DL
                        </Button>
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
