import { useRouter } from "next/router";
import { FC, use, useState } from "react";
import { joinPageQuery } from "../helpers/queries/joinPage";
import { HomeProps, JoinPageProps } from "@/app/utils/interfaces";
import { useEffect } from "react";
import Landing from "./[lang]";
import Join from "./join";
import Message from "./messages";
import Team from "./team";
import Favs from "./favorites";
import "../src/app/globals.css";
import { client } from "../lib/sanity.client";
import Filters from "@/app/components/Filters";
import IconComponent from "@/app/components/IconComponent";
import { Typography } from "@mui/material";
import {
  AspectRatio,
  CardOverflow,
  Divider,
  Grid,
  IconButton,
  Link,
  Stack,
} from "@mui/joy";
import { Card, CardContent, Box, Container } from "@mui/joy";
import { CssVarsProvider } from "@mui/joy/styles";
import CsGoogleMap from "@/app/components/GoogleMaps";
import Skeleton from "@mui/joy/Skeleton";
import { Favorite } from "@mui/icons-material";
import PropertyCard from "@/app/components/PropertyCard";
import useProperties from "@/app/contexts/useProperties";
import Fab from "@mui/material/Fab";
import MapIcon from "@mui/icons-material/Map";

const supportedLanguages = ["en", "es"]; // Add more languages as needed

const HomePage: FC<HomeProps> = ({ joinPageProps }) => {
  const router = useRouter();
  const { locale } = router;
  const [index, setIndex] = useState(0);
  const [loader, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(true);
  const { properties, loading, error } = useProperties();
  const [mapMarkers, setMapMarkers] = useState<any>([]);
  const [showMap, setShowMap] = useState(true);

  //console.log(properties);

  const filters = [
    {
      text: { es: "Casas", en: "Houses" },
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
      text: { es: "Apartamentos", en: "Apartments" },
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
      text: { es: "Villas", en: "Villas" },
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
      text: { es: "Penthouse", en: "Penthouses" },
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
      text: { es: "Negocios", en: "Businesses" },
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
      text: { es: "Edificios", en: "Buildings" },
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
  ];

  // useEffect(() => {
  //   // Set a timeout to switch loading to false after 3 seconds
  //   const timer = setTimeout(() => {
  //     setLoading(false);
  //   }, 2000); // Adjust time as necessary

  //   // Clear the timeout if the component unmounts
  //   return () => clearTimeout(timer);
  // }, [loader]);

  useEffect(() => {
    // Set a timeout to switch loading to false after 3 seconds
    const timer = setTimeout(() => {
      setSearchLoading(false);
    }, 2000); // Adjust time as necessary

    // Clear the timeout if the component unmounts
    return () => clearTimeout(timer);
  }, [searchLoading]);

  useEffect(() => {
    if (properties && !loading) {
      const markers = properties.filter((property) => property.geolocation);
      setMapMarkers(markers);
    }
  }, [properties, loading]);

  return (
    <Box sx={{ marginTop: "90px" }}>
      <Stack>
        <Filters
          index={index}
          setIndex={setIndex}
          filters={filters}
          setSearchLoading={setSearchLoading}
          searchLoading={searchLoading}
          setLoading={setLoading}
          loading={loading}
          locale={locale}
        />
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            mt: 7.5,
          }}
        >
          <CssVarsProvider>
            <Box
              sx={{
                width: showMap ? { xs: "60%", md: "70%" } : "100%",
                px: 4,
                py: 4,
              }}
            >
              {loading ? (
                <Grid
                  container
                  rowSpacing={2}
                  columnSpacing={{ xs: 2, md: 2 }}
                  columns={
                    showMap ? { xs: 2, sm: 2, md: 5 } : { xs: 5, sm: 5, md: 12 }
                  }
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <Grid
                      xs={showMap ? 2 : 4.5}
                      sm={showMap ? 2 : 2}
                      md={showMap ? 2 : 3.5}
                      lg={showMap ? 1.5 : 2.5}
                      key={i}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "flex-start",
                          height: "417px",
                          width: "95%",
                          flexDirection: "column",
                          gap: "5px",
                        }}
                      >
                        <Skeleton
                          variant="rectangular"
                          width="100%"
                          height="258px"
                          sx={{ borderRadius: "8px" }}
                        />
                        <Skeleton variant="text" width="90%" sx={{ borderRadius: "8px" }} />
                        <Skeleton variant="text" width="90%" sx={{ borderRadius: "8px" }} />
                        <Skeleton variant="text" width="50%" sx={{ borderRadius: "8px" }} />
                        <Skeleton variant="text" width="70%" sx={{ borderRadius: "8px" }} />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              ) : properties ? (
                <Grid
                  container
                  rowSpacing={2}
                  columnSpacing={{ xs: 2, md: 2 }}
                  columns={
                    showMap ? { xs: 2, sm: 2, md: 5 } : { xs: 5, sm: 5, md: 12 }
                  }
                  // sx={{ flexGrow: 1, width: "100%" }}
                >
                  {properties.map((property, index) => (
                    <Grid
                      xs={showMap ? 2 : 4.5}
                      sm={showMap ? 2 : 2}
                      md={showMap ? 2 : 3.5}
                      lg={showMap ? 1.5 : 2.5}
                      key={index}
                    >
                      <PropertyCard property={property} locale={locale} />
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Card>
                  <CardContent>
                    <Typography variant="h4">
                      {locale === "es" ? "Nada" : "No corresponding results"}
                    </Typography>
                    <Typography variant="body1">
                      {locale === "es"
                        ? "No se encontraron resultados para su búsqueda. Por favor, intente con otros filtros o revise los términos de su búsqueda."
                        : "No results were found for your search. Please try other filters or check your search terms."}
                    </Typography>
                  </CardContent>
                </Card>
              )}
            </Box>
            {showMap && (
              <Box
                sx={{
                  minWidth: "35%",
                  height: "calc(100vh - 150px)",
                  backgroundColor: "#706cf76b",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  position: "fixed",
                  right: 0,
                }}
              >
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height="100%"
                  loading={searchLoading}
                >
                  <CsGoogleMap markers={mapMarkers} setShowMap={setShowMap} />
                </Skeleton>
              </Box>
            )}
          </CssVarsProvider>

          {!loading && (
            <Fab
            variant="extended"
            onClick={() => setShowMap(!showMap)}
            sx={{
              position: "fixed",
              bottom: 50,
              right: 30,
              backgroundColor: "white",
            }}
          >
            <Typography
              sx={{
                color: "black",
                textTransform: "none",
                fontFamily: "poppins",
              }}
            >
              {showMap
                ? locale === "es"
                  ? "Ocultar mapa"
                  : "Hide map"
                : locale === "es"
                ? "Mostrar mapa"
                : "Show map"}
            </Typography>
            <MapIcon sx={{ ml: 1 }} />
          </Fab>
          )}
        </Box>
      </Stack>
    </Box>
  );
};

export default HomePage;
