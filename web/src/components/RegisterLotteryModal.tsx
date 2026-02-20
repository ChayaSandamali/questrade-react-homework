import { registerForLottery } from "../api/lottery";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Form, Formik } from "formik";
import * as yup from "yup";

interface RegisterLotteryModalProps {
  open: boolean;
  onClose: () => void;
  selectedLotteryIds: string[];
  onSuccess?: (message: string) => void;
}

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 320,
  maxWidth: "90vw",
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
  p: 3,
};

const registerSchema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters")
    .trim(),
});

const RegisterLotteryModal = ({
  open,
  onClose,
  selectedLotteryIds,
  onSuccess,
}: RegisterLotteryModalProps) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      slotProps={{
        backdrop: {
          sx: { bgcolor: "rgba(0,0,0,0.5)" },
        },
      }}
    >
      <Box sx={modalStyle}>
        <Typography variant="h6" component="h2" gutterBottom>
          Register for a lottery
        </Typography>
        <Formik
          initialValues={{ name: "" }}
          validationSchema={registerSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              for (const lotteryId of selectedLotteryIds) {
                await registerForLottery(lotteryId, values.name);
              }
              onSuccess?.("Registered to lotteries");
              onClose();
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({
            errors,
            touched,
            values,
            handleChange,
            handleBlur,
            isValid,
            dirty,
            isSubmitting,
          }) => (
            <Form>
              <TextField
                id="register-name"
                name="name"
                label="Enter your name"
                placeholder="Enter your name"
                variant="standard"
                fullWidth
                margin="normal"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name && Boolean(errors.name)}
                helperText={touched.name && errors.name}
              />
              <LoadingButton
                type="submit"
                variant="contained"
                disabled={!isValid || !dirty}
                loading={isSubmitting}
                sx={{ mt: 2 }}
              >
                REGISTER
              </LoadingButton>
            </Form>
          )}
        </Formik>
      </Box>
    </Modal>
  );
};

export default RegisterLotteryModal;
