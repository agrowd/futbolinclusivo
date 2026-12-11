"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useAndarLiveData(initialData = null, pollIntervalMs = 60000) {
  const [liveData, setLiveData] = useState(initialData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const lastFetchRef = useRef(initialData ? Date.now() : 0);

  const refreshNow = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setIsRefreshing(true);
    try {
      const res = await fetch(`/api/live-data?t=${Date.now()}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json && json.totals) {
        setLiveData(json);
        setError(null);
        lastFetchRef.current = Date.now();
      }
    } catch (err) {
      setError(err?.message || "Error al actualizar");
    } finally {
      if (!silent) setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (!initialData) {
      refreshNow({ silent: false });
    }

    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      refreshNow({ silent: true });
    }, pollIntervalMs);

    const handleVisibility = () => {
      if (typeof document !== "undefined" && !document.hidden) {
        if (Date.now() - lastFetchRef.current >= pollIntervalMs) {
          refreshNow({ silent: true });
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [initialData, pollIntervalMs, refreshNow]);

  return { liveData, isRefreshing, error, refreshNow };
}
