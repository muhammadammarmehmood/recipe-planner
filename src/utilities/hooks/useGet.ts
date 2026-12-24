// src/hooks/useGet.ts
import axios from 'axios';
import { useEffect, useState } from 'react';

interface Result<T> {
  url: string; // which request this result belongs to
  data: T | null;
  error: string | null;
}

export function useGet<T>(url: string) {
  const [result, setResult] = useState<Result<T> | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    // setState only happens asynchronously, after the response arrives
    axios
      .get<T>(url, { signal: controller.signal })
      .then((res) => setResult({ url, data: res.data, error: null }))
      .catch((err) => {
        if (!axios.isCancel(err)) {
          setResult({ url, data: null, error: 'Could not load data.' });
        }
      });

    return () => controller.abort();
  }, [url]);

  // A result only counts if it belongs to the current url.
  // Otherwise we're still waiting (first load, or url just changed).
  const current = result?.url === url ? result : null;

  return {
    data: current?.data ?? null,
    error: current?.error ?? null,
    loading: current === null,
  };
}