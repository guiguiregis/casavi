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
import { Property } from "../utils/interfaces";
import useUsers from "@/app/contexts/useUsers";
import useFindById from "../contexts/useFindById";
import IconComponent from "./IconComponent";
import { Box } from "@mui/material";
import { useState } from "react";
import { CardCover } from "@mui/joy";

interface PropertyCardProps {
  property: Property | any;
  locale: any;
}

export default function PropertyCard({ property, locale }: PropertyCardProps) {
  const { user, loadingUser, error } = useUsers({ id: property.owner_id });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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

  return (
    !loadingUser && (
      <Card variant="solid" sx={{ width: "100%", backgroundColor: "white" }}>
        <AspectRatio ratio="1.1">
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
          aria-label="Like minimal photography"
          size="md"
          variant="solid"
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
        >
          <FavoriteBorderIcon />
        </IconButton>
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
