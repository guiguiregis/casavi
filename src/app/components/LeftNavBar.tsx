/* eslint-disable @next/next/no-img-element */
// src/app/components/LeftNavBar.tsx
import { useEffect, useState } from "react";
import * as React from "react";
import { styled } from "@mui/system";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import HomeIcon from "@mui/icons-material/Home";
import ListAltIcon from "@mui/icons-material/ListAlt";
import { useRouter } from "next/router";
import Link from "next/link";
import IconComponent from "./IconComponent";
import {
  DialogContent,
  Dropdown,
  Menu,
  MenuItem,
  Modal,
  ModalDialog,
  Tooltip,
} from "@mui/joy";
import { Tab, Tabs, useMediaQuery } from "@mui/material";
import { AccountCircle } from "@mui/icons-material";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Paper from "@mui/material/Paper";
import AuthModal, { handleLogout } from "./AuthModal";
import { useAuth } from "../contexts/AuthContext";

const drawerWidth = 80;

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  justifyContent: "flex-end",
}));

export default function LeftNavBar() {
  const router = useRouter();
  const { user, profile }: any = useAuth();
  const { locale } = router;

  const menu = [
    {
      text: "Home",
      icon: (
        <IconComponent
          src="/images/Home.svg"
          alt="Discover"
          width={24}
          height={24}
        />
      ),
      selectedIcon: (
        <IconComponent
          src="/images/HomeSelected.svg"
          alt="Discover"
          width={24}
          height={24}
        />
      ),
      path: "/",
    },
    {
      text: "Messages",
      icon: (
        <IconComponent
          src="/images/message.png"
          alt="Messages"
          width={24}
          height={24}
        />
      ),
      selectedIcon: (
        <IconComponent
          src="/images/MessageSelected.png"
          alt="Messages"
          width={30}
          height={30}
        />
      ),
      path: "/messages",
    },
    {
      text: "Favorites",
      icon: (
        <IconComponent
          src="/images/Favs.svg"
          alt="Favorites"
          width={24}
          height={24}
        />
      ),
      selectedIcon: (
        <IconComponent
          src="/images/FavsSelected.png"
          alt="Favorites"
          width={24}
          height={24}
        />
      ),
      path: "/favorites",
    },
    {
      text: "Team",
      icon: (
        <IconComponent
          src="/images/Teams.svg"
          alt="Teams"
          width={24}
          height={24}
        />
      ),
      selectedIcon: (
        <IconComponent
          src="/images/TeamsSelected.png"
          alt="Teams"
          width={24}
          height={24}
        />
      ),
      path: "/team",
    },
    {
      text: "Connection",
      icon: (
        <AccountCircle
          fontSize="large"
          sx={{
            color: "#A2A0B0",
          }}
        />
      ),
      selectedIcon: (
        <AccountCircle
          fontSize="large"
          sx={{
            color: "#ffffff",
          }}
        />
      ),
      path: "",
    },
  ];

  const handleClose = () => setOpenProfile(false);

  const profileMenu = [
    {
      text: locale === "en" ? "Settings" : "Ajustes",
      onClick: () => console.log("Profile"),
    },
    {
      text: locale === "en" ? "Profile" : "Perfil",
      onClick: () => console.log("Profile"),
    },
    {
      text: locale === "en" ? "Logout" : "Cerrar sesión",
      onClick: () => handleLogout({ closeDialog: handleClose }),
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState(() => {
    const path = router.pathname;
    const index = menu.findIndex((item) => item.path === path);
    return index >= 0 ? index : 0;
  });

  const [openProfile, setOpenProfile] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleNavigation = (
    path: string,
    index: any,
    locale: any,
    event?: any
  ) => {
    if (path === "") {
      setAnchorEl(event.currentTarget);
      setSelectedIndex(index);
      setOpenProfile(!openProfile);
    } else {
      router.push(`/${locale}${path}`);
      setSelectedIndex(index);
    }
    localStorage.setItem("selectedIndex", JSON.stringify(index));
  };

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedIndex(newValue);
  };

  const matches = useMediaQuery("(max-width:768px)");

  return matches ? (
    <Paper
      sx={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 5000 }}
      elevation={3}
    >
      <BottomNavigation value={selectedIndex}>
        {menu.map((item, index) => {
          if (item.text === "Messages" && !user) return null;
          else
            return (
              <BottomNavigationAction
                sx={{
                  padding: 0,
                  minWidth: 0,
                  
                }}
                key={index}
                icon={
                  <ListItem
                    button
                    key={item.text}
                    selected={selectedIndex === index}
                    onClick={(e) =>
                      handleNavigation(item.path, index, locale, e)
                    }
                    sx={{
                      width: "48px", // adjust the width to match your screenshot
                      height: "48px", // adjust the height to match your screenshot
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      padding: 0,
                      "&:hover": {
                        backgroundColor: "#8771D1", // adjust the color to match your screenshot
                        borderRadius: "8px", // adjust the border radius to match your screenshot
                        //width: "48px", // adjust the width to match your screenshot
                        height: "48px", // adjust the height to match your screenshot
                      },
                      "&.Mui-selected": {
                        backgroundColor: "#8771D1", // adjust the color to match your screenshot
                        borderRadius: "8px", // adjust the border radius to match your screenshot
                        //width: "48px", // adjust the width to match your screenshot
                        height: "48px", // adjust the height to match your screenshot
                        "&:hover": {
                          backgroundColor: "#8871d1", // adjust the color for hover on selected item
                        },
                      },
                      "& .MuiListItemIcon-root": {
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        //minWidth: 0, // this is to prevent default MUI styles
                      },
                    }}
                  >
                    <ListItemIcon>
                      {selectedIndex === index ? item.selectedIcon : item.icon}
                    </ListItemIcon>
                  </ListItem>
                }
              />
            );
        })}
      </BottomNavigation>
      <Dropdown>
        {/* <Menu
          open={openProfile}
          anchorEl={anchorEl}
          onClose={() => setOpenProfile(false)}
          sx={{ mt: 1, mb: 2, zIndex: 5000 }}
        >
          <MenuItem onClick={() => setOpenProfile(false)}>Profile</MenuItem>
          <MenuItem onClick={() => setOpenProfile(false)}>Settings</MenuItem>
          <MenuItem onClick={() => setOpenProfile(false)}>Logout</MenuItem>
        </Menu> */}
        <Menu
          open={openProfile}
          anchorEl={anchorEl}
          onClose={() => setOpenProfile(false)}
          sx={{
            zIndex: 10000,
            width: "200px",
            borderRadius: "12px",
            boxShadow: "none",
            px: 1,
            mx: 1,
          }}
        >
          {profileMenu.map((item, index) => (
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
          ))}
        </Menu>
      </Dropdown>
      {!user && (
        <Modal
          open={openProfile}
          sx={{ zIndex: 11000, overflow: "scroll" }}
          onClose={() => setOpenProfile(false)}
        >
          <ModalDialog
            sx={{
              width: "450px",
            }}
          >
            <DialogContent>
              <AuthModal
                closeDialog={() => setOpenProfile(false)}
                logType={false}
              />
            </DialogContent>
          </ModalDialog>
        </Modal>
      )}
    </Paper>
  ) : (
    <Drawer
      sx={{
        //width: "80px",
        // position: "relative",
        // zIndex: 9000,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: "80px",
          //boxSizing: "border-box",
          display: { lg: "flex" },
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          border: "none",
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <DrawerHeader
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "80px",
          borderBottom: "1px solid #dddddd",
        }}
      >
        <Link href="/">
          <img
            src="/images/CasaviLogoSmall.png"
            alt="logo"
            style={{ width: "30px" }}
          />
        </Link>
      </DrawerHeader>
      <List
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {menu
          .filter((itm) => itm.path !== "")
          .map((item, index) => {
            if (item.text === "Messages" && !user) return null;
            else
              return (
                <Tooltip
                  key={index}
                  title={item.text}
                  arrow
                  placement="bottom"
                  sx={
                    {
                      //backgroundColor: "#8771D1", // adjust the color to match your screenshot
                    }
                  }
                >
                  <ListItem
                    button
                    key={item.text}
                    selected={selectedIndex === index}
                    onClick={() => handleNavigation(item.path, index, locale)}
                    sx={{
                      width: "48px", // adjust the width to match your screenshot
                      height: "48px", // adjust the height to match your screenshot
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",

                      "&:hover": {
                        backgroundColor: "#8771D1", // adjust the color to match your screenshot
                        borderRadius: "8px", // adjust the border radius to match your screenshot
                        width: "48px", // adjust the width to match your screenshot
                        height: "48px", // adjust the height to match your screenshot
                      },
                      "&.Mui-selected": {
                        backgroundColor: "#8771D1", // adjust the color to match your screenshot
                        borderRadius: "8px", // adjust the border radius to match your screenshot
                        width: "48px", // adjust the width to match your screenshot
                        height: "48px", // adjust the height to match your screenshot
                        "&:hover": {
                          backgroundColor: "#8871d1", // adjust the color for hover on selected item
                        },
                      },
                      "& .MuiListItemIcon-root": {
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        minWidth: 0, // this is to prevent default MUI styles
                      },
                    }}
                  >
                    <ListItemIcon>
                      {selectedIndex === index ? item.selectedIcon : item.icon}
                    </ListItemIcon>
                  </ListItem>
                </Tooltip>
              );
          })}
      </List>
      {/* Add more items or sections here */}
    </Drawer>
  );
}
