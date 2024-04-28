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
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Property } from "../utils/interfaces";
import useUsers from "@/app/contexts/useUsers";
import useFindById from "../contexts/useFindById";
import IconComponent from "./IconComponent";

interface PropertyCardProps {
  property: Property;
  locale: any;
}

export default function PropertyCard({ property,locale }: PropertyCardProps) {

  // const { data , error } = await supabase
  //   .from("Users")
  //   .select("*")
  //   // Filters
  //   .eq("user_id", property.owner_id).select();

  //   console.log(data);

  const { user, loadingUser, error } = useUsers({ id: property.owner_id });
  // const { db, loadingDB, errorDB } = useFindById({
  //   name: "Companies",  
  //   filter: "property_id",
  //   id: property.property_id,
  // });

  console.log(user,loadingUser);
  
    

  return (
    !loadingUser && (
      <Card variant="solid" sx={{ width: "100%", backgroundColor:'white' }}>
      {/* <CardOverflow sx={{p:3}}> */}
        <AspectRatio ratio="1.1" >
          <img
            src={property.images![0].link}
            srcSet={property.images![0].link}
            loading="lazy"
            alt=""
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
      {/* </CardOverflow> */}
      <CardContent>
        <Typography level="title-md">
          <Link href="#multiple-actions" overlay underline="none"  sx={{
            color: "black",
          }}>
            {property.title}
          </Link>
        </Typography>
        <Typography level="body-sm" sx={{
          display: "flex",
          alignItems: "center",
          color: "black",
        }}>
          <IconComponent  src="/images/location.png" alt="Location" width={16} height={16} />
          <Link href="#multiple-actions" sx={{
            color: "#84878E",
          }}>{property?.address.street}</Link>
        </Typography>
        <Typography level="body-sm">
          <Link href="#multiple-actions"  sx={{
            color: "#84878E",
          }}>{locale === 'es'? 'Por' : 'By'} {user!.first_name}</Link>
        </Typography>
        <Typography level="title-md">
          <Link href="#multiple-actions" overlay underline="none"  sx={{
            color: "black",
          }}>
            $ {property.price.length === 1 ? property.price[0] :
              property.price[0] + " - " + property.price[property.price.length - 1]}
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
