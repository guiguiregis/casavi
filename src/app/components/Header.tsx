/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import { IconButton, Drawer } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import { HomeProps } from "../utils/interfaces";


// interface Props {
//   handleClickOpen: () => void;
//   joinPageProps: HomeProps;
//   locale: string;
// } 

const Header: React.FC<HomeProps> = ({
  setOpen, joinPageProps, locale
}) => {
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        height: "50%",
        backgroundColor: "white",
        padding: "20px",
        paddingTop: "80px",
      }}
    >
      {/* Navigation links can be repeated here for mobile */}
      <Button href={joinPageProps?.menu_items[0].link} sx={navButtonStyle}>
        {locale === "es" ? joinPageProps?.menu_items[0].name.es : joinPageProps?.menu_items[0].name.en}
      </Button>
      <Button href={joinPageProps?.menu_items[1].link} sx={navButtonStyle}>
        {locale === "es" ? joinPageProps?.menu_items[1].name.es : joinPageProps?.menu_items[1].name.en}
      </Button>
      <Button href={joinPageProps?.menu_items[2].link} sx={navButtonStyle}>
        {locale === "es" ? joinPageProps?.menu_items[2].name.es : joinPageProps?.menu_items[2].name.en}
      </Button>
    </Box>
  );

  return (
    <AppBar
      position="fixed"
      color="default"
      elevation={0}
      sx={{
        width: "100%",
        backgroundColor: "white",
        borderBottom: mobileOpen ? "none" : "1px solid #cccccc", // Conditionally hide bottom border
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            justifyContent: "space-between", // Adjusted for logo and join button
            alignItems: "center",
            height: "80px",
          }}
        >
          {/* Hamburger menu button for smaller screens */}
          <Box
            sx={{
              display: { xs: "flex" },
              alignItems: "center",
            }}
          >
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { sm: "none" }, color: "#8771D1" }}
            >
              <MenuIcon fontSize="large" />
            </IconButton>
            {/* Logo */}
            <Link href="/">
              <img
                src="/images/CasaviLogoPurple.png"
                alt="logo"
                style={{ height: "46px" }}
              />
            </Link>
          </Box>
          {/* Navigation links for larger screens */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", sm: "flex" },
              justifyContent: "center",
            }}
          >
            <Button href={joinPageProps?.menu_items[0].link} sx={navButtonStyle}>
              {locale === "es" ? joinPageProps?.menu_items[0].name.es : joinPageProps?.menu_items[0].name.en}
            </Button>
            <Button href={joinPageProps?.menu_items[1].link} sx={navButtonStyle}>
              {locale === "es" ? joinPageProps?.menu_items[1].name.es : joinPageProps?.menu_items[1].name.en}
            </Button>
            <Button href={joinPageProps?.menu_items[2].link} sx={navButtonStyle}>
              {locale === "es" ? joinPageProps?.menu_items[2].name.es : joinPageProps?.menu_items[2].name.en}
            </Button>
          </Box>
          {/* Join Waitlist Button - always visible */}
          <Button
            onClick={setOpen}
            sx={{
              my: 1,
              width: { xs: "fit-content", sm: "fit-content" },
              height: { xs: "36px", sm: "48px" }, // Smaller height on xs screens
              fontSize: { xs: "0.75rem", sm: "1rem" }, // Smaller font size on xs screens
              borderRadius: "8px",
              backgroundColor: "#8771D1",
              color: "white",
              fontFamily: "Poppins, sans-serif",
              whiteSpace: "nowrap",
              textTransform: "none",
              px: { xs: "10px", sm: "20px" },
              fontWeight: "medium",
              "&:hover": {
                backgroundColor: "#7651aa",
              },
            }}
          >
            {locale === "es" ? joinPageProps?.joinButton.es : joinPageProps?.joinButton.en}
          </Button>
          {/* Drawer for smaller screens */}
          <Drawer
            anchor="top"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            sx={{
              display: { xs: "block", sm: "none" },
            }}
          >
            {drawer}
          </Drawer>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

const navButtonStyle = {
  color: "#000000",
  mx: "5px",
  fontFamily: "Poppins, sans-serif",
  textTransform: "none",
  fontSize: "18px",
  fontWeight: "medium",
};

export default Header;
