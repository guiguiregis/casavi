/* eslint-disable @next/next/no-img-element */
// src/app/components/LeftNavBar.tsx
import { useState } from 'react';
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

const drawerWidth = 80;

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  justifyContent: "flex-end",
}));

export default function LeftNavBar() {
  const router = useRouter();
  const { locale } = router;
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleNavigation = (path: string,index:any,locale:any) => {
    router.push(`/${locale}${path}`);
    setSelectedIndex(index);
  };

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
          src="/images/Message.svg"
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
  ];

  return (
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
        {menu.map((item, index) => (
          <ListItem
            button
            key={item.text}
            selected={selectedIndex === index}
            onClick={() => handleNavigation(item.path, index,locale)}
            sx={{
              width: '48px', // adjust the width to match your screenshot
              height: '48px', // adjust the height to match your screenshot
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',

              '&:hover': {
                backgroundColor: '#8771D1', // adjust the color to match your screenshot
                borderRadius: '8px', // adjust the border radius to match your screenshot
                width: '48px', // adjust the width to match your screenshot
                height: '48px', // adjust the height to match your screenshot
              },
              '&.Mui-selected': {
                backgroundColor: '#8771D1', // adjust the color to match your screenshot
                borderRadius: '8px', // adjust the border radius to match your screenshot
                width: '48px', // adjust the width to match your screenshot
                height: '48px', // adjust the height to match your screenshot
                '&:hover': {
                  backgroundColor: '#8871d1', // adjust the color for hover on selected item
                }
              },
              '& .MuiListItemIcon-root': {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minWidth: 0 // this is to prevent default MUI styles
              }
            }}
          >
            <ListItemIcon>
              {selectedIndex === index ? item.selectedIcon : item.icon}
            </ListItemIcon>
          </ListItem>
        ))}
      </List>
      {/* Add more items or sections here */}
    </Drawer>
  );
}
