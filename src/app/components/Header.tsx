/* eslint-disable @next/next/no-img-element */
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";

const Header: React.FC = () => {
  return (
    <AppBar
      position="fixed"
      color="default"
      elevation={0}
      sx={{
        width: "100%",
        backgroundColor: "white", // You can change the color as needed
        borderBottom: "1px solid #cccccc", // You can change the color and thickness as needed
      }}
        >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
        justifyContent: "center",
        height: "80px",
        alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
        <img
          src="/images/CasaviLogoPurple.png"
          alt="logo"
          style={{ height: "46px" }}
        />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "center", flexGrow: 1 }}>
        <a href="#home" style={{ textDecoration: "none" }}>
          <Button
            sx={{
          color: "text.primary",
          mx: "5px",
          fontFamily: "Poppins, sans-serif",
          textTransform: "none",
          fontSize: "18px",
          fontWeight: "medium",
            }}
          >
            Home
          </Button>
        </a>

        <a href="#features" style={{ textDecoration: "none" }}>
          <Button
            sx={{
          color: "text.primary",
          mx: "5px",
          fontFamily: "Poppins, sans-serif",
          textTransform: "none",
          fontSize: "18px",
          fontWeight: "medium",
            }}
          >
            Features
          </Button>
        </a>

        <a href="#pricing" style={{ textDecoration: "none" }}>
          <Button
            sx={{
          color: "text.primary",
          mx: "5px",
          fontFamily: "Poppins, sans-serif",
          textTransform: "none",
          fontSize: "18px",
          fontWeight: "medium",
            }}
          >
            Pricing
          </Button>
        </a>
          </Box>
          <Button
        sx={{
          my: 1,
          mx: 1.5,
          width: "137px",
          borderRadius: "8px",
          height: "48px",
          backgroundColor: "#8771D1",
          color: "white",
          fontFamily: "Poppins, sans-serif",
          textTransform: "none",
          fontSize: "16px",
          fontWeight: "medium",
        }}
          >
        Join Waitlist
          </Button>
        </Toolbar>
      </Container>
        </AppBar>
      );
};

export default Header;
