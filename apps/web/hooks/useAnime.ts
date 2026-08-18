import React, { useEffect, useState } from 'react';
import { animeAPI } from '@/lib/api/shikimori';
import type { AnimeCard } from '@/types/anime';

export function usePopularAnime(limit: number = 20, page: number = 1) {
  const [data, setData] = useState<AnimeCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await animeAPI.getPopular(limit, page);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [limit, page]);

  return { data, loading, error };
}

export function useAnimeSearch(query: string, params?: any) {
  const [data, setData] = useState<AnimeCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query) {
      setData([]);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await animeAPI.searchAnime(query, params);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query, params]);

  return { data, loading, error };
}

export function useAnimeById(id: number) {
  const [data, setData] = useState<AnimeCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await animeAPI.getAnimeById(id);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return { data, loading, error };
}
