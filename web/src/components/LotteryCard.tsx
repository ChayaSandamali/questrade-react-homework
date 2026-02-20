import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import RefreshIcon from "@mui/icons-material/Refresh";
import type { Lottery } from "../api/lottery";

interface LotteryCardProps {
  lottery: Lottery;
  isSelected?: boolean;
  onSelect?: () => void;
  onRefresh?: () => void;
}

const LotteryCard = ({ lottery, isSelected, onSelect, onRefresh }: LotteryCardProps) => {
  const isFinished = lottery.status === "finished";
  return (
    <Card
      variant="outlined"
      sx={{
        position: "relative",
        border: isSelected ? "2px solid #2196F3" : undefined,
        ...(isFinished && {
          opacity: 0.65,
          bgcolor: "action.hover",
          pointerEvents: "none",
        }),
      }}
    >
      {onRefresh && !isFinished && (
        <IconButton
          aria-label="Refresh lottery"
          onClick={(e) => {
            e.stopPropagation();
            onRefresh();
          }}
          size="small"
          sx={{ position: "absolute", top: 4, right: 4, zIndex: 1 }}
        >
          <RefreshIcon fontSize="small" />
        </IconButton>
      )}
      <CardActionArea
        onClick={onSelect}
        disabled={!onSelect || isFinished}
        sx={{ display: "block" }}
      >
        <CardContent sx={{ py: 1.5, px: 2, "&:last-child": { pb: 1.5 } }}>
          <Typography variant="subtitle1" component="h3" fontWeight={600} gutterBottom>
            {lottery.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            {lottery.prize}
          </Typography>
          <Typography variant="caption" color="text.secondary" component="p" noWrap title={lottery.id}>
            {lottery.id}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default LotteryCard;
