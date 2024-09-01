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
import CloseIcon from "@mui/icons-material/Close";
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
import {
  Container,
  Dialog,
  Divider,
  useMediaQuery,
  TextField,
  Popper,
  Avatar,
} from "@mui/material";
import { styled } from "@mui/system";
import { useRouter } from "next/router";
import IconComponent from "./IconComponent";
import {
  AuthContextType,
  LayoutPageProps,
  Property,
} from "../utils/interfaces";
import FormControl from "@mui/joy/FormControl";
import Autocomplete from "@mui/material/Autocomplete";
import { useSearch } from "../contexts/SearchContext";
import NotificationCenter from "./NotificationCenter";
import useProperties from "../contexts/useProperties";
import { deepPurple } from "@mui/material/colors";

interface HomePageProps {
  layout: LayoutPageProps;
}

const Header = ({ layout }: HomePageProps) => {
  const { userProfile, profile, loadingProfile }: any = useAuth();
  const {
    searchQuery,
    setSearchQuery,
    openFilter,
    setOpenFilter,
    filterCount,
    searchResults,
  } = useSearch();
  const { properties, loading, setLoading, error } = useProperties({
    page: 1,
    limit: 10,
    index: 0,
    query: searchQuery,
  });

  const locale = useRouter().locale;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [logType, setLogType] = useState(true);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const matches = useMediaQuery("(max-width:768px)");

  const profileMenu = [
    {
      text: layout?.profile_dropdown.setting[locale as string],
      onClick: () => router.push("/account-settings"),
    },
    {
      text: layout?.profile_dropdown.profile[locale as string],
      onClick: () => router.push("/profile"),
    },
    {
      text: layout?.profile_dropdown.listing[locale as string],
      onClick: () => router.push(`/account-listings/${profile?.user_id}`),
    },
    {
      text: layout?.profile_dropdown.logout[locale as string],
      onClick: () => {
        handleLogout({ closeDialog: handleClose });
        router.push("/");
      },
    },
  ];

  const SearchOption = ({ option }: { option: Property }) => (
    <Box
      sx={{ display: "flex", alignItems: "center" }}
      onClick={() => router.push(`/property/${option.id}`)}
    >
      <img
        src={option.images[0].link}
        alt={option.title}
        style={{ width: 80, height: 80, marginRight: 10, borderRadius: "8px" }}
      />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignContent: "flex-start",
          gap: "5px",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: "medium",
            fontSize: "18px",
            color: "#535861",
          }}
        >
          {option.title}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: "medium",
            fontSize: "12px",
            color: "#7a7c81",
          }}
        >
          {option.address.street}, {option.address.city},{" "}
          {option.address.country}
        </Typography>
      </Box>
    </Box>
  );

  const shouldShowSearch = ![
    "/property",
    "/favorites",
    "/messages",
    "/team",
    "/account-listings",
    "/account-settings",
    "/invite-login",
    "/profile",
  ].some((path) => router.asPath.includes(path));

  const HeaderContent = (
    <Toolbar
      sx={{
        justifyContent: "space-between",
        alignItems: "center",
        height: "80px",
        "&.MuiToolbar-root": {
          padding:
            router.asPath.includes("/property") ||
            router.asPath.includes("/profile") ||
            router.asPath.includes("/favorites") ||
            router.asPath.includes("/messages") ||
            router.asPath.includes("/team") ||
            router.asPath.includes("/invite-login") ||
            router.asPath.includes("/account-listings") ||
            router.asPath.includes("account-settings")
              ? "0"
              : "24px",
        },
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

      {shouldShowSearch && (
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
          }}
        >
          <FormControl
            sx={{
              width: "100%",
            }}
          >
            <Autocomplete
              freeSolo
              fullWidth
              options={searchQuery === "" ? [] : properties}
              getOptionLabel={(option) => {
                if (typeof option === "string") {
                  return option;
                }
                return option.title;
              }}
              inputValue={searchQuery}
              onInputChange={(event, newInputValue) =>
                setSearchQuery(newInputValue)
              }
              slotProps={{
                popper: {
                  sx: {
                    zIndex: 11000,
                  },
                },
              }}
              renderOption={(props, option) => (
                <li {...props}>
                  <SearchOption option={option} />
                </li>
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder={
                    locale === "en"
                      ? "Search a Property"
                      : "Buscar Una Propiedad"
                  }
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <IconComponent
                        src="/images/search.png"
                        alt="search"
                        width={24}
                        height={24}
                      />
                    ),
                    endAdornment: (
                      <>
                        {searchQuery && (
                          <IconButton
                            onClick={() => setSearchQuery("")}
                            sx={{
                              position: "absolute",
                              right: 0,
                              top: 0,
                              bottom: 0,
                              color: "#A2A0B0",
                              "&:hover": {
                                backgroundColor: "transparent",
                              },
                            }}
                          >
                            <CloseIcon />
                          </IconButton>
                        )}
                        {matches && (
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
                                  color:
                                    filterCount > 0 ? "#7b6cd8" : "#A2A0B0",
                                }}
                              />
                            </Badge>
                          </IconButton>
                        )}
                      </>
                    ),
                  }}
                />
              )}
              sx={{
                width: { xs: "auto", sm: "auto", md: "440px", lg: "440px" },
                //height: "44px",
                //borderRadius: "8px",
                "& .MuiInputBase-root": {
                  height: "44px",
                  borderRadius: "8px",
                },
                "& .MuiOutlinedInput-root": {
                  height: "44px",
                  //borderRadius: "8px",
                  //paddingLeft: "30px",
                  paddingBottom: "35px",
                  paddingTop: "4px",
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
                  {profile &&
                  <Avatar
                    src={profile?.avatar}
                    alt={`${profile?.first_name} ${profile.last_name}`}
                    sx={{
                      width: 52,
                      height: 52,
                      marginRight: 2,
                      bgcolor: deepPurple[500],
                    }}
                  />}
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
                {profileMenu.map((item, index) =>
                  profile?.role !== "realtor" && index === 2 ? null : (
                    <MenuItem
                      key={index}
                      onClick={item.onClick}
                      sx={{
                        color: "#535861",
                        fontFamily: "Poppins",
                        fontWeight: 500,
                        fontSize: "16px",
                        padding: "10px",
                        "&:hover": {
                          backgroundColor: "#f5f5f5",
                          borderRadius: "8px",
                        },
                        "&.MuiMenuItem-root": {
                          color: "#535861",
                        },
                      }}
                    >
                      {item.text}
                    </MenuItem>
                  )
                )}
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
                {layout?.login_button[locale as string]}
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
                {layout?.signup_button[locale as string]}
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
          zIndex: 8000,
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
            <AuthModal
              closeDialog={handleClose}
              logType={logType}
              loginData={layout?.loginModal}
              signupData={layout?.signupModal}
            />
          </DialogContent>
        </ModalDialog>
      </Modal>
    </>
  );
};

export default Header;
