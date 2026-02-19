import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import "./App.css";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";
import AddLotteryModal from "./components/AddLotteryModal";

function App() {
  const [openModal, setOpenModal] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleOpen = () => setOpenModal(true);
  const handleClose = () => setOpenModal(false);

  const handleSuccess = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => setSnackbarOpen(false);

  return (
    <div className="lottery-container">
      <Button
        className="add-lottery-button"
        variant="contained"
        startIcon={<AddIcon />}
        onClick={handleOpen}
      >
        Add Lottery
      </Button>
      <AddLotteryModal
        open={openModal}
        onClose={handleClose}
        onSuccess={handleSuccess}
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
