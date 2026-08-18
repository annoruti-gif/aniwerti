// IndexedDB helper for caching and storing user data

const DB_NAME = 'ANIWERTI';
const DB_VERSION = 1;

interface BookmarkData {
  shikimoriId: number;
  title: string;
  titleEn?: string;
  poster?: string;
  currentEpisode: number;
  currentTime: number; // seconds
  lastWatched: string; // ISO date
  addedAt: string; // ISO date
}

interface WatchHistoryData {
  shikimoriId: number;
  title: string;
  episode: number;
  timestamp: number; // seconds
  watchedAt: string; // ISO date
}

interface UserSettingsData {
  theme: 'dark' | 'light' | 'system';
  videoQuality: '360p' | '480p' | '720p' | '1080p' | 'auto';
  playbackSpeed: number;
  skipOpening: boolean;
  skipEnding: boolean;
  autoNextEpisode: boolean;
  rememberPosition: boolean;
  language: 'ru' | 'en' | 'ua';
  fontSize: 'small' | 'normal' | 'large';
}

let db: IDBDatabase | null = null;

function getDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (db) return resolve(db);

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;

      // Create bookmarks store
      if (!database.objectStoreNames.contains('bookmarks')) {
        database.createObjectStore('bookmarks', { keyPath: 'shikimoriId' });
      }

      // Create watch history store
      if (!database.objectStoreNames.contains('watchHistory')) {
        database.createObjectStore('watchHistory', { keyPath: 'id', autoIncrement: true });
      }

      // Create settings store
      if (!database.objectStoreNames.contains('userSettings')) {
        database.createObjectStore('userSettings', { keyPath: 'id' });
      }
    };
  });
}

export const storage = {
  // Bookmarks
  async addBookmark(bookmark: BookmarkData): Promise<void> {
    const database = await getDB();
    const tx = database.transaction('bookmarks', 'readwrite');
    const store = tx.objectStore('bookmarks');
    return new Promise((resolve, reject) => {
      const request = store.put(bookmark);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  async getBookmarks(): Promise<BookmarkData[]> {
    const database = await getDB();
    const tx = database.transaction('bookmarks', 'readonly');
    const store = tx.objectStore('bookmarks');
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  async removeBookmark(shikimoriId: number): Promise<void> {
    const database = await getDB();
    const tx = database.transaction('bookmarks', 'readwrite');
    const store = tx.objectStore('bookmarks');
    return new Promise((resolve, reject) => {
      const request = store.delete(shikimoriId);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  // Watch History
  async addToHistory(entry: WatchHistoryData): Promise<void> {
    const database = await getDB();
    const tx = database.transaction('watchHistory', 'readwrite');
    const store = tx.objectStore('watchHistory');
    return new Promise((resolve, reject) => {
      const request = store.add(entry);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  async getWatchHistory(): Promise<WatchHistoryData[]> {
    const database = await getDB();
    const tx = database.transaction('watchHistory', 'readonly');
    const store = tx.objectStore('watchHistory');
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  async clearWatchHistory(): Promise<void> {
    const database = await getDB();
    const tx = database.transaction('watchHistory', 'readwrite');
    const store = tx.objectStore('watchHistory');
    return new Promise((resolve, reject) => {
      const request = store.clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  // Settings
  async saveSettings(settings: UserSettingsData): Promise<void> {
    const database = await getDB();
    const tx = database.transaction('userSettings', 'readwrite');
    const store = tx.objectStore('userSettings');
    return new Promise((resolve, reject) => {
      const request = store.put({ id: 'user-settings', ...settings });
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  async getSettings(): Promise<UserSettingsData | null> {
    const database = await getDB();
    const tx = database.transaction('userSettings', 'readonly');
    const store = tx.objectStore('userSettings');
    return new Promise((resolve, reject) => {
      const request = store.get('user-settings');
      request.onsuccess = () => {
        const result = request.result;
        if (result) {
          const { id, ...settings } = result;
          resolve(settings);
        } else {
          resolve(null);
        }
      };
      request.onerror = () => reject(request.error);
    });
  },
};
