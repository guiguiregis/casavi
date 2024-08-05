/* eslint-disable @next/next/no-img-element */
import * as React from "react";
import "@fontsource/poppins"; // Defaults to weight 400 with all styles included.
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/joy/Typography";
import IconButton from "@mui/joy/IconButton";
import { Notifications, AccountCircle } from "@mui/icons-material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import Box from "@mui/material/Box";
import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";
import TuneIcon from "@mui/icons-material/Tune";
import {
  Button,
  DialogTitle,
  DialogContent,
  DialogActions,
  Dropdown,
  MenuButton,
  Menu,
  MenuItem,
  Modal,
  ModalDialog,
  ModalClose,
  Badge,
} from "@mui/joy";
import AuthModal, { handleLogout } from "./AuthModal";
import { useState } from "react";
import { Container, Dialog, Divider, useMediaQuery } from "@mui/material";
import { useRouter } from "next/router";
import IconComponent from "./IconComponent";
import { AuthContextType } from "../utils/interfaces";
import FormControl from "@mui/joy/FormControl";
import Input from "@mui/joy/Input";
import { useSearch } from "../contexts/SearchContext";
import NotificationCenter from "./NotificationCenter";

const Header = () => {
  const { userProfile, profile, loadingProfile }: any = useAuth();
  const {
    searchQuery,
    setSearchQuery,
    openFilter,
    setOpenFilter,
    filterCount,
  } = useSearch();
  const locale = useRouter().locale;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [logType, setLogType] = useState(true);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const matches = useMediaQuery("(max-width:768px)");

  const profileMenu = [
    {
      text: locale === "en" ? "Settings" : "Ajustes",
      onClick: () => router.push("/account-settings"),
    },
    {
      text: locale === "en" ? "Profile" : "Perfil",
      onClick: () => router.push("/profile"),
    },
    {
      text: locale === "en" ? "My Listings" : "Mis Propiedades",
      onClick: () => router.push(`/account-listings/${profile?.user_id}`),
    },
    {
      text: locale === "en" ? "Logout" : "Cerrar Sesión",
      onClick: () => {
        handleLogout({ closeDialog: handleClose });
        router.push("/");
      },
    },
  ];

  const shouldShowSearch = !["/property", "/favorites", "/messages", "/team", "/account-listings", "/account-settings", "/invite-login", "/profile"].some(path => router.asPath.includes(path));

  const HeaderContent = (
    <Toolbar
      sx={{
        justifyContent: "space-between",
        alignItems: "center",
        height: "80px",
      }}
    >
      <Box
        sx={{
          display: {
            xs:
              router.asPath.includes("/property") ||
              router.asPath.includes("/profile") ||
              router.asPath.includes("/favorites") ||
              router.asPath.includes("/messages") ||
              router.asPath.includes("/team") ||
              router.asPath.includes("/invite-login") ||
              router.asPath.includes("/account-listings") ||
              router.asPath.includes("account-settings")
                ? "flex"
                : "none",
            sm: "flex",
            md: "flex",
            lg: "flex",
          },
          alignContent: "center",
          justifyContent: "center",
          alignItems: "center",
          //gap: { xs: "20px", sm: "55px", lg: "55px" },
        }}
      >
        <Link href="/">
          <img
            src="/images/CasaviLogoSmall.png"
            alt="logo"
            style={{ width: "30px" }}
          />
        </Link>
      </Box>

      {!router.asPath.includes("property") &&
        !router.asPath.includes("/favorites") &&
        !router.asPath.includes("/review") &&
        !router.asPath.includes("/messages") &&
        !router.asPath.includes("/team") &&
        !router.asPath.includes("/account-listings") &&
        !router.asPath.includes("/account-settings") &&
        !router.asPath.includes("/invite-login") &&
        !router.asPath.includes("/profile") && (
          <Box
            sx={{
              display: "flex",
              justifyContent: {
                xs: "center",
                sm: "center",
                md: "flex-start",
                lg: "flex-start",
              },

              width: "100%",
              mx: { xs: 0, sm: "55px", md: "55px", lg: "55px" },
              //ml: { xs: 1, md: 0 },
            }}
          >
            <FormControl
              sx={{
                width: "100%",
              }}
            >
              <Input
                fullWidth
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  locale === "en" ? "Search a Property" : "Buscar Una Propiedad"
                }
                startDecorator={
                  <IconButton>
                    <IconComponent
                      src="/images/search.png"
                      alt="search"
                      width={24}
                      height={24}
                    />
                  </IconButton>
                }
                endDecorator={
                  matches && (
                    <IconButton onClick={() => setOpenFilter(true)}>
                      <Badge
                        badgeContent={filterCount}
                        invisible={filterCount > 0 ? false : true}
                        slotProps={{
                          badge: {
                            sx: {
                              bgcolor: "#7b6cd8",
                              color: "white",
                            },
                          },
                        }}
                      >
                        <TuneIcon
                          sx={{
                            color: filterCount > 0 ? "#7b6cd8" : "#A2A0B0",
                          }}
                        />
                      </Badge>
                    </IconButton>
                  )
                }
                sx={{
                  width: { xs: "auto", sm: "auto", md: "440px", lg: "440px" },

                  height: "44px",
                  borderRadius: "8px",
                  boxShadow: "none",
                  "::placeholder": {
                    // Targeting the placeholder pseudo-element
                    color: "#e4d8d8f", // Customize color as needed

                    //opacity: 1, // Ensures the color is consistently rendered
                    fontFamily: "Poppins",
                    fontWeight: 500,
                    fontSize: "16px",
                  },
                  input: {
                    // This ensures the text input aligns well with your placeholder styles
                    "&::placeholder": {
                      color: "gray", // Ensures consistency for browsers that might need this specificity
                      fontStyle: "italic",
                    },
                  },
                }}
              />
            </FormControl>
          </Box>
        )}

      <Box
        sx={{
          display: "flex",
          alignContent: "center",
          justifyContent: "center",
          alignItems: "center",
          gap: "1px",
        }}
      >
        {userProfile && <NotificationCenter userId={profile?.user_id} />}
        {userProfile &&
        (!matches ||
          router.asPath.includes("/profile") ||
          router.asPath.includes("/account-listings") ||
          router.asPath.includes("/account-settings") ||
          router.asPath.includes("/invite-login") ||
          router.asPath.includes("/review") ||
          router.asPath.includes("/property")) ? (
          <>
            <Dropdown>
              <MenuButton
                sx={{
                  border: "none",
                  borderRadius: "8px",
                  padding: { xs: "0px", lg: "10px" },
                  "&:hover": {
                    padding: "10px",
                    borderRadius: "25px",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignContent: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <AccountCircle
                    fontSize="large"
                    sx={{
                      color: "#A2A0B0",
                    }}
                  />
                  <Typography
                    sx={{
                      display: { xs: "none", sm: "flex", lg: "flex" },
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      maxWidth: "100px",
                      textOverflow: "ellipsis",
                      fontFamily: "Poppins",
                      fontWeight: 500,
                      fontSize: "16px",
                      color: "#535861",
                    }}
                  >
                    {userProfile && (profile?.first_name || profile?.last_name) // Checks if user is logged in and either name field has content
                      ? `${profile?.first_name || ""}`.trim() // Trims any extra whitespace if one of the names is missing
                      : "Sign Up/Log In"}
                  </Typography>
                </Box>
              </MenuButton>
              <Menu
                sx={{
                  zIndex: 10000,
                  width: "200px",
                  borderRadius: "12px",
                  boxShadow: "none",
                  px: 1,
                  right: 10,
                }}
              >
                {profileMenu.map((item, index) => (
                  profile?.role !== "realtor" && index === 2 ? null : (
                    <MenuItem
                    key={index}
                    onClick={item.onClick}
                    sx={{
                      "&:hover": {
                        backgroundColor: "#f5f5f5",
                        borderRadius: "8px",
                      },
                    }}
                  >
                    {item.text}
                  </MenuItem>
                  )
                ))}
              </Menu>
            </Dropdown>
          </>
        ) : (
          (!matches || router.asPath.includes("/property")) && (
            <Box
              sx={{
                display: "flex",
                alignContent: "center",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Button
                aria-label="account"
                onClick={() => {
                  setLogType(true);
                  handleOpen();
                }}
                sx={{
                  width: "fit-content",
                  minWidth: "90px",
                  whiteSpace: "nowrap",
                  color: "#7b6cd8",
                  backgroundColor: "white",
                  border: "1px solid #7b6cd8",
                  gap: "10px",
                  padding: "10px",
                  "&:hover": {
                    padding: "10px",
                    color: "white",
                  },
                }}
              >
                {locale === "en" ? "Login" : "Iniciar sesión"}
              </Button>
              <Button
                aria-label="account"
                onClick={() => {
                  setLogType(false);
                  handleOpen();
                }}
                sx={{
                  width: "fit-content",
                  minWidth: "90px",
                  whiteSpace: "nowrap",
                  color: "white",
                  backgroundColor: "#7b6cd8",
                  gap: "10px",
                  padding: "10px",
                  "&:hover": {
                    padding: "10px",
                  },
                }}
              >
                {locale === "en" ? "Sign Up" : "Registrarse"}
              </Button>
            </Box>
          )
        )}
      </Box>
    </Toolbar>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          boxShadow: "none",
          backgroundColor: "white",
          zIndex: 9000,
          borderBottom: "1px solid #dddddd", // Conditionally hide bottom border
        }}
      >
        {router.asPath.includes("/property") ||
        router.asPath.includes("/review") ||
        router.asPath.includes("/account-listings") ||
        router.asPath.includes("/account-settings") ||
        router.asPath.includes("/invite-login") ||
        router.asPath.includes("/profile") ? (
          <Container maxWidth="xl">{HeaderContent}</Container>
        ) : (
          HeaderContent
        )}
      </AppBar>
      <Modal
        open={open}
        sx={{ zIndex: 11000, overflow: "scroll" }}
        onClose={handleClose}
        
      >
        <ModalDialog
          // sx={{
          //   width: "450px",
          // }}
          size="lg"
        >
          <DialogContent>
            <AuthModal closeDialog={handleClose} logType={logType} />
          </DialogContent>
        </ModalDialog>
      </Modal>
    </>
  );
};

export default Header;
