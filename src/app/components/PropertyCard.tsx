/* eslint-disable @next/next/no-img-element */
import * as React from "react";
import { useEffect, useState } from "react";
import AspectRatio from "@mui/joy/AspectRatio";
import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import Typography from "@mui/joy/Typography";
import IconButton from "@mui/joy/IconButton";
import Link from "next/link";
import Favorite from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { Filter, LayoutPageProps, Property, UserProfile } from "../utils/interfaces";
import useUsers from "@/app/contexts/useUsers";
import { useAuth } from "../contexts/AuthContext";
import { Box, CardActions } from "@mui/material";
import { CardCover, Dropdown, Menu, MenuButton, MenuItem } from "@mui/joy";
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import dayjs from "dayjs";

interface PropertyCardProps {
  property: Property | any;
  locale: any;
  setOpen?: any;
  cardType?: string;
  loading?: boolean;
  setLoading?: any;
  realtorMode?: boolean;
  onDraft?: (property:Property) => void;
  onDelistEnlist?: (property:Property) => void;
  texts: LayoutPageProps;
}

export default function PropertyCard({
  property,
  locale,
  setOpen,
  cardType,
  loading,
  setLoading,
  realtorMode,
  onDraft,
  onDelistEnlist,
  texts,
}: PropertyCardProps) {
  const { user, loadingUser } = useUsers({
    id: property.owner_id,
  });
  const { profile, updateUser, setLoadingProfile }: any = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleDotClick = (index: number, event: React.MouseEvent) => {
    event.stopPropagation();
    setCurrentImageIndex(index);
  };

  useEffect(() => {
    if (profile) {
      const favorites = profile.favorite_properties;
      if (favorites)
        setIsFavorite(
          profile.favorite_properties.includes(property.id as string)
        );
      if (setLoading) {
        setLoading(loadingUser);
      }
    }
  }, [loadingUser, profile, property.id, setLoading]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setOpenMenu(true);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setOpenMenu(false);
  };

  const handleCardClick = () => {
    window.location.href = `/property/${property.id}`;
  };

  function daysLeft() {
    const created = dayjs(property?.created_at);
    const thirty_days_later = created.add(30, "days");
    const today = dayjs();
    const days_left = thirty_days_later.diff(today, "days");
    return days_left;
  }

  function AddFavorite(id: string) {
    let favorites = profile?.favorite_properties || [];
    if (!favorites.includes(id)) {
      favorites.push(id);
      setIsFavorite(true);
      setLoadingProfile(true);
    }

    const newUser: UserProfile = {
      ...profile,
      favorite_properties: favorites,
    };

    updateUser(newUser);
  }

  function RemoveFavorite(id: string) {
    let favorites = profile?.favorite_properties || [];
    if (favorites.includes(id)) {
      favorites = favorites.filter((fav: string) => fav !== id);
      setIsFavorite(false);
      setLoadingProfile(true);
    }

    const newUser: UserProfile = {
      ...profile,
      favorite_properties: favorites,
    };

    updateUser(newUser);
  }

  return !loadingUser && (
    <Card
      variant="solid"
      sx={{
        width: cardType === "info" ? "200px" : "auto",
        backgroundColor: "white",
        textDecoration: "none",
        padding: cardType === "info" ? "0px" : 1.5,
        cursor: "pointer",
        position: 'relative',
      }}
    >
      {realtorMode && (
        <CardActions sx={{
          height: 4,
          padding: 0,
          //paddingTop: .2,
          //margin: 0,
          display: 'flex',
          justifyContent: 'flex-end',
        }}>
          <Dropdown>
          <MenuButton
            sx={{
              padding: 0,
              margin: 0,
              border: "none",
              '&:hover': {
                backgroundColor: 'transparent'
              },
            }}
          >
            <MoreHorizIcon />
          </MenuButton>
          <Menu
            sx={{
              zIndex: 10000,
              width: 'fit-content',
              borderRadius: "12px",
              boxShadow: "none",
              px: 1,
              right: 10,
            }}
          >
            <MenuItem
             sx={{
              color: "#535861",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "14px",
              padding: "8px",
              "&:hover": {
                backgroundColor: "#f5f5f5",
                borderRadius: "8px",
              },
              "&.MuiMenuItem-root": {
                color: "#535861",
              },
            }}
             onClick={() => { onDraft !== undefined && onDraft(property); handleMenuClose(); }}>{property.draft ? texts.filter_undraft_title[locale]:texts.filter_draft_title[locale]}</MenuItem>
            <MenuItem 
            sx={{
              color: "#535861",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "14px",
              padding: "8px",
              "&:hover": {
                backgroundColor: "#f5f5f5",
                borderRadius: "8px",
              },
              "&.MuiMenuItem-root": {
                color: "#535861",
              },
            }}
            onClick={() => { onDelistEnlist !== undefined && onDelistEnlist(property); handleMenuClose(); }}>
              {property.listing_status === 'listed' ? texts.filter_delisted_title[locale] : texts.filter_listed_title[locale]}
            </MenuItem>
          </Menu>
        </Dropdown>
        </CardActions>
      )}
      <Box
      onClick={handleCardClick}
      >
        <AspectRatio ratio="1">
        <Box
          sx={{
            position: "absolute",
            top: "45%",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            zIndex: 2,
          }}
        >
          {property.images.map((_: any, index: number) => (
            <IconButton
              key={index}
              onClick={(event) => handleDotClick(index, event)}
              sx={{
                borderRadius: "50%",
                minWidth: currentImageIndex === index ? "8px" : "6px",
                minHeight: currentImageIndex === index ? "8px" : "6px",
                paddingInline: 0,
                backgroundColor:
                  currentImageIndex === index ? "white" : "#9797976c",
                "&:not(:last-of-type)": {
                  marginRight: 1,
                },
              }}
            />
          ))}
        </Box>
        <CardCover>
          <img
            src={property.images[currentImageIndex].link}
            alt="property image"
            loading="lazy"
          />
        </CardCover>
        <CardCover
          sx={{
            background:
              "linear-gradient(to top, rgba(0, 0, 0, 0.736), rgba(0,0,0,0) 100px), linear-gradient(to top, rgba(0, 0, 0, 0.075), rgba(0,0,0,0) 200px)",
          }}
        />
      </AspectRatio>
      <IconButton
        aria-label="Like"
        size="md"
        sx={{
          backgroundColor: "white",
          position: "absolute",
          zIndex: 3,
          borderRadius: "50%",
          right: cardType === "info" ? "1rem" : "1.7rem",
          top: cardType === "info" ? ".05rem" : "1.2rem",
          transform: "translateY(50%)",
          color: "black",
        }}
        onClick={(event) => {
          event.stopPropagation();
          if (!profile) {
            setOpen(true);
            return;
          }
          if (!isFavorite) AddFavorite(property.id);
          else RemoveFavorite(property.id);
        }}
      >
        {isFavorite ? (
          <Favorite sx={{ color: "#8771D1" }} />
        ) : (
          <FavoriteBorderIcon />
        )}
      </IconButton>
      <Typography
        sx={{
          fontFamily: "Poppins",
          fontWeight: "medium",
          fontSize: "10px",
          color: "#8771D1",
          gap: 1,
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          py: 0.5,
          px: 1,
          position: "absolute",
          zIndex: 2,
          left: cardType === "info" ? "0.9rem" : "1.7rem",
          top: cardType === "info" ? "0.5rem" : "1.7rem",
          transform: "translateY(50%)",
        }}
      >
        {texts?.filters.propertySellingStatus.options.filter((option) => option.label['en'] === property.status)[0].label[locale as string]}
      </Typography>
      <Typography
        sx={{
          fontFamily: "Poppins",
          fontWeight: "medium",
          fontSize: "10px",
          color: "#8771D1",
          gap: 1,
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          py: 0.5,
          px: 1,
          position: "absolute",
          zIndex: 2,
          left: cardType === "info" ? "0.9rem" : "1.7rem",
          top: cardType === "info" ? "2.4rem" : "3.7rem",
          transform: "translateY(50%)",
        }}
      >
        {texts?.filters.status.options.filter((option) => option.label['en'] === property.state)[0].label[locale as string]}
      </Typography>
      {realtorMode && <Typography
        sx={{
          fontFamily: "Poppins",
          fontWeight: "medium",
          fontSize: "10px",
          color: "#ffffff",
          gap: 1,
          backgroundColor: "#8771D1",
          borderRadius: "12px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          py: 0.5,
          px: 1,
          position: "absolute",
          zIndex: 2,
          left: cardType === "info" ? "0.9rem" : "1.7rem",
          top: cardType === "info" ? "2.4rem" : "5.7rem",
          transform: "translateY(50%)",
        }}
      >
        {property.listing_status === 'listed' ?
         daysLeft() > 1 ? `${daysLeft()} ${texts.filters.daysLeft.dayLeftPlural[locale]}` : daysLeft() === 1 ? `${daysLeft()} ${texts.filters.daysLeft.dayLeftSingular[locale]}` : `${texts.filters.listedTitle[locale]}` :
          `${texts.filters.listedTitle[locale]}`
        }
      </Typography>}
      <CardContent>
        <Typography
          level="title-md"
          sx={{
            whiteSpace: "nowrap",
            overflow: "hidden",
            maxWidth: "90%",
            textOverflow: "ellipsis",
          }}
        >
          {property.title}
        </Typography>
        <Typography
          level="body-sm"
          sx={{
            display: "flex",
            alignItems: "center",
            whiteSpace: "nowrap",
            overflow: "hidden",
            maxWidth: "90%",
            textOverflow: "ellipsis",
          }}
        >
          {property?.address.street}
        </Typography>
        <Typography level="body-sm">
          <Link href={`/property/${property.id}`}>
            {locale === "es" ? "Por" : "By"} {user!.first_name}
          </Link>
        </Typography>
        <Typography level="title-md">${property.price[0]}</Typography>
      </CardContent>
      </Box>
    </Card>
  );
}
