import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Episode {
    title: string;
    duration: bigint;
    description: string;
    seriesId: bigint;
    videoFile?: ExternalBlob;
    seasonNumber: bigint;
    episodeNumber: bigint;
    releaseDate: Time;
}
export type Time = bigint;
export interface AnimeSeries {
    status: SeriesStatus;
    title: string;
    year: bigint;
    description: string;
    coverImage?: ExternalBlob;
    genre: AnimeGenre;
}
export interface UserProfile {
    username: string;
}
export enum AnimeGenre {
    action = "action",
    thriller = "thriller",
    adventure = "adventure",
    scienceFiction = "scienceFiction",
    comedy = "comedy",
    horror = "horror",
    drama = "drama",
    romance = "romance",
    fantasy = "fantasy"
}
export enum SeriesStatus {
    upcoming = "upcoming",
    completed = "completed",
    ongoing = "ongoing"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addEpisode(episodeInput: Episode): Promise<bigint>;
    addSeries(seriesInput: AnimeSeries): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteEpisode(id: bigint): Promise<void>;
    deleteSeries(id: bigint): Promise<void>;
    getAllSeries(): Promise<Array<AnimeSeries>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCoverImage(id: bigint): Promise<ExternalBlob | null>;
    getEpisodesBySeries(seriesId: bigint): Promise<Array<Episode>>;
    getMovieVideos(id: bigint): Promise<ExternalBlob | null>;
    getSeriesById(id: bigint): Promise<AnimeSeries | null>;
    getUploadStats(): Promise<{
        totalSeries: bigint;
        totalStorageUsed: bigint;
        totalEpisodes: bigint;
    }>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchSeriesByGenre(genre: AnimeGenre): Promise<Array<AnimeSeries>>;
    searchSeriesByTitle(searchTerm: string): Promise<Array<AnimeSeries>>;
    updateEpisode(id: bigint, episodeInput: Episode): Promise<void>;
    updateSeries(id: bigint, seriesInput: AnimeSeries): Promise<void>;
    uploadCoverImage(image: ExternalBlob): Promise<bigint>;
    uploadMovieVideos(video: ExternalBlob): Promise<bigint>;
}
