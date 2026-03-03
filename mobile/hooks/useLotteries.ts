import { useState, useCallback, useMemo, useEffect } from 'react';
import { fetchLotteries, type Lottery } from '../api/lottery';

export const useLotteries = (refreshTrigger = 0) => {
  const [lotteries, setLotteries] = useState<Lottery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLotteries();
      setLotteries(data ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load lotteries');
      setLotteries([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshTrigger]);

  const filteredLotteries = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return lotteries;
    return lotteries.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        (l.prize && l.prize.toLowerCase().includes(q)) ||
        (l.id && l.id.toLowerCase().includes(q)),
    );
  }, [lotteries, filter]);

  const refresh = useCallback(() => {
    load();
  }, [load]);

  return {
    lotteries,
    loading,
    error,
    filter,
    setFilter,
    filteredLotteries,
    load,
    refresh,
  };
};
