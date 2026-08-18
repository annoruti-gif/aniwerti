export interface AnimeCard {
  id: number;
  title: string;
  titleEn?: string;
  titleRu?: string;
  poster?: {
    originalUrl: string;
  };
  rating: number;
  year: number;
  genres: Genre[];
  episodes: number;
  status: string;
  ageRating?: string;
  studiosUrl?: string[];
}

export interface Genre {
  id: number;
  name: string;
}

export interface AnimeResponse {
  data: AnimeCard[];
  pagination?: {
    totalCount: number;
    pageCount: number;
    currentPage: number;
  };
}
