import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalBlob } from "../backend";
import type { AnimeGenre, AnimeSeries, Episode } from "../backend.d";
import type { AnimeSeriesWithId, EpisodeWithId } from "../types";
import { useActor } from "./useActor";

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllSeries() {
  const { actor, isFetching } = useActor();
  return useQuery<AnimeSeriesWithId[]>({
    queryKey: ["allSeries"],
    queryFn: async () => {
      if (!actor) return [];
      const series = await actor.getAllSeries();
      return series.map((s, i) => ({ ...s, id: BigInt(i) }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetSeriesById(id: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<AnimeSeriesWithId | null>({
    queryKey: ["series", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const series = await actor.getSeriesById(id);
      if (!series) return null;
      return { ...series, id };
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useSearchSeriesByGenre(genre: AnimeGenre | null) {
  const { actor, isFetching } = useActor();
  return useQuery<AnimeSeriesWithId[]>({
    queryKey: ["seriesByGenre", genre],
    queryFn: async () => {
      if (!actor || !genre) return [];
      const series = await actor.searchSeriesByGenre(genre);
      return series.map((s, i) => ({ ...s, id: BigInt(i) }));
    },
    enabled: !!actor && !isFetching && !!genre,
  });
}

export function useSearchSeriesByTitle(term: string) {
  const { actor, isFetching } = useActor();
  return useQuery<AnimeSeriesWithId[]>({
    queryKey: ["searchSeries", term],
    queryFn: async () => {
      if (!actor || !term.trim()) return [];
      const series = await actor.searchSeriesByTitle(term);
      return series.map((s, i) => ({ ...s, id: BigInt(i) }));
    },
    enabled: !!actor && !isFetching && term.trim().length > 0,
  });
}

export function useGetEpisodesBySeries(seriesId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<EpisodeWithId[]>({
    queryKey: ["episodes", seriesId?.toString()],
    queryFn: async () => {
      if (!actor || seriesId === null) return [];
      const eps = await actor.getEpisodesBySeries(seriesId);
      return eps.map((e, i) => ({ ...e, id: BigInt(i) }));
    },
    enabled: !!actor && !isFetching && seriesId !== null,
  });
}

export function useGetUploadStats() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["uploadStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getUploadStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddSeries() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (series: AnimeSeries) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addSeries(series as any);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["allSeries"] }),
  });
}

export function useUpdateSeries() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, series }: { id: bigint; series: AnimeSeries }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateSeries(id, series as any);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["allSeries"] }),
  });
}

export function useDeleteSeries() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteSeries(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["allSeries"] }),
  });
}

export function useAddEpisode() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (episode: Episode) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addEpisode(episode as any);
    },
    onSuccess: (_, ep) =>
      qc.invalidateQueries({ queryKey: ["episodes", ep.seriesId.toString()] }),
  });
}

export function useUpdateEpisode() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, episode }: { id: bigint; episode: Episode }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateEpisode(id, episode as any);
    },
    onSuccess: (_, { episode }) =>
      qc.invalidateQueries({
        queryKey: ["episodes", episode.seriesId.toString()],
      }),
  });
}

export function useDeleteEpisode() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id }: { id: bigint; seriesId: bigint }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteEpisode(id);
    },
    onSuccess: (_, { seriesId }) =>
      qc.invalidateQueries({ queryKey: ["episodes", seriesId.toString()] }),
  });
}

export function useUploadCoverImage() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (file: File) => {
      if (!actor) throw new Error("Actor not available");
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes);
      return actor.uploadCoverImage(blob as any);
    },
  });
}

export function useUploadVideoFile() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      file,
      onProgress,
    }: {
      file: File;
      onProgress?: (pct: number) => void;
    }) => {
      if (!actor) throw new Error("Actor not available");
      const bytes = new Uint8Array(await file.arrayBuffer());
      let blob = ExternalBlob.fromBytes(bytes);
      if (onProgress) blob = blob.withUploadProgress(onProgress);
      return actor.uploadMovieVideos(blob as any);
    },
  });
}
