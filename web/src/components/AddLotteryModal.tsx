import { saveLottery } from "../api/lottery";
import LoadingButton from "@mui/lab/LoadingButton";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Form, Formik } from "formik";
import * as yup from "yup";

interface AddLotteryModalProps {
  open: boolean;
  onClose: () => void;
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

const lotterySchema = yup.object({
  lotteryName: yup
    .string()
    .required("Lottery name is required")
    .min(4, "name must be at least 4 characters")
    .trim(),
  lotteryPrize: yup
    .string()
    .required("Lottery prize is required")
    .min(4, "prize must be at least 4 characters")
    .trim(),
});

const AddLotteryModal = ({
  open,
  onClose,
  onSuccess,
}: AddLotteryModalProps) => {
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
          Add a new lottery
        </Typography>
        <Formik
          initialValues={{ lotteryName: "", lotteryPrize: "" }}
          validationSchema={lotterySchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              await saveLottery(values);
              onSuccess?.("New lottery created");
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
                name="lotteryName"
                label="Lottery name"
                variant="standard"
                fullWidth
                margin="normal"
                value={values.lotteryName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.lotteryName && Boolean(errors.lotteryName)}
                helperText={touched.lotteryName && errors.lotteryName}
              />
              <TextField
                name="lotteryPrize"
                label="Lottery prize"
                variant="standard"
                fullWidth
                margin="normal"
                value={values.lotteryPrize}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.lotteryPrize && Boolean(errors.lotteryPrize)}
                helperText={touched.lotteryPrize && errors.lotteryPrize}
              />
              <LoadingButton
                type="submit"
                variant="contained"
                disabled={!isValid || !dirty}
                loading={isSubmitting}
                sx={{ mt: 2 }}
              >
                ADD
              </LoadingButton>
            </Form>
          )}
        </Formik>
      </Box>
    </Modal>
  );
};

export default AddLotteryModal;
