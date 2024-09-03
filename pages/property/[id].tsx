/* eslint-disable @next/next/no-img-element */
import { useAuth } from "@/app/contexts/AuthContext";
import useProperties from "@/app/contexts/useProperties";
import { SetStateAction, use, useEffect, useRef, useState } from "react";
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
  Dialog,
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
import {
  LayoutPageProps,
  ProfileLayoutPageProps,
  Property,
  PropertyLayoutPageProps,
  UserProfile,
} from "@/app/utils/interfaces";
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
import { tables } from "@/app/utils/data";
import ShareModal from "@/app/components/ShareModal";
import Head from "next/head";
import GoogleMap from "@/app/components/GoogleMap";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { GetServerSideProps } from "next";
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";
import AddPropertyModal from "@/app/components/AddPropertyModal";
import useCompany from "@/app/contexts/useCompany";
import { update } from "lodash";
import Swal from "sweetalert2";
import { deepPurple } from "@mui/material/colors";
import dayjs from "dayjs";
import { propertyLayoutQuery } from "helpers/queries/propertyLayoutQuery";
import { profilePageLayoutQuery } from "helpers/queries/profileLayoutQuery";
import CallIcon from "@mui/icons-material/Call";

function srcset(image: string, size: number, rows = 1, cols = 1) {
  return {
    src: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`,
    srcSet: `${image}?w=${size * cols}&h=${
      size * rows
    }&fit=crop&auto=format&dpr=2 2x`,
  };
}

function capitalizeFirstLetter(string: string) {
  if (!string) return "";
  return string.charAt(0).toUpperCase() + string.slice(1);
}

interface ListingsProps {
  properties: Property[];
  layout: LayoutPageProps;
  propertyLayout: PropertyLayoutPageProps;
  profileLayout: ProfileLayoutPageProps;
}

const PropertyPage = ({
  properties,
  layout,
  propertyLayout,
  profileLayout,
}: ListingsProps) => {
  const router = useRouter();
  const { id } = router.query;
  const matches = useMediaQuery("(max-width:600px)");
  const [property, setProperty] = useState<Property>();
  const { push, asPath, query, locale, isReady } = router;
  const [mapMarkers, setMapMarkers] = useState<any>([]);
  const {
    properties: properts,
    loading,
    setLoading,
    error,
  } = useProperties({
    property: true,
  });
  const { user, loadingUser, setLoadingUser } = useUsers({
    id: property?.owner_id,
  });
  const {
    userProfile,
    profile,
    updateUser,
    setLoadingProfile,
    loadingProfile,
  }: any = useAuth();
  const { companies, loadingCompanies } = useCompany();
  const [isFavorite, setIsFavorite] = useState(false);
  const [showBookCallForm, setShowBookCallForm] = useState(false);
  const [name, setName] = useState(profile?.first_name || "");
  const [lastName, setLastName] = useState(profile?.last_name || "");
  const [email, setEmail] = useState(profile?.email || "");
  const [phone, setPhone] = useState(
    profile?.contact_information.phone_number || ""
  );
  const [open, setOpen] = useState(false);
  const [logType, setLogType] = useState(true);
  const [alert, setAlert] = useState("");
  const [openShareModal, setOpenShareModal] = useState(false);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [openAddPropertyModal, setOpenAddPropertyModal] = useState(false);
  const [filters, setFilters] = useState<any[]>([
    {
      id: "home",
      text: layout.filters.propertyType.options[0].label,
      icon: (
        <IconComponent
          src="/images/tabHouse.png"
          alt="Discover"
          width={24}
          height={24}
        />
      ),
    },
    {
      id: "apartment",
      text: layout.filters.propertyType.options[1].label,
      icon: (
        <IconComponent
          src="/images/tabAppartment.png"
          alt="Discover"
          width={24}
          height={24}
        />
      ),
    },
    {
      id: "villa",
      text: layout.filters.propertyType.options[2].label,
      icon: (
        <IconComponent
          src="/images/tabVilla.png"
          alt="Discover"
          width={24}
          height={24}
        />
      ),
    },
    {
      id: "penthouse",
      text: layout.filters.propertyType.options[3].label,
      icon: (
        <IconComponent
          src="/images/tabPenthouse.png"
          alt="Discover"
          width={24}
          height={24}
        />
      ),
    },
    {
      id: "business",
      text: layout.filters.propertyType.options[4].label,
      icon: (
        <IconComponent
          src="/images/tabBusiness.png"
          alt="Discover"
          width={24}
          height={24}
        />
      ),
    },
    {
      id: "building",
      text: layout.filters.propertyType.options[5].label,
      icon: (
        <IconComponent
          src="/images/tabBuilding.png"
          alt="Discover"
          width={24}
          height={24}
        />
      ),
    },
    {
      id: "farm",
      text: { es: "Fincas", en: "Farms" },
      icon: (
        <IconComponent
          src="/images/tabFarm.png"
          alt="Discover"
          width={24}
          height={24}
        />
      ),
    },
  ]);

  const bookingFormRef = useRef<HTMLDivElement | null>(null);

  const scrollToBookingForm = () => {
    if (bookingFormRef.current) {
      bookingFormRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!userProfile && !loadingProfile) {
      router.push("/"); // Redirect to home if user is not logged in
    }
  }, []);

  useEffect(() => {
    if (showBookCallForm) {
      scrollToBookingForm();
    }
  }, [showBookCallForm]);

  const handleMediaOpen = (index: SetStateAction<number>) => {
    setSelectedMediaIndex(index);
    setIsMediaModalOpen(true);
  };

  const handleMediaClose = () => setIsMediaModalOpen(false);

  const showPreviousMedia = () => {
    setSelectedMediaIndex((prevIndex) => prevIndex - 1);
  };

  const showNextMedia = () => {
    setSelectedMediaIndex((prevIndex) => prevIndex + 1);
  };

  const handleShareClick = () => {
    setOpenShareModal(true);
  };

  const handleCloseShareModal = () => {
    setOpenShareModal(false);
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  const shareUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/property/${property?.id}`;

  const listingOptions = [
    {
      text: propertyLayout.property_options[0].label[locale as string],
      onClick: () => {
        setOpenAddPropertyModal(true);
      },
    },
    {
      text:
        property?.listing_status === "listed"
          ? propertyLayout.property_options[1].label[locale as string]
          : propertyLayout.property_options[2].label[locale as string],
      onClick: async () => {
        if (property?.listing_status === "delisted") {
          const { data, error } = await supabase
            .from(`${tables.properties}`)
            .update({ updated_at: new Date(), listing_status: "listed" })
            .eq("id", id);
          if (error) {
            console.error("Error updating property:", error);
            Swal.fire({
              icon: "error",
              title: "Failed to update property. Please try again later.",
            });
          }
        } else {
          const { data, error } = await supabase
            .from("Properties")
            .update({ updated_at: new Date(), listing_status: "delisted" })
            .eq("id", id);
          if (error) {
            console.error("Error updating property:", error);
            Swal.fire({
              icon: "error",
              title: "Failed to update property. Please try again later.",
            });
          }
        }
      },
    },
  ];

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    if (properties.length > 0) {
      setProperty(properties[0]);

      setMapMarkers([properties[0]]);
    }
  }, [properties]);

  useEffect(() => {
    if (profile) {
      const favorites = profile.favorite_properties;
      setName(profile.first_name);
      setLastName(profile.last_name);
      setEmail(profile.email);
      setPhone(profile.contact_information.phone_number);

      if (favorites)
        setIsFavorite(profile.favorite_properties.includes(id as string));
    }
  }, [id, profile]);

  useEffect(() => {
    if (
      property?.listing_status === "delisted" &&
      (profile?.role !== "realtor" || profile)
    ) {
      router.push("/"); // Redirect to home if user is not logged in
    }
  }, [id]);

  if (properties.length === 0) {
    console.error("Error fetching properties:");
    return (
      <Typography variant="body1" color="error">
        Failed to load properties. Please try again later.
      </Typography>
    );
  }

  if (!property || !property.images) {
    return <Typography variant="body1">No properties found.</Typography>;
  }

  const title = property.title;
  const description = property.description || "";
  const imageUrl = property.images[0]?.link || "";

  function AddFavorite(id: string) {
    let favorites = profile?.favorite_properties || [];
    if (favorites.includes(id)) {
      //setIsFavorite(false);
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

  function BookCall() {
    // throw new Error("Function not implemented.");
    console.log("Book Call");
    window.open(
      `https://calendly.com/guiguiregis13/60-min-meeting?&name=${
        name + " " + lastName
      }&email=${email}&phone_number=${phone}`,
      "_ blank"
    );
    //https://calendly.com/event_types/172023239/edit?isNew=true
    //https://calendly.com/guiguiregis13/60-min-meeting
    //`https://calendly.com/support-cozey/telephone-en?first_name=${values.firstName}&last_name=${values.lastName}&email=${values.email}&phone_number=1${updatedNumber}&location=1${updatedNumber}`,
  }

  function daysLeft() {
    const created = dayjs(property?.created_at);
    const thirty_days_later = created.add(30, "days");
    const today = dayjs();
    const days_left = thirty_days_later.diff(today, "days");
    return days_left;
  }

  return (
    <>
      <Head>
        <title>{property.title}</title>
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:url" content={shareUrl} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={imageUrl} />
      </Head>
      <Container maxWidth="xl">
        <Stack
          mx={2}
          mt={12}
          mb={22}
          direction={{ xs: "column", sm: "column", md: "column", lg: "row" }}
          spacing={{ xs: 1, sm: 2, md: 2, lg: 5 }}
          justifyContent="center"
        >
          <Box
            id="blue box"
            sx={{
              //backgroundColor: "blue",
              position: {
                xs: "relative",
                sm: "relative",
                md: "relative",
                lg: "fixed",
              }, // Not fixed in tablet mode (md)
              left: { lg: 0 }, // Only apply left alignment when fixed
              top: { lg: 80 }, // Only apply top alignment when fixed
              width: { xs: "100%", sm: "100%", md: "100%", lg: "50%" }, // Full width in tablet mode (md)
              display: "flex",
              flexDirection: "row",
              justifyContent: {
                xs: "center",
                sm: "center",
                md: "center",
                lg: "flex-end",
              }, // Adjust justification based on screen size
            }}
          >
            <Box
              sx={{
                pt: 2,
                width: {
                  xs: "100%",
                  sm: "100%",
                  md: "100%",
                  lg: "684px",
                  xl: "724px",
                }, // Full width in tablet mode (md)
                pr: { xs: 0, sm: 0, md: 0, lg: 2.5 },
              }}
            >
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
                    borderRadius: "12px",
                  }}
                  onClick={() => router.back()}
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
                    startDecorator={
                      isFavorite ? (
                        <FavoriteRoundedIcon />
                      ) : (
                        <FavoriteBorderRoundedIcon />
                      )
                    }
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
                      borderRadius: "12px",
                    }}
                    onClick={() => {
                      if (profile) {
                        if (!isFavorite) AddFavorite(property.id);
                        else {
                          RemoveFavorite(property.id);
                        }
                      } else {
                        handleOpen();
                      }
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
                    onClick={handleShareClick}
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
                      borderRadius: "12px",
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
                            backgroundColor: "#ffffff",
                          },
                        }}
                      >
                        <MoreHorizIcon
                          fontSize="large"
                          sx={{
                            color: "#8771D1",
                            border: "1px solid #8771D1",
                            borderRadius: "12px",
                            px: 1,
                            "&:hover": {
                              backgroundColor: "#8771D1",
                              color: "#ffffff",
                            },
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
                  )}
                </Box>
              </Box>
              <Card
                sx={{
                  border: "none",
                  boxShadow: "none",
                  backgroundColor: "transparent",
                  padding: 0,
                  cursor: "pointer",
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
                        {
                          layout.filters.propertySellingStatus.options.filter(
                            (c) => c.label["en"] === property.status
                          )[0].label[locale as string]
                        }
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
                          ? layout.filters.rentalOptions.options.filter(
                              (c) => c.label["en"] === property.rental_option
                            )[0].label[locale as string]
                          : layout.filters.status.options.filter(
                              (c) => c.label["en"] === property.state
                            )[0].label[locale as string]}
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
                          onClick={() => handleMediaOpen(0)}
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
                            {propertyLayout.view_button_text[locale as string]}{" "}
                            ({property.images.length})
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

              <Grid container spacing={1} mt={0.5}>
                {property.images.slice(1, 6).map((image, index) => (
                  <Grid xs={6} sm={4} key={index}>
                    <Card
                      sx={{
                        border: "none",
                        boxShadow: "none",
                        backgroundColor: "transparent",
                        padding: 0,
                        cursor: "pointer",
                      }}
                    >
                      <img
                        src={image.link}
                        alt={`property image ${index}`}
                        style={{
                          width: "100%",
                          height: "150px",
                          objectFit: "cover",
                          borderRadius: 10,
                        }}
                        onClick={() => handleMediaOpen(index + 1)}
                      />
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Box>

          <Box
            id="red box"
            sx={{
              //backgroundColor: "red",
              position: {
                xs: "relative",
                sm: "relative",
                md: "relative",
                lg: "absolute",
              }, // Not fixed in tablet mode (md)
              right: { lg: 0 }, // Only apply right alignment when fixed
              top: { lg: 80 }, // Only apply top alignment when fixed
              width: { xs: "100%", sm: "100%", md: "100%", lg: "50%" }, // Full width in tablet mode (md)
            }}
          >
            <Box
              sx={{
                pt: 7,
                width: {
                  xs: "100%",
                  sm: "100%",
                  md: "100%",
                  lg: "674px",
                  xl: "704px",
                },
                pl: { xs: 0, lg: 2.5 },
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "32px",
                }}
              >
                {property.title}
              </Typography>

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
                    layout.filters.propertyType.options.filter((c) =>
                      c.label["en"]
                        .toLowerCase()
                        .includes(property.type[0].toLowerCase())
                    )[0].label[locale as string] //property.type[0]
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
                    layout.filters.status.options.filter(
                      (c) => c.label["en"] === property.state
                    )[0].label[locale as string]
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

              <Typography
                variant="body2"
                sx={{ mt: 2, fontFamily: "Poppins", color: "#6C7077" }}
              >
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
                        {layout.filters.amenities.options.filter(
                          (c) => c.label["en"] === amenity
                        ).length > 0
                          ? layout.filters.amenities.options.filter(
                              (c) => c.label["en"] === amenity
                            )[0].label[locale as string]
                          : amenity}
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
                    <>
                      <Grid xs={6}>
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
                      </Grid>
                      <Grid xs={6} sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        alignContent: "center",
                        gap: 1,
                      }}>
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontWeight: "medium",
                            lineHeight: "0px",
                            fontSize: "16px",
                            display: "flex",
                            gap: 1,
                          }}
                        >
                          {dayjs(property.created_at).format("MM/DD/YYYY")}{" "}
                        </Typography>
                        <Typography>
                          <Chip>
                            {property.listing_status === "listed"
                              ? daysLeft() > 1
                                ? `${daysLeft()} ${
                                    layout.filters.daysLeft.dayLeftPlural[
                                      locale as string
                                    ]
                                  }`
                                : `${daysLeft()} ${
                                    layout.filters.daysLeft.dayLeftSingular[
                                      locale as string
                                    ]
                                  }`
                              : `${
                                  layout.filters.listedTitle[locale as string]
                                }`}
                          </Chip>
                        </Typography>
                      </Grid>
                    </>
                  )}
                  {property.moving_date !== null && (
                    <>
                      <Grid xs={6}>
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
                      </Grid>
                      <Grid xs={6}>
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontWeight: "medium",
                            fontSize: "16px",
                          }}
                        >
                          {dayjs(property.moving_date).format("MM/DD/YYYY")}
                        </Typography>
                      </Grid>
                    </>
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
                  <GoogleMap
                    markers={[
                      {
                        lat: property.geolocation.lat,
                        lng: property.geolocation.lng,
                      },
                    ]}
                    mapHeight={"400px"}
                    mapWidth={"100%"}
                    showZooms={false}
                    texts={layout}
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
                  p: 2,
                  borderRadius: "12px",
                  border: "1.5px solid #8871d178",
                  width: "fit-content",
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
                    src={user?.avatar}
                    alt={`${user?.first_name} ${user?.last_name}`}
                    sx={{
                      width: 90,
                      height: 90,
                      marginRight: 2,
                      bgcolor: "#8771D1",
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
                      {user?.first_name} {user?.last_name}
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
                      {layout.signupModal.company_name[locale as string]} :
                      <span style={{ color: "#000000" }}> {user?.company}</span>
                    </Typography>
                    {/* socials*/}
                    {user?.contact_information.phone_number && (
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontWeight: "medium",
                          fontSize: "14px",
                          color: "#84878E",
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <CallIcon /> :
                        <span style={{ color: "#000000" }}>
                          {" "}
                          {user?.contact_information.phone_number}
                        </span>
                      </Typography>
                    )}
                    {user?.socials && (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          ml: -1,
                        }}
                      >
                        <IconButton>
                          <Link href={user?.socials.facebook} target="_blank">
                            <IconComponent
                              src="/images/facebookblue.png"
                              alt="Facebook"
                              width={20}
                              height={20}
                            />
                          </Link>
                        </IconButton>
                        <IconButton>
                          <Link href={user?.socials.instagram} target="_blank">
                            <IconComponent
                              src="/images/instagramblue.png"
                              alt="Instagram"
                              width={20}
                              height={20}
                            />
                          </Link>
                        </IconButton>
                        <IconButton>
                          <Link href={user?.socials.twitter} target="_blank">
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
                    </Button>
                  )}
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
                      placeholder={
                        layout.signupModal.first_name_placeholder[
                          locale as string
                        ]
                      }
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
                      placeholder={
                        layout.signupModal.last_name_placeholder[
                          locale as string
                        ]
                      }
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
                    placeholder={
                      profileLayout.phone_number_title[locale as string]
                    }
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
                    placeholder={
                      layout.signupModal.email_placeholder[locale as string]
                    }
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
                      {propertyLayout.send_button_text[locale as string]}
                    </Typography>
                  </Button>
                </Box>
              )}

              {properts.length > 0 && (
                <>
                  {properties
                    .slice(0, 3)
                    .filter(
                      (prop) =>
                        (prop.state !== property.state ||
                          prop.type === property.type ||
                          prop.status === property.status) &&
                        prop.id !== property.id
                    ).length > 0 && (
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
                  )}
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
                          (prop.state !== property.state ||
                            prop.type === property.type ||
                            prop.status === property.status) &&
                          prop.id !== property.id
                      )
                      .map((prop, index) => (
                        <Grid xs={6} sm={6} md={4} lg={4} key={index}>
                          <PropertyCard
                            property={prop}
                            locale={locale}
                            cardType="info"
                            texts={layout}
                          />
                        </Grid>
                      ))}
                  </Grid>
                </>
              )}
            </Box>
          </Box>
        </Stack>

        <Modal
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
              <AuthModal
                closeDialog={handleClose}
                logType={logType}
                loginData={layout.loginModal}
                signupData={layout.signupModal}
              />
            </DialogContent>
          </ModalDialog>
        </Modal>

        <ShareModal
          open={openShareModal}
          onClose={handleCloseShareModal}
          shareUrl={shareUrl}
          title={title}
          description={description}
          imageUrl={imageUrl}
          locale={locale}
        />

        <Modal
          open={isMediaModalOpen}
          onClose={handleMediaClose}
          sx={{
            zIndex: 22000,
          }}
        >
          <DialogContent
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              overflow: "hidden",
            }}
          >
            <IconButton
              sx={{
                position: "absolute",
                top: 16,
                right: 16,
                color: "white",
              }}
              onClick={handleMediaClose}
            >
              <CloseIcon />
            </IconButton>

            <IconButton
              sx={{
                position: "absolute",
                left: 16,
                top: "50%",
                transform: "translateY(-50%)",
                color: "white",
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.7)",
                },
              }}
              onClick={showPreviousMedia}
              disabled={selectedMediaIndex === 0}
            >
              <ArrowBackIosNewIcon />
            </IconButton>

            <IconButton
              sx={{
                position: "absolute",
                right: 16,
                top: "50%",
                transform: "translateY(-50%)",
                color: "white",
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.7)",
                },
              }}
              onClick={showNextMedia}
              disabled={selectedMediaIndex === property.images.length - 1}
            >
              <ArrowForwardIosIcon />
            </IconButton>

            <img
              src={property.images[selectedMediaIndex]?.link}
              alt={`Property Image ${selectedMediaIndex + 1}`}
              style={{ maxHeight: "90%", maxWidth: "90%" }}
            />
          </DialogContent>
        </Modal>
        {!loadingCompanies && profile && (
          <AddPropertyModal
            onClose={(updateMode) => {
              setOpenAddPropertyModal(false);
              if (updateMode) {
                //router.push(`/property/${property.id}`);
                router.reload();
              }
            }}
            open={openAddPropertyModal}
            filters={filters}
            companies={companies}
            user={profile}
            locale={locale}
            layout={layout}
            property={property}
            updateMode={true}
          />
        )}
      </Container>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params as { id: string };
  const data = await client.fetch(pageLayoutQuery);
  const propertyData = await client.fetch(propertyLayoutQuery);
  const profileData = await client.fetch(profilePageLayoutQuery);

  const { data: properties, error } = await supabase
    .from(`${tables.properties}`)
    .select("*")
    .eq("id", id);

  if (error) {
    console.error("Error fetching listings:", error);
    return {
      props: {
        properties: [],
        layout: data[0],
      },
    };
  }

  if (!data) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      properties,
      layout: data[0] || null,
      propertyLayout: propertyData[0] || null,
      profileLayout: profileData[0] || null,
    },
  };
};

export default PropertyPage;
