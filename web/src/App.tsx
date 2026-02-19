import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import "./App.css";
import AddIcon from "@mui/icons-material/Add";
import { useCallback, useState } from "react";
import AddLotteryModal from "./components/AddLotteryModal";
import LotteryList from "./components/LotteryList";
import RegisterLotteryModal from "./components/RegisterLotteryModal";

function App() {
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openRegisterModal, setOpenRegisterModal] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [listRefreshTrigger, setListRefreshTrigger] = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleToggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleAddSuccess = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
    setListRefreshTrigger((t) => t + 1);
  };

  const handleRegisterSuccess = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
    setSelectedIds(new Set());
    setListRefreshTrigger((t) => t + 1);
  };

  const handleSnackbarClose = () => setSnackbarOpen(false);

  const hasSelection = selectedIds.size > 0;

  return (
    <div className="lottery-container">
      <LotteryList
        refreshTrigger={listRefreshTrigger}
        selectedIds={selectedIds}
        onToggleSelect={handleToggleSelect}
      />
      <div className="lottery-fab-group">
        <Button
          className="register-button"
          variant="contained"
          disabled={!hasSelection}
          onClick={() => setOpenRegisterModal(true)}
        >
          REGISTER
        </Button>
        <Button
          className="add-lottery-button"
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenAddModal(true)}
        >
          ADD LOTTERY
        </Button>
      </div>
      <AddLotteryModal
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
        onSuccess={handleAddSuccess}
      />
      <RegisterLotteryModal
        open={openRegisterModal}
        onClose={() => setOpenRegisterModal(false)}
        selectedLotteryIds={Array.from(selectedIds)}
        onSuccess={handleRegisterSuccess}
      />
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        message={snackbarMessage}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      />
    </div>
  );
}

export default App
