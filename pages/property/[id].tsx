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
} from "@mui/joy";
import { useRouter } from "next/router";
import {
  IconButton,
  ImageList,
  ImageListItem,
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
import { Property, UserProfile } from "@/app/utils/interfaces";
import PropertyCard from "@/app/components/PropertyCard";
import CsGoogleMap from "@/app/components/GoogleMaps";
import WestRoundedIcon from "@mui/icons-material/WestRounded";
import FilterRoundedIcon from "@mui/icons-material/FilterRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";

function srcset(image: string, size: number, rows = 1, cols = 1) {
  return {
    src: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`,
    srcSet: `${image}?w=${size * cols}&h=${
      size * rows
    }&fit=crop&auto=format&dpr=2 2x`,
  };
}

const PropertyPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const matches = useMediaQuery("(max-width:600px)");
  const [property, setProperty] = useState<Property>();
  const { push, asPath, query, locale, isReady } = router;
  const [mapMarkers, setMapMarkers] = useState<any>([]);
  const { properties, loading, setLoading, error } = useProperties({
    property: true,
  });
  const { user, loadingUser,setLoadingUser } = useUsers({
    id: property?.owner_id,
  });
  const { userProfile, profile,updateUser,setLoadingProfile }: any = useAuth();

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (properties && !loading) {
      setProperty(properties.filter((property) => property.id === id)[0]);

      setMapMarkers([properties[0]]);
    }
  }, [properties, loading, router.query, id]);

  useEffect(() => {
    if (profile) {
      const favorites = profile.favorite_properties;
      if(favorites)
        setIsFavorite(profile.favorite_properties.includes(id as string));
    }
  }, [profile, id]);

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    console.error("Error fetching properties:", error);
    return (
      <Typography variant="body1" color="error">
        Failed to load properties. Please try again later.
      </Typography>
    );
  }

  if (!property || !property.images) {
    return <Typography variant="body1">No properties found.</Typography>;
  }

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
      user_id: profile?.user_id,
      favorite_properties: favorites,
      first_name: profile?.first_name || "",
      last_name: profile?.last_name || "",
      email: profile?.email || "",
      role: profile?.role || "",
      company: profile?.company || "",
      avatar: profile?.avatar || "",
      socials: {
        facebook: profile?.socials.facebook || "",
        instagram: profile?.socials.instagram || "",
        linkedin: profile?.socials.linkedin || "",
        twitter: profile?.socials.twitter || "",
      },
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
      favorites = favorites.filter((fav:any) => fav !== id);
      console.log(favorites)
      setIsFavorite(false);
      setLoadingProfile(true);
    } else {
      setIsFavorite(true);
    }
    const newUser: UserProfile = {
      user_id: profile?.user_id,
      favorite_properties: favorites,
      first_name: profile?.first_name || "",
      last_name: profile?.last_name || "",
      email: profile?.email || "",
      role: profile?.role || "",
      company: profile?.company || "",
      avatar: profile?.avatar || "",
      socials: {
        facebook: profile?.socials.facebook || "",
        instagram: profile?.socials.instagram || "",
        linkedin: profile?.socials.linkedin || "",
        twitter: profile?.socials.twitter || "",
      },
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
    <Container>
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
              onClick={() => router.back()}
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
                }}
                onClick={() => {
                  if (!isFavorite) AddFavorite(property.id);
                  else {
                    RemoveFavorite(property.id);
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
                  Share listing
                </Typography>
              </Button>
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
                    {property.status}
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
            sx={{
              my: 2,
              // p: 2,
              // borderRadius: 10,
              // border: "1px solid #8771D1",
              // width: "fit-content",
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
              <Link href={`/profile/${user?.user_id}`}>
                <img
                  src={user?.avatar}
                  alt=""
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                  }}
                />
              </Link>
            </Box>
            <Link href={`/profile/${user?.user_id}`} underline="none">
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
                >
                  {locale === "es" ? "Empresa" : "Company"}:
                  <span style={{ color: "#000000" }}> {user?.company}</span>
                </Typography>
                {/* socials*/}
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
              </Box>
            </Link>
          </Stack>
          {/* Contact */}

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
                      {property.status}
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
                markers={mapMarkers}
                setShowMap={true}
                size={"small"}
                zoom={false}
              />
            </Box>
          </Box>

          {properties.length > 0 && (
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
                spacing={2}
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
          )}
        </Box>
      </Stack>
      {/* <Alert icon={<FavoriteBorderRoundedIcon fontSize="large" />} severity="success">
        This success Alert has a custom icon.
      </Alert> */}
    </Container>
  );
};

export default PropertyPage;
