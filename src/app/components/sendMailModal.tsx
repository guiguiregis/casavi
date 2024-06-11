/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { Box, DialogContentText, Typography } from "@mui/material";
import axios from "axios";
import { HomeProps } from "../utils/interfaces";

// interface JoinWaitlistFormProps {
//   open: boolean;
//   handleClose: () => void;
//   sendMailModal: any;
//   locale: HomeProps["locale"];
// }

const SendMailModal: React.FC<HomeProps> = ({
  open,
  handleClose,
  joinPageProps,
  locale,
}) => {

  const [confirmationDialogOpen, setConfirmationDialogOpen] = useState(false);
  const handleSubmit = async (event: any) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
        // if (!validateMessage(data.message as string)) {
        //     return;
        // }
        const response = await axios.post("/api/sendEmail", {
            name: data.name,
            email: data.email,
            message: data.message,
            subject: "Casavi Custom Pricing Inquiry",
        });
        if (response.data.success) {
            setConfirmationDialogOpen(true);
        }
    } catch (error: any) {
      console.error(
        "There was an error sending the email:",
        error.response ? error.response.data : error.message
      );
      // Update the UI to show an error message
    }

    handleClose();
  };

  function validateMessage(message: string) {
    if (!message) return false; // Check for non-empty message
    if (message.length < 10) return false; // Check for minimum length
    if (message.length > 500) return false; // Check for maximum length

    // Define a regular expression that matches unwanted characters.
    // This example allows letters, numbers, spaces, and some punctuation.
    // Adjust the regular expression to fit your needs.
    const unwantedCharacters = /[^a-zA-Z0-9 .,!?()&'-]/;

    // Test the message for unwanted characters
    if (unwantedCharacters.test(message)) return false; // Invalid if there are unwanted characters

    return true; // If all checks pass, the message is valid
  }

  const handleConfirmationDialogClose = () => {
    setConfirmationDialogOpen(false);
  };

  return (
    <Box>
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth={true} // Use fullWidth for full-screen width adjustment
        maxWidth="xs" // Adjust maxWidth to 'xs', 'sm', 'md', 'lg', or 'xl'
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "16px", // Set the border-radius to your preference
          },
        }}
      >
        <DialogTitle
          sx={{
            borderBottom: "1px solid #cccccc",

            fontFamily: "Poppins",
            fontStyle: "normal",
            fontWeight: "medium",
            fontSize: "18px",
          }}
        >
          {locale === "es" ? joinPageProps?.sendEmail.title.es : joinPageProps?.sendEmail.title.en}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "medium",
                fontSize: "14px",
                color: "#84878E",
                mt: 2,
                mb: 1,
              }}
            >
              {locale === "es" ? joinPageProps?.sendEmail.name.es : joinPageProps?.sendEmail.name.en}
            </Typography>
            <TextField
              autoFocus
              hiddenLabel
              margin="dense"
              id="name"
              name="name"
              type="text"
              fullWidth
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
                fontSize: "14px",
                color: "#84878E",
                mt: 2,
                mb: 1,
              }}
            >
              {locale === "es" ? joinPageProps?.sendEmail.email.es : joinPageProps?.sendEmail.email.en}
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
                fontStyle: "normal",
                fontWeight: "medium",
                fontSize: "14px",
                color: "#84878E",
                mt: 2,
                mb: 1,
              }}
            >
              {locale === "es" ? joinPageProps?.sendEmail.message.es : joinPageProps?.sendEmail.message.en}
            </Typography>
            <TextField
              margin="dense"
              id="message"
              name="message"
              type="text"
              fullWidth
              multiline
              rows={8}
              error={false} // Set to true to show error state
              placeholder={locale === "es" ? joinPageProps?.sendEmail.placeHolder.es : joinPageProps?.sendEmail.placeHolder.en}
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
          </DialogContent>
          <DialogActions
            sx={{
              borderTop: "1px solid #cccccc",
              padding: "0",
            }}
          >
            <Button
              type="submit"
              fullWidth
              sx={{
                my: 3,
                mx: 3,
                height: "56px", // Smaller height on xs screens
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
              {locale === "es" ? joinPageProps?.sendEmail.send.es : joinPageProps?.sendEmail.send.en}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
      {/* Confirmation Dialog */}
      <Dialog
        open={confirmationDialogOpen}
        onClose={handleConfirmationDialogClose}
        fullWidth={true}
        maxWidth="xs"
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "16px",
            maxWidth: "238px",
            height: "184px",
          },
        }}
      >
        <DialogContent sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          pt: 2,
          pb:0
        }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src="/images/confirmation.svg"
              alt="Confirmation"
              width="46"
              height="46"
            />
          </Box>
          <Typography
            align="center"
            sx={{
              mt: 2,
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: "medium",
              fontSize: "12px",
              color: "#333333",
            }}
          >
            {locale === 'es' ? 'Tu mensaje ha sido enviado con éxito!' : 'Your message has been successfully sent!'}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleConfirmationDialogClose}
            fullWidth
            sx={{
              m: 1,
              height: "38px",
              fontSize: "12px",
              borderRadius: "8px",
              backgroundColor: "#F5F5F5",
              color: "#3B404A",
              fontFamily: "Poppins, sans-serif",
              fontWeight: "medium",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#F5F5F5aa",
              },
            }}
          >
            {locale === 'es' ? 'Regresar al inicio' : 'Back to Site'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SendMailModal;
