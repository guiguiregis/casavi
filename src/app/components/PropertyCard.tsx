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
import { Property, UserProfile } from "../utils/interfaces";
import useUsers from "@/app/contexts/useUsers";
import { useAuth } from "../contexts/AuthContext";
import { Box } from "@mui/material";
import { CardCover } from "@mui/joy";

interface PropertyCardProps {
  property: Property | any;
  locale: any;
  setOpen?: any;
  cardType?: string;
}

export default function PropertyCard({
  property,
  locale,
  setOpen,
  cardType,
}: PropertyCardProps) {
  const { user, loadingUser } = useUsers({
    id: property.owner_id,
  });
  const {
    profile,
    updateUser,
    setLoadingProfile,
  }: any = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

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
    }
  }, [profile, property]);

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

  return (
    !loadingUser && (
      // <Link href={`/property/${property.id}`} passHref>
        <Card
          variant="solid"
          sx={{ width: cardType === 'info' ? "200px" : 'auto', backgroundColor: "white", textDecoration: "none", 
            padding: cardType === 'info' ? "0px" : 1.5,
            cursor: "pointer",
           }}
          component="a"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            window.location.href = `/property/${property.id}`;
          }}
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
              zIndex: 2,
              borderRadius: "50%",
              right: cardType === 'info' ? "1rem" : "1.7rem",
              top: cardType === 'info' ? ".05rem" : ".7rem",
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
              left: cardType === 'info' ? "0.9rem" : "1.7rem",
              top: cardType === 'info' ? "0.5rem" : "1.0rem",
              transform: "translateY(50%)",
            }}
          >
            {property.status}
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
              left: cardType === 'info' ? "0.9rem" : "1.7rem",
              top: cardType === 'info' ? "2.4rem" : "2.9rem",
              transform: "translateY(50%)",
            }}
          >
            {property.state}
          </Typography>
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
              <Link
                href={`/property/${property.id}`}
                
              >
                {locale === "es" ? "Por" : "By"} {user!.first_name}
              </Link>
            </Typography>
            <Typography level="title-md">${property.price[0]}</Typography>
          </CardContent>
        </Card>
      // </Link>
    )
  );
}
