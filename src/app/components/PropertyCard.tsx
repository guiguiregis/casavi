/* eslint-disable @next/next/no-img-element */
import * as React from "react";
import AspectRatio from "@mui/joy/AspectRatio";
import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import CardOverflow from "@mui/joy/CardOverflow";
import Divider from "@mui/joy/Divider";
import Typography from "@mui/joy/Typography";
import IconButton from "@mui/joy/IconButton";
import Link from "@mui/joy/Link";
import Favorite from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { Property, UserProfile } from "../utils/interfaces";
import useUsers from "@/app/contexts/useUsers";
import useFindById from "../contexts/useFindById";
import IconComponent from "./IconComponent";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { CardCover } from "@mui/joy";
import { useAuth } from "../contexts/AuthContext";

interface PropertyCardProps {
  property: Property | any;
  locale: any;
}

export default function PropertyCard({ property, locale }: PropertyCardProps) {
  const { user, loadingUser, setLoadingUser, error } = useUsers({
    id: property.owner_id,
  });
  const {
    userProfile,
    profile,
    updateUser,
    setLoadingProfile,
    loadingProfile,
  }: any = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((current) => (current + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (current) =>
        (current - 1 + property.images.length) % property.images.length
    );
  };

  const handleDotClick = (index: any) => {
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
    if (favorites.includes(id)) {
      setIsFavorite(false);
    } else {
      favorites.push(id);
      setIsFavorite(true);
      setLoadingProfile(true);
    }
    const newUser: UserProfile = {
      ...user,
      user_id: profile?.user_id,
      favorite_properties: favorites,
      first_name: profile?.first_name || "",
      last_name: profile?.last_name || "",
      email: profile?.email || "",
      role: profile?.role || "",
      company: profile?.company || "",
      avatar: profile?.avatar || "",
      contact_information: {
        phone_number: profile?.contact_information.phone_number || "",
        address: profile?.contact_information.address || "",
        city: profile?.contact_information.city || "",
        state: profile?.contact_information.state || "",
        zip_code: profile?.contact_information.zip_code || "",
      },
      created_at: property?.created_at || "",
      updated_at: new Date().toISOString(),
    };

    updateUser(newUser);
  }

  function RemoveFavorite(id: string) {
    // throw new Error("Function not implemented.");
    console.log("Remove Favorite");

    let favorites = profile?.favorite_properties || [];
    if (favorites.includes(id)) {
      favorites = favorites.filter((fav: any) => fav !== id);
      console.log(favorites);
      setIsFavorite(false);
      setLoadingProfile(true);
    } else {
      setIsFavorite(true);
    }
    const newUser: UserProfile = {
      ...user,
      user_id: profile?.user_id,
      favorite_properties: favorites,
      first_name: profile?.first_name || "",
      last_name: profile?.last_name || "",
      email: profile?.email || "",
      role: profile?.role || "",
      company: profile?.company || "",
      avatar: profile?.avatar || "",
      contact_information: {
        phone_number: profile?.contact_information.phone_number || "",
        address: profile?.contact_information.address || "",
        city: profile?.contact_information.city || "",
        state: profile?.contact_information.state || "",
        zip_code: profile?.contact_information.zip_code || "",
      },
      created_at: property?.created_at || "",
      updated_at: new Date().toISOString(),
    };
    updateUser(newUser);
  }

  return (
    !loadingUser && (
      <Card variant="solid" sx={{ width: "auto", backgroundColor: "white" }}>
        <AspectRatio ratio="1">
          <Box
            sx={{
              position: "absolute",
              //top: "0.5rem",
              top: "45%",
              left: "50%",
              height: "5px",
              transform: "translateX(-50%)",
              display: "flex",
              zIndex: 2,
            }}
          >
            {property.images.map(
              (_: any, index: React.Key | null | undefined) => (
                <IconButton
                  key={index}
                  onClick={() => handleDotClick(index)}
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
              )
            )}
          </Box>
          <CardCover>
            <Link href={`/property/${property.id}`} overlay>
              <img
                src={property.images[currentImageIndex].link}
                alt="property image"
                loading="lazy"
              />
            </Link>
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
            right: "1.7rem",
            top: ".7rem",
            transform: "translateY(50%)",
            color: "black",
          }}
          onClick={() => {
            if (!isFavorite) AddFavorite(property.id);
            else {
              RemoveFavorite(property.id);
            }
          }}
        >
          {isFavorite && profile ? (
            <Favorite
              sx={{
                color: "#8771D1",
              }}
            />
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
            left: "1.7rem",
            top: "1.0rem",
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
            left: "1.7rem",
            top: "2.9rem",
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
            <Link
              href={`/property/${property.id}`}
              overlay
              underline="none"
              sx={{
                color: "black",
              }}
            >
              {property.title}
            </Link>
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
            <IconComponent
              src="/images/location.png"
              alt="Location"
              width={16}
              height={16}
            />
            <Link
              href={`/property/${property.id}`}
              sx={{
                color: "#84878E",
              }}
            >
              {property?.address.street}
            </Link>
          </Typography>
          <Typography level="body-sm">
            <Link
              href={`/property/${property.id}`}
              sx={{
                color: "#84878E",
              }}
            >
              {locale === "es" ? "Por" : "By"} {user!.first_name}
            </Link>
          </Typography>
          <Typography level="title-md">
            <Link
              href={`/property/${property.id}`}
              overlay
              underline="none"
              sx={{
                color: "black",
              }}
            >
              ${" "}
              {property.price[0] === property.price[1]
                ? property.price[0]
                : property.price[0] +
                  " - " +
                  property.price[property.price.length - 1]}
            </Link>
          </Typography>
        </CardContent>
        {/* <CardOverflow variant="soft">
        <Divider inset="context" />
        <CardContent orientation="horizontal">
          <Typography level="body-xs">6.3k views</Typography>
          <Divider orientation="vertical" />
          <Typography level="body-xs">1 hour ago</Typography>
        </CardContent>
      </CardOverflow> */}
      </Card>
    )
  );
}
