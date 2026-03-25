import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Download, Play, Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import AnimeCard from "../components/AnimeCard";
import GenreSidebar from "../components/GenreSidebar";
import { useGetAllSeries } from "../hooks/useQueries";
import type { AnimeGenre, AnimeSeriesWithId } from "../types";
import { GENRE_LABELS, SAMPLE_COVER_IMAGES, SAMPLE_SERIES } from "../types";

function HeroBanner({ featured }: { featured: AnimeSeriesWithId }) {
  const coverUrl = featured.coverImage
    ? featured.coverImage.getDirectURL()
    : SAMPLE_COVER_IMAGES[0];

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden mb-8"
      style={{ minHeight: 360 }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(/assets/generated/anime-hero-banner.dim_1200x600.jpg)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.11 0.02 255 / 0.95) 50%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-between h-full p-8 md:p-12">
        <div className="max-w-[520px]">
          <Badge
            className="mb-4 text-xs font-bold uppercase tracking-widest"
            style={{
              background: "oklch(var(--orange) / 0.2)",
              color: "oklch(var(--orange))",
              border: "none",
            }}
          >
            {GENRE_LABELS[featured.genre] ?? featured.genre} · Featured
          </Badge>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-3"
          >
            Start Your Adventure!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm leading-relaxed mb-6 max-w-md"
            style={{ color: "oklch(var(--text-secondary))" }}
          >
            {featured.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-3"
          >
            <Link to="/anime/$id" params={{ id: featured.id.toString() }}>
              <Button
                className="rounded-full px-6 font-semibold"
                style={{ background: "oklch(var(--orange))", color: "white" }}
                data-ocid="hero.primary_button"
              >
                <Play size={16} className="mr-2" fill="white" />
                Watch Now
              </Button>
            </Link>
            <Button
              variant="outline"
              className="rounded-full px-6 font-semibold"
              style={{
                borderColor: "oklch(var(--border))",
                color: "oklch(var(--foreground))",
                background: "oklch(var(--surface) / 0.6)",
              }}
              data-ocid="hero.secondary_button"
            >
              <Download size={16} className="mr-2" />
              Download
            </Button>
          </motion.div>
        </div>

        {/* Featured art */}
        <div className="hidden md:block relative flex-shrink-0">
          <img
            src={coverUrl}
            alt={featured.title}
            className="w-48 h-64 object-cover rounded-xl shadow-card"
            style={{ boxShadow: "0 0 40px oklch(var(--orange) / 0.3)" }}
          />
        </div>
      </div>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{ background: "oklch(var(--card))" }}
    >
      <Skeleton className="aspect-[2/3] w-full" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}

export default function HomePage() {
  const [selectedGenre, setSelectedGenre] = useState<AnimeGenre | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { data: allSeries, isLoading } = useGetAllSeries();

  // Use backend data or fall back to sample data
  const seriesList =
    allSeries && allSeries.length > 0 ? allSeries : SAMPLE_SERIES;
  const featured = seriesList[0];

  const filtered = useMemo(() => {
    let list = seriesList;
    if (selectedGenre) {
      list = list.filter((s) => s.genre === selectedGenre);
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q),
      );
    }
    return list;
  }, [seriesList, selectedGenre, searchTerm]);

  return (
    <main className="flex-1">
      <div className="max-w-[1400px] mx-auto px-4 py-6">
        {/* Hero */}
        {featured && <HeroBanner featured={featured} />}

        {/* Main layout: sidebar + grid */}
        <div className="flex gap-6">
          <GenreSidebar selected={selectedGenre} onSelect={setSelectedGenre} />

          <div className="flex-1 min-w-0">
            {/* Search + Section header */}
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="text-sm font-bold uppercase tracking-widest text-foreground flex-shrink-0">
                {selectedGenre
                  ? `${GENRE_LABELS[selectedGenre]} Anime`
                  : searchTerm
                    ? "Search Results"
                    : "New Episodes"}
              </h2>
              <div className="relative max-w-xs w-full">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "oklch(var(--text-dim))" }}
                />
                <Input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search series..."
                  className="pl-8 h-8 text-sm"
                  style={{
                    background: "oklch(var(--input))",
                    borderColor: "oklch(var(--border))",
                  }}
                  data-ocid="home.search_input"
                />
              </div>
            </div>

            {/* Grid */}
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <CardSkeleton key={String(i)} />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-20 rounded-xl"
                style={{ background: "oklch(var(--surface))" }}
                data-ocid="anime.empty_state"
              >
                <span className="text-4xl mb-4">🎌</span>
                <p className="font-semibold text-foreground">No anime found</p>
                <p
                  className="text-sm mt-1"
                  style={{ color: "oklch(var(--text-dim))" }}
                >
                  Try a different genre or search term
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filtered.map((series, i) => (
                  <AnimeCard
                    key={series.id.toString()}
                    series={series}
                    index={i}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
