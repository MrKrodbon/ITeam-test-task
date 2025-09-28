const CACHE_KEY = "jobSearchCache";

interface CacheEntry {
  [query: string]: {
    data: any;
    timestamp: number;
  };
}

export function getCachedJobs(query: string): any[] | null {
  const cache = JSON.parse(
    localStorage.getItem(CACHE_KEY) || "{}"
  ) as CacheEntry;

  const entry = cache[query];

  if (!entry) return null;

  const isExpired = Date.now() - entry.timestamp > 24 * 60 * 60 * 1000;

  if (isExpired) return null;

  return entry.data;
}

export function setCachedJobs(query: string, data: any[]) {
  const cache = JSON.parse(
    localStorage.getItem(CACHE_KEY) || "{}"
  ) as CacheEntry;

  cache[query] = { data, timestamp: Date.now() };
  localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
}
