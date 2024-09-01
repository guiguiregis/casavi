/* eslint-disable @next/next/no-img-element */
import { useAuth } from "@/app/contexts/AuthContext";
import useProperties from "@/app/contexts/useProperties";
import { use, useEffect, useState } from "react";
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
import { LayoutPageProps, UserProfile } from "@/app/utils/interfaces";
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
}

interface HomePageProps {
  layout: LayoutPageProps;
}

const ReviewPage = ({layout}:HomePageProps) => {
  const router = useRouter();
  const { push, locale } = router;
  const matches = useMediaQuery("(max-width:600px)");
  const [property, setPropertyData] = useState<Property | null>(null);
  //   const { user, loadingUser, setLoadingUser } = useUsers({
  //     id: property?.owner_id,
  //   });
  const { userProfile, profile, updateUser, setLoadingProfile }: any =
    useAuth();
  //const [mapMarkers, setMapMarkers] = useState<any>([]);

  const listingOptions = [
    {
      text: "Edit Listing",
      onClick: () => {
        //push(`/profile/${user?.user_id}`);
      },
    },
    {
      text: property?.sold ? "Mark as Available" : "Mark as Sold",
      onClick: async () => {},
    },
  ];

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
    // <div>
    //   <Typography>Review Property</Typography>
    //   <Typography>Title:{propertyData.title}</Typography>
    //   <Typography>Description:{propertyData.description}</Typography>
    //   <Typography><strong>Type:</strong> {propertyData.type.join(", ")}</Typography>
    //   <Typography><strong>Status:</strong> {propertyData.status}</Typography>
    //   <Typography><strong>Rental Option:</strong> {propertyData.rental_option}</Typography>
    //   <Typography><strong>Price:</strong> {propertyData.price[0]}</Typography>
    //   <Typography><strong>Size:</strong> {propertyData.size} m²</Typography>
    //   <Typography><strong>Bedrooms:</strong> {propertyData.bedrooms}</Typography>
    //   <Typography><strong>Bathrooms:</strong> {propertyData.bathrooms}</Typography>
    //   <Typography><strong>Address:</strong> {JSON.stringify(propertyData.address)}</Typography>
    //   <Typography><strong>Amenities:</strong> {propertyData.amenities.join(", ")}</Typography>
    //   <Typography><strong>Images:</strong></Typography>
    //   <ul>
    //     {propertyData.images.map((image, index) => (
    //       <li key={index}>
    //         <img src={image.link} alt={`Property Image ${index}`} width="100" />
    //         {image.featured && <span> (Featured)</span>}
    //       </li>
    //     ))}
    //   </ul>
    //   {/* Include additional details as needed */}
    // </div>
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
              //   onClick={() => router.back()}
            >
              <Typography
                variant="body1"
                sx={{
                  fontFamily: "Poppins",
                }}
              >
                Back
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
                  Favorite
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
                  Share Listing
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
                    {property.sold ? "Sold" : property.status}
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
                    {property.state}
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
                        {locale === "es"
                          ? "View"
                          : `View All (${property.images.length})`}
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
          <Stack
            direction="row"
            spacing={2}
            flexWrap="wrap"
            sx={{
              my: 2,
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
              <Box
                sx={{
                  backgroundColor: "#a99fff",
                  borderRadius: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "90px",
                  width: "90px",
                  overflow: "hidden",
                }}
              >
                <Link href={`/profile/${property.user.user_id}`}>
                  <img
                    src={property.user.avatar}
                    alt=""
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                    }}
                  />
                </Link>
              </Box>
              <Link href={`/profile/${property.user.user_id}`} underline="none">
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
                    {property.user.first_name} {property.user.last_name}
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
                    {locale === "es" ? "Empresa" : "Company"}:
                    <span style={{ color: "#000000" }}>
                      {" "}
                      {property.user.company}
                    </span>
                  </Typography>
                  {/* socials*/}
                  {property.user.socials && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        ml: -1,
                      }}
                    >
                      <IconButton>
                        <Link
                          href={property.user.socials.facebook}
                          target="_blank"
                        >
                          <IconComponent
                            src="/images/facebookblue.png"
                            alt="Facebook"
                            width={20}
                            height={20}
                          />
                        </Link>
                      </IconButton>
                      <IconButton>
                        <Link
                          href={property.user.socials.instagram}
                          target="_blank"
                        >
                          <IconComponent
                            src="/images/instagramblue.png"
                            alt="Instagram"
                            width={20}
                            height={20}
                          />
                        </Link>
                      </IconButton>
                      <IconButton>
                        <Link
                          href={property.user.socials.twitter}
                          target="_blank"
                        >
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
              </Link>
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
              {profile?.role === "individual" && (
                <>
                  <Button
                    startDecorator={<ChatBubbleRoundedIcon />}
                    sx={{
                      height: "100%",
                      backgroundColor: "transparent",
                      textTransform: "none",
                      border: "1px solid #8871d1",
                      "&:hover": {
                        backgroundColor: "#8871d1",
                        color: "white",
                        border: "1px solid #8871d1",
                      },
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
                      Send Message
                    </Typography>
                  </Button>
                  {/* <Button
                    sx={{
                      height: "100%",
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
                      Book a Call
                    </Typography>
                  </Button> */}
                </>
              )}
              {!profile && (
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
                  //   onClick={() => {
                  //     setShowBookCallForm(!showBookCallForm);
                  //   }}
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
                    Book a Call
                  </Typography>
                </Button>
              )}
              {profile && profile?.role === "individual" && (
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
                  //   onClick={() => {
                  //     setShowBookCallForm(!showBookCallForm);
                  //   }}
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
                    Book a Call
                  </Typography>
                </Button>
              )}
            </Box>
          </Stack>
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
            Keypoints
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
                {locale === "es" ? "Tipo" : "Type"}
              </Typography>
              {property.type}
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
                {locale === "es" ? "State" : "State"}
              </Typography>
              {property.state}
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
                {locale === "es" ? "Habitaciones" : "Bedrooms"}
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
                {locale === "es" ? "Baños" : "Bathrooms"}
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
                {locale === "es" ? "Tamaño" : "Size"}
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
            {locale === "es" ? "Descripción" : "Property Details"}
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
            {locale === "es" ? "Características" : "Amenities"}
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

          {property.state === "Pre-construction" && (
            <>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "18px",
                  mt: 4,
                  mb: 3,
                }}
              >
                {locale === "es" ? "Cronograma" : "Timeline"}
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
                  <Grid xs={6}>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "regular",
                        fontSize: "14px",
                        color: "#6C7077",
                      }}
                    >
                      Selling Status:
                    </Typography>
                  </Grid>
                  <Grid xs={6}>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "medium",
                        fontSize: "16px",
                      }}
                    >
                      {property.sold ? "Sold" : property.status}
                    </Typography>
                  </Grid>

                  <Grid xs={6}>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "regular",
                        fontSize: "14px",
                        color: "#6C7077",
                      }}
                    >
                      Sale Started:
                    </Typography>
                  </Grid>
                  <Grid xs={6}>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "medium",
                        fontSize: "16px",
                      }}
                    >
                      June 2024
                    </Typography>
                  </Grid>

                  <Grid xs={6}>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "regular",
                        fontSize: "14px",
                        color: "#6C7077",
                      }}
                    >
                      Construction Status:
                    </Typography>
                  </Grid>
                  <Grid xs={6}>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "medium",
                        fontSize: "16px",
                      }}
                    >
                      {property.state}
                    </Typography>
                  </Grid>

                  <Grid xs={6}>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "regular",
                        fontSize: "14px",
                        color: "#6C7077",
                      }}
                    >
                      Construction Started:
                    </Typography>
                  </Grid>
                  <Grid xs={6}>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: "medium",
                        fontSize: "16px",
                      }}
                    >
                      June 2022
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </>
          )}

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
              {locale === "es" ? "Ubicación" : "Location"}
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

          {/* {properties.length > 0 && (
            <>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "18px",
                  mt: 4,
                  mb: 3,
                }}
              >
                Similar Properties
              </Typography>
              <Grid
                container
                spacing={0.3}
                mt={2}
                columns={{ xs: 12, sm: 2, md: 3, lg: 12 }}
              >
                {properties
                  .slice(0, 3)
                  .filter(
                    (prop) =>
                      prop.state !== property.state ||
                      prop.type === property.type ||
                      prop.status === property.status
                  )
                  .map((prop, index) => (
                    <Grid xs={6} sm={6} md={4} lg={4} key={index}>
                      <PropertyCard property={prop} locale={locale} />
                    </Grid>
                  ))}
              </Grid>
            </>
          )} */}
        </Box>
      </Stack>
      {/* <Modal
        open={open}
        sx={{ zIndex: 11000, overflow: "scroll" }}
        onClose={handleClose}
      >
        <ModalDialog
          sx={{
            width: "450px",
          }}
        >
          <DialogContent>
            <AuthModal closeDialog={handleClose} logType={logType} loginData={{}} signupData={{}} />
          </DialogContent>
        </ModalDialog>
      </Modal> */}
      {/* <Alert icon={<FavoriteBorderRoundedIcon fontSize="large" />} severity="success">
        This success Alert has a custom icon.
      </Alert> */}
    </Container>
  );
};

export async function getStaticProps() {

  const data = await client.fetch(pageLayoutQuery);

  //console.log("look",data);


  if (!data) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      layout: data[0] || null,
    },
    revalidate: 10, // Optionally, enable ISR with a revalidation time (in seconds)
  };
};

export default ReviewPage;
