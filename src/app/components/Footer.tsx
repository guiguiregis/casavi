import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  TextField,
  Button,
} from "@mui/material";

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: "#180D39", color: "white", py: 5,margin:2,borderRadius:2 }}>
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
              href="#home"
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
              Home
            </Link>
            <br />
            <br />
            <Link
              href="#features"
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
              Features
            </Link>
            <br />
            <br />
            <Link
              href="#pricing"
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
              Pricing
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
              Legal
            </Typography>
            <Link
              href="/terms-of-service"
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
              Terms of Service
            </Link>
            <br />
            <br />
            <Link
              href="/privacy-policy"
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
              Privacy Policy
            </Link>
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
              Stay In Touch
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
              Subscribe to our newsletter and keep updated with the news.
            </Typography>
            <Box
              sx={{
                height: "54px",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                border: "1px solid #8771D1",
                borderRadius: "8px",
                padding: "8px",
              }}
            >
              <TextField size="small" placeholder="Your email" inputProps={
                {
                  style: {
                    color: "white",
                    fontFamily: "Poppins, sans-serif",
                    fontStyle: "normal",
                    fontWeight: "regular",
                    fontSize: "16px",
                    textTransform: "none",
                    border: "none",
                  }
                }
              } sx={{
                width: "auto",
              }} />
              <Button
                sx={{
                  px: 2,
                  fontSize: {xs:10,lg:14}, // Smaller font size on xs screens
                  borderRadius: "4px",
                  backgroundColor: "#8771D1",
                  color: "white",
                  width: "103px",
                  fontFamily: "Poppins, sans-serif",
                  textTransform: "none",
                  fontWeight: "medium",
                  "&:hover": {
                    backgroundColor: "#7651aa",
                  },
                }}
              >
                Subscribe
              </Button>
            </Box>
          </Grid>
        </Grid>
        <Grid container justifyContent="space-between" sx={{ mt: 4 }}>
          <Typography sx={{ mb: 2,
            color: "#ffffff8c",
            fontFamily: "Poppins",
            fontStyle: "normal",
            fontWeight: "regular",
            fontSize: "16px",
            textTransform: "none",
         }}>
            Copyright ©2024 Casavi Technology Inc. All rights reserved.
          </Typography>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;
