import React, { useState } from "react";
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Button,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import axios from "axios";

interface JoinWaitlistFormProps {
  open: boolean;
  handleClickOpen: () => void;
  handleClose: () => void;
}

const JoinWaitlistForm: React.FC<JoinWaitlistFormProps> = ({
  open,
  handleClickOpen,
  handleClose,
}) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleSubmit = async (event:any) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = {
      name: formData.get('name'),
      lastName: formData.get('lastname'),
      email: formData.get('email'),
      agency: formData.get('agency')
    };
    try {
      await axios.post("/api/klaviyoWishList", {
        name: data.name,
        lastName: data.lastName,
        email: data.email,
        companyName: data.agency,
      }).then((response) => {
        console.log(response);
        setSnackbarOpen(true);
      });
    } catch (e) {
      
      console.log(e);
    }
    handleClose();
  };

  const handleSnackbarClose = (event: any, reason: string) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth={true} // Use fullWidth for full-screen width adjustment
        maxWidth="sm" // Adjust maxWidth to 'xs', 'sm', 'md', 'lg', or 'xl'
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "16px", // Set the border-radius to your preference
          },
        }}
      >
        <DialogTitle
          sx={{
            borderBottom: "1px solid #cccccc",
            px: 0,
            mx: 4,
            fontFamily: "Poppins",
            fontStyle: "normal",
            fontWeight: "medium",
            fontSize: "24px",
          }}
        >
          Join Our Waitlist
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "medium",
                fontSize: "16px",
                color: "#180D39",
                mt: 2,
                mb: 1,
              }}
            >
              Name
            </Typography>
            <TextField
              autoFocus
              hiddenLabel
              id="name"
              name="name"
              type="text"
              fullWidth
              required
              error={false} // Set to true to show error state
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#EFEFF2", // Custom border color
                    borderWidth: "1px", // Custom border width
                    borderRadius: "8px", // Custom border radius
                  },
                  "&:hover fieldset": {
                    borderColor: "#8771D1", // Color on hover
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1", // Color when the TextField is focused
                  },
                },
                // Apply custom styles for the input text color, label color, etc., if needed
                "& .MuiInputLabel-root": {
                  color: "#a9a9a9", // Custom color for the label
                },
                "& .MuiOutlinedInput-input": {
                  color: "#333333", // Custom color for the input text
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#F2CC8F", // Custom color for the label when focused
                },
              }}
            />
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "medium",
                fontSize: "16px",
                color: "#180D39",
                mt: 2,
                mb: 1,
              }}
            >
              Last Name
            </Typography>
            <TextField
              autoFocus
              hiddenLabel
              id="lastname"
              name="lastname"
              type="text"
              fullWidth
              required
              error={false} // Set to true to show error state
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#EFEFF2", // Custom border color
                    borderWidth: "1px", // Custom border width
                    borderRadius: "8px", // Custom border radius
                  },
                  "&:hover fieldset": {
                    borderColor: "#8771D1", // Color on hover
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1", // Color when the TextField is focused
                  },
                },
                // Apply custom styles for the input text color, label color, etc., if needed
                "& .MuiInputLabel-root": {
                  color: "#a9a9a9", // Custom color for the label
                },
                "& .MuiOutlinedInput-input": {
                  color: "#333333", // Custom color for the input text
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#F2CC8F", // Custom color for the label when focused
                },
              }}
            />
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "medium",
                fontSize: "16px",
                color: "#180D39",
                mt: 2,
                mb: 1,
              }}
            >
              Email
            </Typography>
            <TextField
              margin="dense"
              hiddenLabel
              id="email"
              name="email"
              type="email"
              fullWidth
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#EFEFF2", // Custom border color
                    borderWidth: "1px", // Custom border width
                    borderRadius: "8px", // Custom border radius
                  },
                  "&:hover fieldset": {
                    borderColor: "#8771D1", // Color on hover
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1", // Color when the TextField is focused
                  },
                },
                // Apply custom styles for the input text color, label color, etc., if needed
                "& .MuiInputLabel-root": {
                  color: "#a9a9a9", // Custom color for the label
                },
                "& .MuiOutlinedInput-input": {
                  color: "#333333", // Custom color for the input text
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#F2CC8F", // Custom color for the label when focused
                },
              }}
            />
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontWeight: "semibold",
                fontSize: "16px",
                color: "#180D39",
                mt: 2,
                mb: 1,
              }}
            >
              Company Name
            </Typography>
            <TextField
              hiddenLabel
              margin="dense"
              id="agency"
              name="agency"
              type="text"
              fullWidth
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#EFEFF2", // Custom border color
                    borderWidth: "1px", // Custom border width
                    borderRadius: "8px", // Custom border radius
                  },
                  "&:hover fieldset": {
                    borderColor: "#8771D1", // Color on hover
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1", // Color when the TextField is focused
                  },
                },
                // Apply custom styles for the input text color, label color, etc., if needed
                "& .MuiInputLabel-root": {
                  color: "#a9a9a9", // Custom color for the label
                },
                "& .MuiOutlinedInput-input": {
                  color: "#333333", // Custom color for the input text
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#F2CC8F", // Custom color for the label when focused
                },
              }}
            />
            <Button
              type="submit"
              fullWidth
              sx={{
                mt: 2,
                height: { xs: "36px", sm: "48px" }, // Smaller height on xs screens
                fontSize: { xs: "0.75rem", sm: "1rem" }, // Smaller font size on xs screens
                borderRadius: "8px",
                backgroundColor: "#8771D1",
                color: "white",
                fontFamily: "Poppins, sans-serif",
                textTransform: "none",
                fontWeight: "medium",
                "&:hover": {
                  backgroundColor: "#7651aa",
                },
              }}
            >
              Submit
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert
          onClose={() => handleSnackbarClose}
          severity="success"
          sx={{ width: "100%" }}
        >
          Submitted successfully!
        </Alert>
      </Snackbar>
    </>
  );
};

export default JoinWaitlistForm;
