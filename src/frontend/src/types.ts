import type {
  AnimeGenre,
  AnimeSeries,
  Episode,
  SeriesStatus,
} from "./backend.d";
export type { AnimeSeries, Episode, AnimeGenre, SeriesStatus };

export interface AnimeSeriesWithId extends AnimeSeries {
  id: bigint;
}

export interface EpisodeWithId extends Episode {
  id: bigint;
}

export const GENRE_LABELS: Record<string, string> = {
  action: "Action",
  thriller: "Thriller",
  adventure: "Adventure",
  scienceFiction: "Sci-Fi",
  comedy: "Comedy",
  horror: "Horror",
  drama: "Drama",
  romance: "Romance",
  fantasy: "Fantasy",
};

export const STATUS_LABELS: Record<string, string> = {
  upcoming: "Upcoming",
  completed: "Completed",
  ongoing: "Ongoing",
};

export const STATUS_COLORS: Record<string, string> = {
  upcoming: "text-blue-400 bg-blue-400/10",
  completed: "text-green-400 bg-green-400/10",
  ongoing: "text-orange-400 bg-orange-400/10",
};

export const SAMPLE_SERIES: AnimeSeriesWithId[] = [
  {
    id: 0n,
    title: "Dragon Realm Chronicles",
    description:
      "An epic fantasy saga where a young warrior discovers their destiny is intertwined with the fate of dragons. Battles, betrayals, and breathtaking magic await.",
    genre: "fantasy" as AnimeGenre,
    status: "ongoing" as SeriesStatus,
    year: 2024n,
    coverImage: undefined,
  },
  {
    id: 1n,
    title: "Mecha Uprising",
    description:
      "In a dystopian future, humanity's last hope lies with a ragtag team of pilots who must master ancient mecha technology to repel an alien invasion.",
    genre: "scienceFiction" as AnimeGenre,
    status: "ongoing" as SeriesStatus,
    year: 2024n,
    coverImage: undefined,
  },
  {
    id: 2n,
    title: "Sakura Memories",
    description:
      "A heartwarming romance set against the backdrop of cherry blossom season, following two childhood friends as they navigate love, loss, and second chances.",
    genre: "romance" as AnimeGenre,
    status: "completed" as SeriesStatus,
    year: 2023n,
    coverImage: undefined,
  },
  {
    id: 3n,
    title: "Shadow Mansion",
    description:
      "A terrifying supernatural horror series where a paranormal investigator uncovers dark secrets within an ancient estate haunted by vengeful spirits.",
    genre: "horror" as AnimeGenre,
    status: "completed" as SeriesStatus,
    year: 2023n,
    coverImage: undefined,
  },
  {
    id: 4n,
    title: "The Lost Expedition",
    description:
      "Five friends embark on a journey through an enchanted forest, uncovering mysteries that challenge the boundaries between worlds.",
    genre: "adventure" as AnimeGenre,
    status: "ongoing" as SeriesStatus,
    year: 2024n,
    coverImage: undefined,
  },
  {
    id: 5n,
    title: "Café au Lait",
    description:
      "Laugh out loud with the quirky staff and regulars of Tokyo's most chaotic coffee shop, where every day is an adventure in absurdity.",
    genre: "comedy" as AnimeGenre,
    status: "upcoming" as SeriesStatus,
    year: 2025n,
    coverImage: undefined,
  },
];

export const SAMPLE_COVER_IMAGES: Record<number, string> = {
  0: "/assets/generated/anime-cover-1.dim_400x560.jpg",
  1: "/assets/generated/anime-cover-2.dim_400x560.jpg",
  2: "/assets/generated/anime-cover-3.dim_400x560.jpg",
  3: "/assets/generated/anime-cover-4.dim_400x560.jpg",
  4: "/assets/generated/anime-cover-5.dim_400x560.jpg",
  5: "/assets/generated/anime-cover-6.dim_400x560.jpg",
};
