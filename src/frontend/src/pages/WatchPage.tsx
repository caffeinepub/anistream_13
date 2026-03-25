import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Download,
  Maximize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useGetEpisodesBySeries, useGetSeriesById } from "../hooks/useQueries";
import { SAMPLE_SERIES } from "../types";

export default function WatchPage() {
  const { seriesId, episodeId } = useParams({
    from: "/watch/$seriesId/$episodeId",
  });
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const { data: series } = useGetSeriesById(BigInt(seriesId));
  const { data: episodes, isLoading } = useGetEpisodesBySeries(
    BigInt(seriesId),
  );

  const displaySeries =
    series ?? SAMPLE_SERIES[Number(seriesId) % SAMPLE_SERIES.length];
  const episode = episodes?.find((e) => e.id.toString() === episodeId);
  const videoUrl = episode?.videoFile?.getDirectURL();

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const handleDownload = () => {
    if (!videoUrl) return;
    const a = document.createElement("a");
    a.href = videoUrl;
    a.download = `${displaySeries?.title ?? "episode"}-${episodeId}.mp4`;
    a.click();
  };

  return (
    <main className="flex-1 bg-black">
      {/* Video container */}
      <div
        className="relative w-full"
        style={{ background: "#000", aspectRatio: "16/9", maxHeight: "70vh" }}
      >
        {isLoading ? (
          <Skeleton
            className="w-full h-full"
            data-ocid="player.loading_state"
          />
        ) : videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            className="w-full h-full"
            onClick={togglePlay}
            onKeyDown={(e) => e.key === "Enter" && togglePlay()}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            muted={muted}
            data-ocid="player.canvas_target"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: "oklch(var(--surface))" }}
          >
            <div className="text-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: "oklch(var(--orange) / 0.15)" }}
              >
                <Play
                  size={32}
                  style={{ color: "oklch(var(--orange))" }}
                  fill="currentColor"
                />
              </div>
              <p
                className="text-sm"
                style={{ color: "oklch(var(--text-secondary))" }}
              >
                No video available for this episode
              </p>
            </div>
          </div>
        )}

        {/* Overlay controls */}
        {videoUrl && (
          <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-t from-black/80 via-transparent to-black/40">
            {/* Top bar */}
            <div className="flex items-center gap-3">
              <Link
                to="/anime/$id"
                params={{ id: seriesId }}
                data-ocid="player.link"
              >
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-white hover:bg-white/20 rounded-full"
                >
                  <ArrowLeft size={16} className="mr-1" />
                  Back
                </Button>
              </Link>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">
                  {displaySeries?.title}
                </p>
                {episode && (
                  <p className="text-white/70 text-xs">
                    S{episode.seasonNumber.toString()}E
                    {episode.episodeNumber.toString()} · {episode.title}
                  </p>
                )}
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="text-white hover:bg-white/20 rounded-full"
                onClick={handleDownload}
                data-ocid="player.button"
              >
                <Download size={16} className="mr-1" />
                Download
              </Button>
            </div>
            {/* Bottom controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors hover:bg-white/20"
                onClick={togglePlay}
                data-ocid="player.toggle"
              >
                {playing ? (
                  <Pause size={20} />
                ) : (
                  <Play size={20} fill="white" />
                )}
              </button>
              <button
                type="button"
                className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-colors hover:bg-white/20"
                onClick={() => setMuted(!muted)}
                data-ocid="player.toggle"
              >
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <div className="flex-1" />
              <button
                type="button"
                className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-colors hover:bg-white/20"
                onClick={() => videoRef.current?.requestFullscreen()}
                data-ocid="player.button"
              >
                <Maximize size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Info below player */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-foreground">
              {displaySeries?.title}
            </h1>
            {episode && (
              <p
                className="text-sm mt-1"
                style={{ color: "oklch(var(--text-secondary))" }}
              >
                Season {episode.seasonNumber.toString()}, Episode{" "}
                {episode.episodeNumber.toString()} · {episode.title}
              </p>
            )}
            {episode?.description && (
              <p
                className="text-sm mt-3 max-w-xl"
                style={{ color: "oklch(var(--text-dim))" }}
              >
                {episode.description}
              </p>
            )}
          </div>
          {videoUrl && (
            <Button
              onClick={handleDownload}
              variant="outline"
              className="flex-shrink-0 rounded-full"
              style={{ borderColor: "oklch(var(--border))" }}
              data-ocid="player.button"
            >
              <Download size={16} className="mr-2" />
              Download
            </Button>
          )}
        </div>

        {/* Episode list */}
        {episodes && episodes.length > 1 && (
          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 text-foreground">
              More Episodes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {episodes.map((ep, i) => (
                <Link
                  key={ep.id.toString()}
                  to="/watch/$seriesId/$episodeId"
                  params={{ seriesId, episodeId: ep.id.toString() }}
                  data-ocid={`player.item.${i + 1}`}
                >
                  <div
                    className="flex items-center gap-3 p-3 rounded-lg transition-colors hover:brightness-110 cursor-pointer"
                    style={{
                      background:
                        ep.id.toString() === episodeId
                          ? "oklch(var(--orange) / 0.15)"
                          : "oklch(var(--card))",
                      borderLeft:
                        ep.id.toString() === episodeId
                          ? "3px solid oklch(var(--orange))"
                          : "3px solid transparent",
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        background: "oklch(var(--surface))",
                        color:
                          ep.id.toString() === episodeId
                            ? "oklch(var(--orange))"
                            : "oklch(var(--text-secondary))",
                      }}
                    >
                      {i + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {ep.title}
                      </p>
                      <p
                        className="text-xs truncate"
                        style={{ color: "oklch(var(--text-dim))" }}
                      >
                        S{ep.seasonNumber.toString()}E
                        {ep.episodeNumber.toString()}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
