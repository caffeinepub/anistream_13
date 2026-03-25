import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Image, Loader2, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { AnimeGenre, SeriesStatus } from "../backend.d";
import {
  useAddSeries,
  useGetSeriesById,
  useUpdateSeries,
} from "../hooks/useQueries";
import { GENRE_LABELS, STATUS_LABELS } from "../types";

export default function SeriesFormPage() {
  const params = useParams({ strict: false }) as { id?: string };
  const isEdit = !!params.id;
  const seriesId = params.id ? BigInt(params.id) : null;
  const navigate = useNavigate();

  const { data: existing } = useGetSeriesById(seriesId);

  const [title, setTitle] = useState(existing?.title ?? "");
  const [description, setDescription] = useState(existing?.description ?? "");
  const [genre, setGenre] = useState<AnimeGenre>(
    existing?.genre ?? AnimeGenre.action,
  );
  const [year, setYear] = useState(
    existing?.year.toString() ?? new Date().getFullYear().toString(),
  );
  const [status, setStatus] = useState<SeriesStatus>(
    existing?.status ?? SeriesStatus.upcoming,
  );
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(
    existing?.coverImage ? existing.coverImage.getDirectURL() : null,
  );
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addSeries = useAddSeries();
  const updateSeries = useUpdateSeries();
  const isPending = addSeries.isPending || updateSeries.isPending;

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverFile(file);
    const url = URL.createObjectURL(file);
    setCoverPreview(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    let coverImage: ExternalBlob | undefined;
    if (coverFile) {
      const bytes = new Uint8Array(await coverFile.arrayBuffer());
      coverImage = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setUploadProgress(pct),
      );
    } else if (existing?.coverImage) {
      coverImage = existing.coverImage as any;
    }

    const seriesData = {
      title: title.trim(),
      description: description.trim(),
      genre,
      year: BigInt(year),
      status,
      coverImage,
    };

    try {
      if (isEdit && seriesId !== null) {
        await updateSeries.mutateAsync({ id: seriesId, series: seriesData });
        toast.success("Series updated!");
      } else {
        await addSeries.mutateAsync(seriesData);
        toast.success("Series added!");
      }
      navigate({ to: "/admin" });
    } catch {
      toast.error("Failed to save series");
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
          {isEdit ? "Edit Series" : "Add New Series"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Cover image upload */}
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">
              Cover Image
            </Label>
            <div className="flex gap-4 items-start">
              <button
                type="button"
                className="w-28 h-40 rounded-xl overflow-hidden flex items-center justify-center cursor-pointer border-2 border-dashed transition-colors hover:border-orange p-0"
                style={{
                  borderColor: coverPreview
                    ? "transparent"
                    : "oklch(var(--border))",
                  background: "oklch(var(--card))",
                }}
                onClick={() => fileInputRef.current?.click()}
                data-ocid="form.dropzone"
              >
                {coverPreview ? (
                  <img
                    src={coverPreview}
                    alt="Cover"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-3">
                    <Image
                      size={24}
                      className="mx-auto mb-2"
                      style={{ color: "oklch(var(--text-dim))" }}
                    />
                    <p
                      className="text-xs"
                      style={{ color: "oklch(var(--text-dim))" }}
                    >
                      Click to upload
                    </p>
                  </div>
                )}
              </button>
              <div className="flex-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleCoverChange}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-full"
                  style={{ borderColor: "oklch(var(--border))" }}
                  data-ocid="form.upload_button"
                >
                  <Upload size={14} className="mr-2" />
                  Choose Image
                </Button>
                {coverFile && (
                  <p
                    className="text-xs mt-2"
                    style={{ color: "oklch(var(--text-dim))" }}
                  >
                    {coverFile.name}
                  </p>
                )}
                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="mt-2">
                    <div
                      className="h-1.5 rounded-full overflow-hidden"
                      style={{ background: "oklch(var(--border))" }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${uploadProgress}%`,
                          background: "oklch(var(--orange))",
                        }}
                      />
                    </div>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "oklch(var(--text-dim))" }}
                    >
                      {uploadProgress}%
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Title */}
          <div>
            <Label
              htmlFor="title"
              className="text-sm font-medium text-foreground mb-2 block"
            >
              Title *
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter series title"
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
              htmlFor="description"
              className="text-sm font-medium text-foreground mb-2 block"
            >
              Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Series description..."
              rows={3}
              style={{
                background: "oklch(var(--input))",
                borderColor: "oklch(var(--border))",
              }}
              data-ocid="form.textarea"
            />
          </div>

          {/* Genre + Year row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-foreground mb-2 block">
                Genre
              </Label>
              <Select
                value={genre}
                onValueChange={(v) => setGenre(v as AnimeGenre)}
              >
                <SelectTrigger
                  style={{
                    background: "oklch(var(--input))",
                    borderColor: "oklch(var(--border))",
                  }}
                  data-ocid="form.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  style={{
                    background: "oklch(var(--popover))",
                    borderColor: "oklch(var(--border))",
                  }}
                >
                  {Object.values(AnimeGenre).map((g) => (
                    <SelectItem key={g} value={g}>
                      {GENRE_LABELS[g] ?? g}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label
                htmlFor="year"
                className="text-sm font-medium text-foreground mb-2 block"
              >
                Year
              </Label>
              <Input
                id="year"
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                min="1990"
                max="2030"
                style={{
                  background: "oklch(var(--input))",
                  borderColor: "oklch(var(--border))",
                }}
                data-ocid="form.input"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">
              Status
            </Label>
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as SeriesStatus)}
            >
              <SelectTrigger
                style={{
                  background: "oklch(var(--input))",
                  borderColor: "oklch(var(--border))",
                }}
                data-ocid="form.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent
                style={{
                  background: "oklch(var(--popover))",
                  borderColor: "oklch(var(--border))",
                }}
              >
                {Object.values(SeriesStatus).map((s) => (
                  <SelectItem key={s} value={s}>
                    {STATUS_LABELS[s] ?? s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1 rounded-full font-semibold"
              style={{ background: "oklch(var(--orange))", color: "white" }}
              data-ocid="form.submit_button"
            >
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {isPending
                ? "Saving..."
                : isEdit
                  ? "Update Series"
                  : "Add Series"}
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
