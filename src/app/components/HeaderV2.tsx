/* eslint-disable @next/next/no-img-element */
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/joy/Typography";
import IconButton from "@mui/joy/IconButton";
import { Notifications, AccountCircle } from "@mui/icons-material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import Box from "@mui/material/Box";
import Link from "next/link";

const Header = () => {
  return (
    <AppBar
    position="fixed"
      sx={{
        boxShadow: "none",
        backgroundColor: "white",
        zIndex: 9000,
        //borderBottom: "1px solid #dddddd", // Conditionally hide bottom border
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          height: "80px",
        }}
      >
        <Box>
          <Link href="/">
            <img
              src="/images/CasaviLogoSmall.png"
              alt="logo"
              style={{ width: "30px" }}
            />
          </Link>
        </Box>
        <Box>
          <IconButton aria-label="notifications">
            <NotificationsNoneIcon />
          </IconButton>
          <IconButton aria-label="account">
            <AccountCircle />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
