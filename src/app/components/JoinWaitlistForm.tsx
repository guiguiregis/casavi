/* eslint-disable @next/next/no-img-element */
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
  DialogActions,
} from "@mui/material";
import axios from "axios";
import { HomeProps } from "../utils/interfaces";


interface JoinWaitlistFormProps {
  open: boolean;
  handleClickOpen: () => void;
  handleClose: () => void;
  waitlistForm: any
  locale: HomeProps["locale"];
}

const JoinWaitlistForm: React.FC<HomeProps> = ({
  open,
  handleClose,
  joinPageProps,
  locale,
}) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [confirmationDialogOpen, setConfirmationDialogOpen] = useState(false);

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = {
      name: formData.get("name"),
      lastName: formData.get("lastname"),
      email: formData.get("email"),
      agency: formData.get("agency"),
    };
    try {
      await axios
        .post("/api/klaviyoWishList", {
          name: data.name,
          lastName: data.lastName,
          email: data.email,
          companyName: data.agency,
        })
        .then((response) => {
          setConfirmationDialogOpen(true);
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

  const handleConfirmationDialogClose = () => {
    setConfirmationDialogOpen(false);
  };

  return (
    <>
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
            display: "flex",
            justifyContent: "center",
          }}
        >
          {locale === "es" ? joinPageProps?.waitListForm.title.es : joinPageProps?.waitListForm.title.en}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Box sx={{ mt: 1 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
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
                    {locale === "es"? joinPageProps?.waitListForm.firstName.es : joinPageProps?.waitListForm.firstName.en}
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
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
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
                    {locale === "es"? joinPageProps?.waitListForm.lastName.es : joinPageProps?.waitListForm.lastName.en}
                  </Typography>
                  <TextField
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
                </Box>
              </Box>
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
                {locale === "es"? joinPageProps?.waitListForm.email.es : joinPageProps?.waitListForm.email.en}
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
                {locale === "es"? joinPageProps?.waitListForm.company.es : joinPageProps?.waitListForm.company.en}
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
            </Box>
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
              {locale === "es"? joinPageProps?.waitListForm.cta.es : joinPageProps?.waitListForm.cta.en}
            </Button>
          </DialogActions>
        </form>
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
            {locale === 'es' ? 'Tu registro ha sido enviado con éxito!' : 'Your registration has been successfully sent!'}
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
    </>
  );
};

export default JoinWaitlistForm;
