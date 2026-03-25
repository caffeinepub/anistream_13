import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Film, Loader2, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { useAddEpisode, useGetAllSeries } from "../hooks/useQueries";

export default function EpisodeFormPage() {
  const navigate = useNavigate();
  const { data: allSeries } = useGetAllSeries();

  const [selectedSeriesId, setSelectedSeriesId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [season, setSeason] = useState("1");
  const [episodeNum, setEpisodeNum] = useState("1");
  const [duration, setDuration] = useState(""); // in minutes
  const [releaseDate, setReleaseDate] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const addEpisode = useAddEpisode();

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setVideoFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !selectedSeriesId) {
      toast.error("Title and series are required");
      return;
    }

    let videoBlob: ExternalBlob | undefined;
    if (videoFile) {
      const bytes = new Uint8Array(await videoFile.arrayBuffer());
      videoBlob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setUploadProgress(pct),
      );
    }

    const releaseDateMs = releaseDate
      ? BigInt(new Date(releaseDate).getTime()) * 1_000_000n
      : BigInt(Date.now()) * 1_000_000n;

    try {
      await addEpisode.mutateAsync({
        title: title.trim(),
        description: description.trim(),
        seriesId: BigInt(selectedSeriesId),
        seasonNumber: BigInt(season),
        episodeNumber: BigInt(episodeNum),
        duration: BigInt(Math.round(Number(duration || "24") * 60)),
        releaseDate: releaseDateMs,
        videoFile: videoBlob,
      });
      toast.success("Episode added!");
      navigate({ to: "/admin" });
    } catch {
      toast.error("Failed to add episode");
    }
  };

  return (
    <main className="flex-1 max-w-2xl mx-auto px-4 py-8">
      <Link
        to="/admin"
        className="inline-flex items-center gap-2 mb-6 text-sm hover:text-foreground transition-colors"
        style={{ color: "oklch(var(--text-secondary))" }}
        data-ocid="form.link"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      <div
        className="rounded-2xl p-6"
        style={{ background: "oklch(var(--surface))" }}
      >
        <h1 className="text-xl font-bold text-foreground mb-6">
          Add New Episode
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Series selector */}
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">
              Series *
            </Label>
            <Select
              value={selectedSeriesId}
              onValueChange={setSelectedSeriesId}
            >
              <SelectTrigger
                style={{
                  background: "oklch(var(--input))",
                  borderColor: "oklch(var(--border))",
                }}
                data-ocid="form.select"
              >
                <SelectValue placeholder="Select a series..." />
              </SelectTrigger>
              <SelectContent
                style={{
                  background: "oklch(var(--popover))",
                  borderColor: "oklch(var(--border))",
                }}
              >
                {allSeries?.map((s) => (
                  <SelectItem key={s.id.toString()} value={s.id.toString()}>
                    {s.title}
                  </SelectItem>
                )) ?? (
                  <SelectItem value="" disabled>
                    No series available
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Title */}
          <div>
            <Label
              htmlFor="ep-title"
              className="text-sm font-medium text-foreground mb-2 block"
            >
              Episode Title *
            </Label>
            <Input
              id="ep-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. The Beginning"
              required
              style={{
                background: "oklch(var(--input))",
                borderColor: "oklch(var(--border))",
              }}
              data-ocid="form.input"
            />
          </div>

          {/* Description */}
          <div>
            <Label
              htmlFor="ep-desc"
              className="text-sm font-medium text-foreground mb-2 block"
            >
              Description
            </Label>
            <Textarea
              id="ep-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Episode summary..."
              rows={3}
              style={{
                background: "oklch(var(--input))",
                borderColor: "oklch(var(--border))",
              }}
              data-ocid="form.textarea"
            />
          </div>

          {/* Season + Episode + Duration row */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label
                htmlFor="season"
                className="text-sm font-medium text-foreground mb-2 block"
              >
                Season
              </Label>
              <Input
                id="season"
                type="number"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                min="1"
                style={{
                  background: "oklch(var(--input))",
                  borderColor: "oklch(var(--border))",
                }}
                data-ocid="form.input"
              />
            </div>
            <div>
              <Label
                htmlFor="ep-num"
                className="text-sm font-medium text-foreground mb-2 block"
              >
                Episode #
              </Label>
              <Input
                id="ep-num"
                type="number"
                value={episodeNum}
                onChange={(e) => setEpisodeNum(e.target.value)}
                min="1"
                style={{
                  background: "oklch(var(--input))",
                  borderColor: "oklch(var(--border))",
                }}
                data-ocid="form.input"
              />
            </div>
            <div>
              <Label
                htmlFor="duration"
                className="text-sm font-medium text-foreground mb-2 block"
              >
                Duration (min)
              </Label>
              <Input
                id="duration"
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="24"
                min="1"
                style={{
                  background: "oklch(var(--input))",
                  borderColor: "oklch(var(--border))",
                }}
                data-ocid="form.input"
              />
            </div>
          </div>

          {/* Release Date */}
          <div>
            <Label
              htmlFor="release-date"
              className="text-sm font-medium text-foreground mb-2 block"
            >
              Release Date
            </Label>
            <Input
              id="release-date"
              type="date"
              value={releaseDate}
              onChange={(e) => setReleaseDate(e.target.value)}
              style={{
                background: "oklch(var(--input))",
                borderColor: "oklch(var(--border))",
              }}
              data-ocid="form.input"
            />
          </div>

          {/* Video upload */}
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">
              Video File
            </Label>
            <button
              type="button"
              className="border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-orange w-full"
              style={{
                borderColor: videoFile
                  ? "oklch(var(--orange))"
                  : "oklch(var(--border))",
                background: "oklch(var(--card))",
              }}
              onClick={() => videoInputRef.current?.click()}
              data-ocid="form.dropzone"
            >
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleVideoChange}
              />
              <Film
                size={28}
                className="mx-auto mb-2"
                style={{
                  color: videoFile
                    ? "oklch(var(--orange))"
                    : "oklch(var(--text-dim))",
                }}
              />
              {videoFile ? (
                <p
                  className="text-sm font-medium"
                  style={{ color: "oklch(var(--orange))" }}
                >
                  {videoFile.name}
                </p>
              ) : (
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Click to upload video
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "oklch(var(--text-dim))" }}
                  >
                    MP4, MKV, AVI supported
                  </p>
                </div>
              )}
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="mt-3">
                  <Progress value={uploadProgress} className="h-1.5" />
                  <p
                    className="text-xs mt-1"
                    style={{ color: "oklch(var(--text-dim))" }}
                  >
                    {uploadProgress}% uploaded
                  </p>
                </div>
              )}
            </button>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              disabled={addEpisode.isPending}
              className="flex-1 rounded-full font-semibold"
              style={{ background: "oklch(var(--orange))", color: "white" }}
              data-ocid="form.submit_button"
            >
              {addEpisode.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {addEpisode.isPending ? "Uploading..." : "Add Episode"}
            </Button>
            <Link to="/admin">
              <Button
                type="button"
                variant="outline"
                className="rounded-full"
                style={{ borderColor: "oklch(var(--border))" }}
                data-ocid="form.cancel_button"
              >
                Cancel
              </Button>
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
