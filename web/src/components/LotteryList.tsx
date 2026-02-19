import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import CasinoIcon from "@mui/icons-material/Casino";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import { useEffect, useState, useCallback } from "react";
import { fetchLotteries, type Lottery } from "../api/lottery";
import LotteryCard from "./LotteryCard";

interface LotteryListProps {
  refreshTrigger?: number;
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
}

const LotteryList = ({
  refreshTrigger = 0,
  selectedIds,
  onToggleSelect,
}: LotteryListProps) => {
  const [lotteries, setLotteries] = useState<Lottery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [internalTrigger, setInternalTrigger] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLotteries();
      setLotteries(data ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load lotteries");
      setLotteries([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshTrigger, internalTrigger]);

  const handleRefresh = useCallback(() => {
    setInternalTrigger((t) => t + 1);
  }, []);

  return (
    <Box sx={{ px: 2, py: 3, maxWidth: 1200, mx: "auto" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          mb: 3,
        }}
      >
        <Typography variant="h4" component="h1">
          Lotteries
        </Typography>
        <CasinoIcon sx={{ fontSize: 32 }} />
      </Box>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Typography color="error" sx={{ py: 2 }}>
          {error}
        </Typography>
      )}

      {!loading && !error && lotteries.length > 0 && (
        <Grid container spacing={2} justifyContent="center">
          {lotteries.map((lottery) => (
            <Grid size={{ xs: 12, sm: 4 }} key={lottery.id}>
              <LotteryCard
                lottery={lottery}
                isSelected={
                  lottery.status !== "finished" && selectedIds.has(lottery.id)
                }
                onSelect={
                  lottery.status === "finished"
                    ? undefined
                    : () => onToggleSelect(lottery.id)
                }
                onRefresh={handleRefresh}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {!loading && !error && lotteries.length === 0 && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: 8,
            gap: 2,
          }}
        >
          <SentimentDissatisfiedIcon
            sx={{ fontSize: 64, color: "text.secondary" }}
          />
          <Typography variant="h6">There are no lotteries currently</Typography>
        </Box>
      )}
    </Box>
  );
};

export default LotteryList;
