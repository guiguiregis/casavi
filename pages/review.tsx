/* eslint-disable @next/next/no-img-element */
import { useAuth } from "@/app/contexts/AuthContext";
import useProperties from "@/app/contexts/useProperties";
import { use, useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Container,
  Stack,
  Chip,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Link,
  CardCover,
  Alert,
  Modal,
  ModalDialog,
  DialogContent,
  Dropdown,
  MenuButton,
  Menu,
  MenuItem,
} from "@mui/joy";
import { useRouter } from "next/router";
import {
  Avatar,
  IconButton,
  ImageList,
  ImageListItem,
  OutlinedInput,
  Typography,
  useMediaQuery,
} from "@mui/material";
import {
  ArrowBack,
  Add,
  OpenInNew,
  Send,
  SendRounded,
  OpenInNewOffRounded,
  OpenInNewRounded,
  CheckCircleOutline,
} from "@mui/icons-material";
import IconComponent from "@/app/components/IconComponent";
import useUsers from "@/app/contexts/useUsers";
import { LayoutPageProps, ProfileLayoutPageProps, PropertyLayoutPageProps, UserProfile } from "@/app/utils/interfaces";
import PropertyCard from "@/app/components/PropertyCard";
import CsGoogleMap from "@/app/components/GoogleMaps";
import WestRoundedIcon from "@mui/icons-material/WestRounded";
import FilterRoundedIcon from "@mui/icons-material/FilterRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import ChatBubbleRoundedIcon from "@mui/icons-material/ChatBubbleRounded";
import AuthModal from "@/app/components/AuthModal";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import supabase from "lib/supabaseClient";
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";
import { propertyLayoutQuery } from "helpers/queries/propertyLayoutQuery";
import dayjs from "dayjs";
import { deepPurple } from "@mui/material/colors";
import { profilePageLayoutQuery } from "helpers/queries/profileLayoutQuery";

// Define a Property interface
interface Property {
  title: string;
  description: string;
  type: string[];
  status: string;
  rental_option: string;
  price: number[];
  size: number;
  bedrooms: number;
  bathrooms: number;
  address: any;
  geolocation: { lat: number; lng: number };
  owner_id: string;
  amenities: string[];
  images: { link: string; featured: boolean }[];
  sold: boolean;
  state: string;
  user: UserProfile;
  listing_status: string;
  created_at: string;
  moving_date: string;
}

interface HomePageProps {
  layout: LayoutPageProps;
  propertyLayout: PropertyLayoutPageProps;
  profileLayout: ProfileLayoutPageProps;
}

