/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  TextField,
  Button,
  Snackbar,
  Alert,
  DialogContent,
  DialogActions,
  Dialog,
} from "@mui/material";
import PrivacyPolicyModal from "./privacyPolicyModal";
import TermsModal from "./termsModal";
import axios from "axios";
import { HomeProps } from "../utils/interfaces";

const Footer: React.FC<HomeProps> = ({joinPageProps,locale}) => {
  const [email, setEmail] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [openSnackErrorbar, setOpenSnackErrorbar] = useState(false);
  const [openLegal, setOpenLegal] = useState(false);
  const [openTerms, setOpenTerms] = useState(false);
  const [confirmationDialogOpen, setConfirmationDialogOpen] = useState(false);
  const leftImage = "images/Ellipse4.svg";
  const rightImage = "images/Ellipse5.svg";
  //const items = joinPageProps?.menu_items;
  const footerItems = joinPageProps?.footer.items;
  const handleSubmit = async (event: any) => {
    event.preventDefault(); // Prevent the default form submission behavior
    try {
      await axios
        .post("/api/klaviyoListSubscriber", {
          email: email,
        })
        .then((response) => {
          setConfirmationDialogOpen(true);
        });
    } catch (e) {
      console.log(e);
    }
    // Assuming the submission is successful, you can show a Snackbar or Alert here
    setEmail(""); // Reset the email field after submission
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
    setOpenSnackErrorbar(false);
  };

  const handleClose = () => {
    setOpenLegal(false);
    setOpenTerms(false);
  };

  const handleClickOpen = () => {
    setOpenLegal(true);
  };

  const handleConfirmationDialogClose = () => {
    setConfirmationDialogOpen(false);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#180D39",
        color: "white",
        py: 5,
        margin: 2,
        borderRadius: 2,
        position: "relative",
        overflow: "hidden",
        "::before": {
          // For the left background image
          content: '""',
          position: "absolute",
          top: 0,
          left: { xs: -300, md: 0, lg: 0 },
          bottom: 0,
          width: { xs: "1400px", md: "1000px", lg: "400px" }, // Width of your image or as required
          backgroundImage: `url(${leftImage})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          opacity: 0.3,
          pointerEvents: "none",
        },
        "::after": {
          // For the right background image
          content: '""',
          position: "absolute",
          top: 150,
          right: -230,
          bottom: 0,
          width: "500px", // Width of your image or as required
          backgroundImage: `url(${rightImage})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          opacity: 0.3,
          display: { xs: "none", md: "none", lg: "flex" },
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4} justifyContent="space-between">
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <img
                src="/images/CasaviLogoPurple.png" // Replace with your logo path
                alt="Casavi logo"
                style={{ width: "auto", height: "60px", marginBottom: "1rem" }}
              />
            </Box>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography
              sx={{
                mb: 4,
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "medium",
                fontSize: "16px",
                textTransform: "none",
                color: "#FFFFFF",
              }}
            >
              Casavi
            </Typography>
            <Link
              href={joinPageProps?.menu_items[0].link}
              color="inherit"
              underline="hover"
              sx={{
                color: "#ffffff8c",
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "regular",
                fontSize: "16px",
                textTransform: "none",
              }}
            >
              {locale === 'es' ? joinPageProps?.menu_items[0].name.es : joinPageProps?.menu_items[0].name.en}
            </Link>
            <br />
            <br />
            <Link
              href={joinPageProps?.menu_items[1].link}
              color="inherit"
              underline="hover"
              sx={{
                color: "#ffffff8c",
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "regular",
                fontSize: "16px",
                textTransform: "none",
              }}
            >
              {locale === 'es' ? joinPageProps?.menu_items[1].name.es : joinPageProps?.menu_items[1].name.en}
            </Link>
            <br />
            <br />
            <Link
              href={joinPageProps?.menu_items[2].link}
              color="inherit"
              underline="hover"
              sx={{
                color: "#ffffff8c",
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "regular",
                fontSize: "16px",
                textTransform: "none",
              }}
            >
              {locale === 'es' ? joinPageProps?.menu_items[2].name.es : joinPageProps?.menu_items[2].name.en}
            </Link>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography
              sx={{
                mb: 4,
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "medium",
                fontSize: "16px",
                textTransform: "none",
                color: "#FFFFFF",
              }}
            >
              {locale === 'es' ? joinPageProps?.footer.items[5].es : joinPageProps?.footer.items[5].en}
            </Typography>
            <Typography
              onClick={() => setOpenTerms(true)}
              sx={{
                color: "#ffffff8c",
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "regular",
                fontSize: "16px",
                textTransform: "none",
                cursor: "pointer",
              }}
            >
              {locale === 'es' ? joinPageProps?.footer.items[0].es : joinPageProps?.footer.items[0].en}
            </Typography>
            <br />
            <Typography
              onClick={() => setOpenLegal(true)}
              sx={{
                color: "#ffffff8c",
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "regular",
                fontSize: "16px",
                textTransform: "none",
                cursor: "pointer",
              }}
            >
             {locale === 'es' ? joinPageProps?.footer.items[1].es : joinPageProps?.footer.items[1].en}
            </Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography
              sx={{
                mb: 4,
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "medium",
                fontSize: "16px",
                textTransform: "none",
                color: "#FFFFFF",
              }}
            >
              {locale === 'es' ? joinPageProps?.footer.items[4].es : joinPageProps?.footer.items[4].en}
            </Typography>
            <Typography
              sx={{
                mb: 2,
                color: "#ffffff8c",
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "regular",
                fontSize: "16px",
                textTransform: "none",
              }}
            >
              {locale === 'es' ? joinPageProps?.footer.items[6].es : joinPageProps?.footer.items[6].en}
            </Typography>
            <form onSubmit={handleSubmit}>
              <Box
                sx={{
                  //height: "54px",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  border: "1px solid #8771D1",
                  borderRadius: "8px",
                  padding: "10px",
                }}
              >
                <TextField
                  size="small"
                  placeholder={locale === 'es' ? joinPageProps?.footer.items[7].es : joinPageProps?.footer.items[7].en}
                  type="email"
                  value={email}
                  required
                  onChange={(e) => setEmail(e.target.value)}
                  inputProps={{
                    style: {
                      color: "white",
                      fontFamily: "Poppins, sans-serif",
                      fontStyle: "normal",
                      fontWeight: "regular",
                      fontSize: "16px",
                      textTransform: "none",
                      border: "none",
                    },
                  }}
                  sx={{
                    width: "100%",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        border: "none",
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
                  sx={{
                    px: 4,
                    whiteSpace: "nowrap",
                    width: { xs: "fit-content", sm: "fit-content" },
                    fontSize: { xs: 10, lg: 14 }, // Smaller font size on xs screens
                    borderRadius: "4px",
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
                  {locale === 'es' ? joinPageProps?.footer.items[8].es : joinPageProps?.footer.items[8].en}
                </Button>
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
                  <DialogContent
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      pt: 2,
                      pb: 0,
                    }}
                  >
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
                      {locale === 'es' ? '¡Tu suscribiste con éxito!' : 'You successfully subscribed!'}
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
            </form>
          </Grid>
        </Grid>
        <Grid container justifyContent="space-between" sx={{ mt: 4 }}>
          <Typography
            sx={{
              mb: 2,
              color: "#ffffff8c",
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: "regular",
              fontSize: "16px",
              textTransform: "none",
            }}
          >
            {locale === 'es' ? joinPageProps?.footer.items[9].es : joinPageProps?.footer.items[9].en}
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <Typography
              sx={{
                color: "#ffffff8c",
                fontFamily: "Poppins",
                fontStyle: "normal",
                fontWeight: "regular",
                fontSize: "16px",
                textTransform: "none",
              }}
            >
              {locale === 'es' ? joinPageProps?.footer.items[10].es : joinPageProps?.footer.items[10].en}
            </Typography>
            {joinPageProps?.socialMedia.items.map((social, index) =>(
              <Link
                href={social.link}
                key={index}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={social.icon.asset.url}
                  alt={social.name}
                  style={{ width: "20px", height: "20px" }}
                />
              </Link>
            ))}
          </Box>
        </Grid>
        <PrivacyPolicyModal open={openLegal} handleClose={handleClose} locale={locale === 'en'? 'en': 'es'} />
        <TermsModal open={openTerms} handleClose={handleClose} locale={locale === 'en'? 'en': 'es'} />
      </Container>
    </Box>
  );
};

export default Footer;
