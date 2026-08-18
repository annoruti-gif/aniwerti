import axios from 'axios';
import type { AnimeCard, AnimeResponse } from '@/types/anime';

const SHIKIMORI_API = process.env.NEXT_PUBLIC_SHIKIMORI_API || 'https://shikimori.me/api';

const apiClient = axios.create({
  baseURL: SHIKIMORI_API,
  headers: {
    'User-Agent': 'ANIWERTI/1.0',
  },
});

export const animeAPI = {
  // Get popular anime
  async getPopular(limit: number = 20, page: number = 1): Promise<AnimeCard[]> {
    try {
      const response = await apiClient.get('/animes', {
        params: {
          order: 'popularity',
          limit,
          page,
          status: 'ongoing',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching popular anime:', error);
      return [];
    }
  },

  // Get anime by ID
  async getAnimeById(id: number): Promise<AnimeCard | null> {
    try {
      const response = await apiClient.get(`/animes/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching anime ${id}:`, error);
      return null;
    }
  },

  // Search anime
  async searchAnime(query: string, params?: any): Promise<AnimeCard[]> {
    try {
      const response = await apiClient.get('/animes', {
        params: {
          search: query,
          limit: 20,
          ...params,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error searching anime:', error);
      return [];
    }
  },

  // Get genres
  async getGenres(): Promise<any[]> {
    try {
      const response = await apiClient.get('/genres');
      return response.data;
    } catch (error) {
      console.error('Error fetching genres:', error);
      return [];
    }
  },

  // Get schedule
  async getSchedule(): Promise<any[]> {
    try {
      const response = await apiClient.get('/calendar');
      return response.data;
    } catch (error) {
      console.error('Error fetching schedule:', error);
      return [];
    }
  },

  // Get anime with filters
  async getAnimeFiltered(filters: {
    status?: string;
    genres?: number[];
    year?: number;
    type?: string;
    order?: string;
    limit?: number;
    page?: number;
  }): Promise<AnimeCard[]> {
    try {
      const response = await apiClient.get('/animes', {
        params: {
          limit: 20,
          page: 1,
          ...filters,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching filtered anime:', error);
      return [];
    }
  },
};