const ReviewPage = ({layout,propertyLayout,profileLayout}:HomePageProps) => {
  const router = useRouter();
  const { push, locale } = router;
  const matches = useMediaQuery("(max-width:600px)");
  const [property, setPropertyData] = useState<Property | null>(null);
  const [showBookCallForm, setShowBookCallForm] = useState(false);

  const bookingFormRef = useRef<HTMLDivElement | null>(null);
 
  const { userProfile, profile, updateUser, setLoadingProfile }: any =
    useAuth();
  
  const listingOptions = [
    {
      text: propertyLayout.property_options[0].label[locale as string],
      onClick: () => {
        //push(`/profile/${user?.user_id}`);
      },
    },
    {
      text: property?.listing_status === "listed" ? propertyLayout.property_options[1].label[locale as string] :propertyLayout.property_options[2].label[locale as string],
      onClick: () => {
        //push(`/profile/${user?.user_id}`);
      },
    },
  ];

  function capitalizeFirstLetter(string: string) {
    if (!string) return "";
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  

  function daysLeft() {
    const created = dayjs(property?.created_at);
    const thirty_days_later = created.add(30, "days");
    const today = dayjs();
    const days_left = thirty_days_later.diff(today, "days");
    return days_left;
  }

  useEffect(() => {
    if (router.query.data) {
      try {
        const data = JSON.parse(
          decodeURIComponent(router.query.data as string)
        );
        setPropertyData(data);
      } catch (error) {
        console.error("Failed to parse property data:", error);
      }
    }
  }, [router.query.data]);

  if (!property) return <p>Loading...</p>;

  return (
    <Container maxWidth="xl">
      <Stack
        mx={2}
        mt={12}
        mb={22}
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 1, sm: 2, md: 5 }}
        justifyContent="center"
      >
        <Box sx={{ width: { xs: "100%", sm: "50%" } }}>
          {/* Image Gallery */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              pb: 1,
            }}
          >
            <Button
              startDecorator={<WestRoundedIcon />}
              sx={{
                backgroundColor: "transparent",
                color: "#8771D1",
                border: "none",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "transparent",
                  color: "#8771D1",
                  border: "1px solid #8771D1",
                },
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontFamily: "Poppins",
                }}
              >
                {propertyLayout.back_button_text[locale as string]}
              </Typography>
            </Button>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Button
                startDecorator={<FavoriteBorderRoundedIcon />}
                sx={{
                  backgroundColor: "transparent",
                  color: "#8771D1",
                  border: "1px solid #8771D1",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#8771D1",
                    color: "white",
                    //border: "1px solid #8771D1",
                  },
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    display: { xs: "none", md: "block", sm: "none" },
                    fontFamily: "Poppins",
                  }}
                >
                  {propertyLayout.favorite_button_text[locale as string]}
                </Typography>
              </Button>

              <Button
                endDecorator={<SendRounded />}
                sx={{
                  backgroundColor: "transparent",
                  color: "#8771D1",
                  border: "1px solid #8771D1",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#8771D1",
                    color: "white",
                    //border: "1px solid #8771D1",
                  },
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    display: { xs: "none", md: "block", sm: "none" },
                    fontFamily: "Poppins",
                  }}
                >
                  {propertyLayout.share_button_text[locale as string]}
                </Typography>
              </Button>

              {profile && profile?.role === "realtor" && (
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
                    <MoreHorizIcon
                      fontSize="large"
                      sx={{
                        color: "#8771D1",
                        border: "1px solid #8771D1",
                        borderRadius: "8px",
                        px: 1,
                      }}
                    />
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
                    {listingOptions.map((item, index) => (
                      <MenuItem
                        key={index}
                        //onClick={item.onClick}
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
              )}
            </Box>
          </Box>
          <Card
            sx={{
              border: "none",
              boxShadow: "none",
              backgroundColor: "transparent",
              padding: 0,
            }}
          >
            <CardCover>
              <Box>
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    m: 2,
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: "medium",
                      fontSize: "15px",
                      color: "#8771D1",
                      gap: 1,
                      backgroundColor: "#ffffff",
                      borderRadius: 2,
                      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      py: 0.5,
                      px: 2,
                    }}
                  >
                    {layout.filters.propertySellingStatus.options.filter(c => c.label['en'] === property.status)[0].label[locale as string]}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: "medium",
                      fontSize: "15px",
                      color: "#8771D1",
                      gap: 1,
                      backgroundColor: "#ffffff",
                      borderRadius: 2,
                      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      py: 0.5,
                      px: 2,
                    }}
                  >
                    {property.rental_option
                          ? layout.filters.rentalOptions.options.filter(c => c.label['en'] === property.rental_option)[0].label[locale as string]
                          : layout.filters.status.options.filter(c => c.label['en'] === property.state)[0].label[locale as string]}
                  </Typography>
                </Box>
                {property.images.length > 0 && (
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                      m: 2,
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Button
                      startDecorator={<FilterRoundedIcon />}
                      sx={{
                        backgroundColor: "#8771D1",
                        color: "#ffffff",
                        border: "none",
                        textTransform: "none",
                        "&:hover": {
                          backgroundColor: "#8771D1",
                          color: "#ffffff",
                          border: "1px solid #8771D1",
                        },
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: "Poppins",
                          fontWeight: "medium",
                          color: "#ffffff",
                        }}
                      >
                        {propertyLayout.view_button_text[locale as string]} ({property.images.length})
                      </Typography>
                    </Button>
                  </Box>
                )}
              </Box>
            </CardCover>
            <img
              src={property.images[0]?.link || ""}
              alt={"Property Image"}
              style={{
                width: "100%",
                height: "388px",
                objectFit: "cover",
                borderRadius: 10,
              }}
            />
          </Card>
          {/* {matches && ( */}
          <Grid container spacing={1} mt={0.5}>
            {property.images.slice(1, 6).map((image, index) => (
              <Grid xs={4} sm={4} key={index}>
                <Card
                  sx={{
                    border: "none",
                    boxShadow: "none",
                    backgroundColor: "transparent",
                    padding: 0,
                  }}
                >
                  <img
                    src={image.link}
                    alt={`property image ${index}`}
                    style={{
                      width: "100%",
                      height: !matches ? "auto" : "150px",
                      objectFit: "cover",
                      borderRadius: 10,
                    }}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
          {/* )} */}
        </Box>
        {/*  */}
        <Box sx={{ pt: 6, width: { xs: "100%", sm: "50%" } }}>
          {/* Property Details */}
          {/* Title */}
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontWeight: "medium",
              fontSize: "32px",
            }}
          >
            {property.title}
          </Typography>
          {/* Address */}
          <Typography
            sx={{
              color: "#6C7077",
              display: "flex",
              alignItems: "flex-start",
              fontFamily: "Poppins",
              fontSize: "16px",
              fontWeight: "regular",
            }}
          >
            <Link
              href="#map"
              underline="none"
              sx={{ color: "inherit", gap: 1 }}
            >
              <IconComponent
                src="/images/location.png"
                alt="Location"
                width={20}
                height={20}
              />
              {property.address.street}, {property.address.city}{" "}
              {property.address.state}
              {/* {property.address.country} */}
            </Link>
          </Typography>
          {/* Price */}
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontWeight: "medium",
              fontSize: "24px",
              mt: 0.5,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            {`$${property.price[0]}`}
          </Typography>
          {/* Owner */}
          {/* Contact */}
          {/* {showBookCallForm && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  textAlign: "left",
                  width: "100%",
                }}
              >
                {locale === "es"
                  ? "Información de Contacto"
                  : "Your Contact Information"}
              </Typography>
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "row",
                  gap: ".4rem",
                  textAlign: "center",
                }}
              >
                <OutlinedInput
                  //label="First Name"
                  placeholder="First Name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  fullWidth
                  sx={{
                    borderRadius: "12px",
                  }}
                />
                <OutlinedInput
                  //label="Last Name"
                  placeholder="Last Name"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  fullWidth
                  sx={{
                    borderRadius: "12px",
                  }}
                />
              </Box>
              <OutlinedInput
                //label="Email"
                placeholder="Phone Number"
                type="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
              <OutlinedInput
                //label="Email"
                placeholder="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
              <Button
                sx={{
                  height: "100%",
                  backgroundColor: "#8871d11e",
                }}
                onClick={() => {
                  BookCall();
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: "medium",
                    fontSize: "16px",
                    color: "#8871d1",
                  }}
                >
                  {locale === "es" ? "Enviar" : "Send"}
                </Typography>
              </Button>
            </Box>
          )} */}
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontWeight: "medium",
              fontSize: "18px",
              mt: 4,
              mb: 3,
            }}
          >
            {propertyLayout.keypoint_title[locale as string]}
          </Typography>
          <Stack
            direction="row"
            spacing={2}
            mt={2}
            flexWrap="wrap"
            useFlexGap
            sx={{
              fontFamily: "Poppins",
            }}
          >
            <Box
              sx={{
                width: "auto",
                height: 64,
                backgroundColor: "#8871d117",
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "Poppins",
                fontWeight: "medium",
                fontSize: "16px",
                //py: 1,
                px: 2,
                gap: 0.5,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "14px",
                  color: "#6C7077",
                }}
              >
                {layout.filters.propertyType.title[locale as string]}
              </Typography>
              {capitalizeFirstLetter(
                    layout.filters.propertyType.options.filter(c => c.label['en'].toLowerCase().includes(property.type[0].toLowerCase()))[0].label[locale as string]//property.type[0]
                  )}
            </Box>
            <Box
              sx={{
                width: "auto",
                height: 64,
                backgroundColor: "#8871d117",
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "Poppins",
                fontWeight: "medium",
                fontSize: "16px",
                px: 2,
                gap: 0.5,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "14px",
                  color: "#6C7077",
                }}
              >
                {layout.filters.status.title[locale as string]}
              </Typography>
              {capitalizeFirstLetter(
                    layout.filters.status.options.filter(c => c.label['en'] === property.state)[0].label[locale as string]
                  )}
            </Box>
            <Box
              sx={{
                width: "auto",
                height: 64,
                backgroundColor: "#8871d117",
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "Poppins",
                fontWeight: "medium",
                fontSize: "16px",
                //py: 1,
                px: 2,
                gap: 0.5,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "14px",
                  color: "#6C7077",
                }}
              >
                {layout.filters.bedroomTitle[locale as string]}
              </Typography>
              {property.bedrooms}
            </Box>
            <Box
              sx={{
                width: "auto",
                height: 64,
                backgroundColor: "#8871d117",
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "Poppins",
                fontWeight: "medium",
                fontSize: "16px",
                //py: 1,
                px: 2,
                gap: 0.5,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "14px",
                  color: "#6C7077",
                }}
              >
                {layout.filters.bathroomTitle[locale as string]}
              </Typography>
              {property.bathrooms}
            </Box>
            <Box
              sx={{
                width: "auto",
                height: 64,
                backgroundColor: "#8871d117",
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "Poppins",
                fontWeight: "medium",
                fontSize: "16px",
                //py: 1,
                px: 2,
                gap: 0.5,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "14px",
                  color: "#6C7077",
                }}
              >
                {layout.filters.sizeTitle[locale as string]}
              </Typography>
              {property.size} m²
            </Box>
          </Stack>

          <Typography
            sx={{
              fontFamily: "Poppins",
              fontWeight: "medium",
              fontSize: "18px",
              mt: 4,
              mb: 3,
            }}
          >
            {propertyLayout.description_title[locale as string]}
          </Typography>
          <Typography variant="body2" sx={{ mt: 2, fontFamily: "Poppins" }}>
            {property.description}
          </Typography>

          <Typography
            sx={{
              fontFamily: "Poppins",
              fontWeight: "medium",
              fontSize: "18px",
              mt: 4,
              mb: 3,
            }}
          >
            {propertyLayout.amenities_title[locale as string]}
          </Typography>
          <Grid container spacing={2} mt={1}>
            {property.amenities?.map((amenity, index) => (
              <Grid xs={12} sm={6} key={index}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CheckCircleOutline
                    fontSize="medium"
                    sx={{
                      color: "#8771D1",
                      //mb: 0.5,
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: "regular",
                      fontSize: "14px",
                      color: "#6C7077",
                    }}
                  >
                    {amenity}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>

          <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "18px",
                  mt: 4,
                  mb: 3,
                }}
              >
                {propertyLayout.timeline_title[locale as string]}
              </Typography>
              <Box
                sx={{
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "16px",
                  mt: 1,
                }}
              >
                <Grid container spacing={2} alignItems="center">
                  {profile && profile?.role === "realtor" && (
                    <><Grid xs={6}>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontWeight: "regular",
                          fontSize: "14px",
                          color: "#6C7077",
                        }}
                      >
                        {propertyLayout.listing_date_title[locale as string]}:
                      </Typography>
                    </Grid><Grid xs={6}>
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontWeight: "medium",
                            fontSize: "16px",
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          {dayjs(property.created_at).format("MM/DD/YYYY")}{" "}
                          <Chip>
                            {property.listing_status === "listed"
                              ? daysLeft() > 1
                                ? `${daysLeft()} ${layout.filters.daysLeft.dayLeftPlural[locale as string]}`
                                : `${daysLeft()} ${layout.filters.daysLeft.dayLeftSingular[locale as string]}`
                              : `${layout.filters.listedTitle[locale as string]}`}
                          </Chip>
                        </Typography>
                      </Grid></>
                  )}
                  {property.moving_date !== null && (
                    <><Grid xs={6}>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontWeight: "regular",
                          fontSize: "14px",
                          color: "#6C7077",
                        }}
                      >
                        {propertyLayout.moving_date_title[locale as string]}:
                      </Typography>
                    </Grid><Grid xs={6}>
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontWeight: "medium",
                            fontSize: "16px",
                          }}
                        >
                          {dayjs(property.moving_date).format("MM/DD/YYYY")}
                        </Typography>
                      </Grid></>
                  )}
                </Grid>
              </Box>

          <Box>
            <Typography
              id="map"
              sx={{
                fontFamily: "Poppins",
                fontWeight: "medium",
                fontSize: "18px",
                mt: 4,
                mb: 3,
              }}
            >
              {propertyLayout.location_title[locale as string]}
            </Typography>
            <Box
              sx={{
                width: "100%",
                height: "330px",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <CsGoogleMap
                markers={[
                  {
                    title: property.title,
                    id: "",
                    created_at: "",
                    updated_at: "",
                    owner_id: property.owner_id,
                    geolocation: property.geolocation,
                    description: property.description,
                    price: property.price,
                    type: property.type,
                    images: property.images,
                    draft: false,
                    status: property.status,
                    rental_option: property.rental_option,
                    state: property.state,
                    address: {
                      street: property.address.street,
                      city: property.address.city,
                      state: property.address.state,
                      zip: property.address.zip,
                      country: property.address.country,
                    },
                    bedrooms: property.bedrooms,
                    bathrooms: property.bathrooms,
                    size: property.size,
                    amenities: property.amenities,
                    parking: false,
                    sold: property.sold,
                    date_sold: "",
                    listing_status: "",
                    moving_date: "",
                  },
                ]}
                setShowMap={true}
                size={"small"}
                zoom={false}
              />
            </Box>
          </Box>

          <Typography
                id="map"
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "18px",
                  mt: 4,
                  mb: 3,
                }}
              >
                {propertyLayout.contact_title[locale as string]}
              </Typography>

              <Stack
                direction="row"
                spacing={2}
                flexWrap="wrap"
                sx={{
                  my: 2,
                  mb: 4,
                  // p: 2,
                  // borderRadius: 10,
                  // border: "1px solid #8771D1",
                  // width: "fit-content",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 2,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Avatar
                    src={property.user?.avatar}
                    alt={`${property.user?.first_name} ${property.user?.last_name}`}
                    sx={{
                      width: 80,
                      height: 80,
                      marginRight: 2,
                      bgcolor: deepPurple[500],
                    }}
                  />
                  <Box
                    sx={{
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "flex-start",
                      gap: 1,
                      fontFamily: "Poppins",
                      fontWeight: "medium",
                      fontSize: "16px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "medium",
                        fontSize: "14px",
                        color: "#000000",
                      }}
                    >
                      {property.user?.first_name} {property.user?.last_name}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "medium",
                        fontSize: "14px",
                        color: "#84878E",
                      }}
                      onClick={() => {
                        push(`/team`);
                      }}
                    >
                      {layout.signupModal.company_name[locale as string]}{" "}:
                      <span style={{ color: "#000000" }}> {property.user?.company}</span>
                    </Typography>
                    {/* socials*/}
                    {property.user?.socials && (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          ml: -1,
                        }}
                      >
                        <IconButton>
                          <Link href={property.user?.socials.facebook} target="_blank">
                            <IconComponent
                              src="/images/facebookblue.png"
                              alt="Facebook"
                              width={20}
                              height={20}
                            />
                          </Link>
                        </IconButton>
                        <IconButton>
                          <Link href={property.user?.socials.instagram} target="_blank">
                            <IconComponent
                              src="/images/instagramblue.png"
                              alt="Instagram"
                              width={20}
                              height={20}
                            />
                          </Link>
                        </IconButton>
                        <IconButton>
                          <Link href={property.user?.socials.twitter} target="_blank">
                            <IconComponent
                              src="/images/linkedinblue.png"
                              alt="Twitter"
                              width={20}
                              height={20}
                            />
                          </Link>
                        </IconButton>
                      </Box>
                    )}
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 2,
                    width: { xs: "100%", sm: "auto" },
                  }}
                >
    
                  
                  <Button
                      sx={{
                        //height: "100%",
                        backgroundColor: "transparent",
                        border: "1px solid #8871d1",
                        textTransform: "none",
                        "&:hover": {
                          backgroundColor: "#8871d1",
                          color: "white",
                          border: "1px solid #8871d1",
                        },
                      }}
                      onClick={() => {
                        setShowBookCallForm(!showBookCallForm);
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontWeight: "medium",
                          fontSize: "16px",
                          color: "#8871d1",
                          "&:hover": {
                            color: "white",
                          },
                        }}
                      >
                        {propertyLayout.book_button_text[locale as string]}
                      </Typography>
                    </Button>
                </Box>
              </Stack>
              {/* Contact */}
              {showBookCallForm && (
                <Box
                  ref={bookingFormRef}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      textAlign: "left",
                      width: "100%",
                    }}
                  >
                    {propertyLayout.info_title[locale as string]}
                  </Typography>
                  <Box
                    sx={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "row",
                      gap: ".4rem",
                      textAlign: "center",
                    }}
                  >
                    <OutlinedInput
                      //label="First Name"
                      placeholder= {layout.signupModal.first_name_placeholder[locale as string]}
                      type="text"
                      
                      fullWidth
                      sx={{
                        borderRadius: "12px",
                      }}
                    />
                    <OutlinedInput
                      //label="Last Name"
                      placeholder={layout.signupModal.last_name_placeholder[locale as string]}
                      type="text"
                      
                      fullWidth
                      sx={{
                        borderRadius: "12px",
                      }}
                    />
                  </Box>
                  <OutlinedInput
                    //label="Email"
                    placeholder= {profileLayout.phone_number_title[locale as string]}
                    type="phone"
                    
                    fullWidth
                    sx={{
                      borderRadius: "12px",
                    }}
                  />
                  <OutlinedInput
                    //label="Email"
                    placeholder= {layout.signupModal.email_placeholder[locale as string]}
                    type="email"
                    
                    fullWidth
                    sx={{
                      borderRadius: "12px",
                    }}
                  />
                  <Button
                    sx={{
                      height: "100%",
                      backgroundColor: "#8871d11e",
                    }}
                    
                  >
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "medium",
                        fontSize: "16px",
                        color: "#8871d1",
                      }}
                    >
                      {propertyLayout.send_button_text[locale as string]}
                    </Typography>
                  </Button>
                </Box>
              )}

        </Box>
      </Stack>
    </Container>
  );
};

export async function getStaticProps() {

  const data = await client.fetch(pageLayoutQuery);
  const propertyData = await client.fetch(propertyLayoutQuery);
  const profileData = await client.fetch(profilePageLayoutQuery);
  //console.log("look",data);


  if (!data) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      layout: data[0] || null,
      propertyLayout: propertyData[0] || null,
      profileLayout: profileData[0] || null,
    },
    revalidate: 10, // Optionally, enable ISR with a revalidation time (in seconds)
  };
};

export default ReviewPage;
