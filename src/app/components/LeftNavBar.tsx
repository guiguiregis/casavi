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
import { LayoutPageProps } from "../utils/interfaces";

const drawerWidth = 80;

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  justifyContent: "flex-end",
}));

interface HomePageProps {
  layout: LayoutPageProps;
}

export default function LeftNavBar({layout}:HomePageProps) {
  const router = useRouter();
  const { user, profile,userProfile }: any = useAuth();
  const { locale } = router;

  const menu = [
    {
      text: layout?.nav_bar?.home[locale as string],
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
      text: layout?.nav_bar?.messages[locale as string],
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
      text: layout?.nav_bar?.favorites[locale as string],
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
      text: layout?.nav_bar?.teams[locale as string],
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
      text: layout?.nav_bar?.connection[locale as string],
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

  const [open, setOpen] = useState(false);
  const [logType, setLogType] = useState(true);

  const handleOpen = () => setOpen(true);
  const handleLogClose = () => setOpen(false);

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
      console.log("Profile");
      
    } else {
      if ((path === "/messages" || path === '/favorites' || path === '/team') && !userProfile) {
        setOpenProfile(true)
        setOpen(true)
        //setSelectedIndex(index);
      } else {
        router.push(`/${locale}${path}`);
        setSelectedIndex(index);
      }
    }
    localStorage.setItem("selectedIndex", JSON.stringify(index));
  };

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedIndex(newValue);
  };

  const matches = useMediaQuery("(max-width:768px)");
  
  // useEffect(() => {
  //   if(router.asPath.includes("property") || router.asPath.includes("team") || router.asPath.includes("favorites") || router.asPath.includes("messages")){
  //     setSelectedIndex(0);
  //   }
  // }, [router.asPath, router.isReady]);

  if (router.asPath.includes("/invite-login") || router.asPath.includes("property") || router.asPath.includes("review") || router.asPath.includes("profile") || router.asPath.includes("/account-listings") || router.asPath.includes("account-settings")){
    return <></>;
  }

  return matches ? (
    <>
      <Paper
        sx={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 5000 }}
        elevation={3}
      >
        <BottomNavigation value={selectedIndex}>
          {menu.map((item, index) =>
            item.path === "/messages" && !user ? 
              null
             : (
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
                      width: "48px",
                      height: "48px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      padding: 0,
                      "&:hover": {
                        backgroundColor: "#8771D1",
                        borderRadius: "8px",
                        height: "48px",
                      },
                      "&.Mui-selected": {
                        backgroundColor: "#8771D1",
                        borderRadius: "8px",
                        height: "48px",
                        "&:hover": {
                          backgroundColor: "#8871d1",
                        },
                      },
                      "& .MuiListItemIcon-root": {
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      },
                    }}
                  >
                    <ListItemIcon>
                      {selectedIndex === index ? item.selectedIcon : item.icon}
                    </ListItemIcon>
                  </ListItem>
                }
              />
            )
          )}
        </BottomNavigation>
        <Dropdown>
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
        {!profile && (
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
                  logType={false} loginData={layout.loginModal} signupData={layout.signupModal}                  
                />
              </DialogContent>
            </ModalDialog>
          </Modal>
        )}
      </Paper>
    </>
  ) : (
    <>
      <Drawer
        sx={{
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: "80px",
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
            .map((item, index) =>
              (item.path === "/messages" && !profile) || (item.path === '/team' && profile?.role === 'individual') ? 
                  null : (
                <Tooltip
                  key={index}
                  title={item.text}
                  arrow
                  placement="bottom"
                  sx={{}}
                >
                  <ListItem
                    button
                    key={item.text}
                    selected={selectedIndex === index}
                    onClick={() => handleNavigation(item.path, index, locale)}
                    sx={{
                      width: "48px",
                      height: "48px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      "&:hover": {
                        backgroundColor: "#8771D1",
                        borderRadius: "8px",
                        width: "48px",
                        height: "48px",
                      },
                      "&.Mui-selected": {
                        backgroundColor: "#8771D1",
                        borderRadius: "8px",
                        width: "48px",
                        height: "48px",
                        "&:hover": {
                          backgroundColor: "#8871d1",
                        },
                      },
                      "& .MuiListItemIcon-root": {
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        minWidth: 0,
                      },
                    }}
                  >
                    <ListItemIcon>
                      {selectedIndex === index ? item.selectedIcon : item.icon}
                    </ListItemIcon>
                  </ListItem>
                </Tooltip>
              )
            )}
        </List>
      </Drawer>
      <Modal
        open={open}
        sx={{ zIndex: 11000, overflow: "scroll" }}
        onClose={handleLogClose}
      >
        <ModalDialog
          sx={{
            width: "450px",
          }}
        >
          <DialogContent>
            <AuthModal closeDialog={handleLogClose} logType={logType} loginData={layout.loginModal} signupData={layout.signupModal} />
          </DialogContent>
        </ModalDialog>
      </Modal>
    </>
  );
}
