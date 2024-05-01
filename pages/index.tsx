import { useRouter } from "next/router";
import { FC, use, useState } from "react";
import { joinPageQuery } from "../helpers/queries/joinPage";
import { HomeProps, JoinPageProps, Property } from "@/app/utils/interfaces";
import { useEffect } from "react";
import "../src/app/globals.css";
import Filters from "@/app/components/Filters";
import IconComponent from "@/app/components/IconComponent";
import { Typography, duration, easing, useMediaQuery } from "@mui/material";
import Pagination from "@mui/material/Pagination";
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
import { CssVarsProvider, extendTheme } from "@mui/joy/styles";
import CsGoogleMap from "@/app/components/GoogleMaps";
import Skeleton from "@mui/joy/Skeleton";
import PropertyCard from "@/app/components/PropertyCard";
import useProperties from "@/app/contexts/useProperties";
import Fab from "@mui/material/Fab";
import MapIcon from "@mui/icons-material/Map";
import CssBaseline from "@mui/joy/CssBaseline";
import { TypographySystemOptions } from "@mui/joy/styles/types";

const HomePage: FC<HomeProps> = ({ joinPageProps }) => {
  const router = useRouter();
  const { locale } = router;
  const [index, setIndex] = useState(0);
  const [searchLoading, setSearchLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [showMap, setShowMap] = useState(true);
  const [filters,setFilters] = useState<any[]>(
    [
      {
        id:'house',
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
        id:'apartment',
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
        id:'villa',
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
        id:'penthouse',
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
        id:'business',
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
        id:'building',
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
        id:'farm',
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
    ]
  )
  const limit = showMap ? 9 : 12;
  const { properties, loading, setLoading, error } = useProperties({
    page,
    limit,
    filter:filters[index].id,
    setTotalPages,
  });
  const [mapMarkers, setMapMarkers] = useState<any>([]);
  const [filteredProperties,setFilteredProperties] = useState<Property[]>([])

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
      const markers = properties.filter((property) => property.geolocation); //property.type.includes(filters[index].id) &&
      setMapMarkers(markers);
      setFilteredProperties(markers)
      //setPage(1);
    }
  }, [properties, loading, totalPages, page, index, filters, limit]);

  const handlePageChange = (event: any, value: any) => {
    scrollToTop();
    setLoading(true);
    setPage(value);
  };

  // const theme = extendTheme({
  //   palette: {
  //     mode: "dark",
  //     primary: {
  //       main: "#8771D1", // Primary color
  //     },
  //     secondary: {
  //       main: "#19857b", // Secondary color
  //     },
  //     action: {
  //       active: "#8771D1",
  //       hover: "#8771D1",
  //       selected: "#8771D1", // Change this to a contrasting color for better visibility
  //       disabled: "#545454",
  //       disabledBackground: "#424242",
  //       focus: "#8771D1",
  //       hoverOpacity: 0.08, // Corrected to be a float between 0 and 1
  //       selectedOpacity: 0.5, // Corrected to be a float between 0 and 1
  //       disabledOpacity: 0.38, // Corrected to be a float between 0 and 1
  //       focusOpacity: 0.12, // Corrected to be a float between 0 and 1
  //     },
  //   },
  //   transitions: {
  //     create: (props: any, options: any) =>
  //       `all ${options.duration || 300}ms ${options.easing || "ease-in-out"}`, // Simplified and corrected syntax
  //     duration: {
  //       shortest: 150,
  //       shorter: 200,
  //       short: 250,
  //       standard: 300,
  //       complex: 375,
  //       enteringScreen: 225,
  //       leavingScreen: 195,
  //     },
  //     easing: {
  //       easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  //       easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
  //       easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  //       sharp: "cubic-bezier(0.4, 0, 0.6, 1)",
  //     },
  //   },
  //   typography: {
  //     pxToRem: (value: any) => `${value / 16}rem`,
  //     fontFamily: "Poppins",
  //     fontSize: 16,
  //     fontWeight: "bold",
  //     h1: {
  //       fontSize: "2rem", // Example to set specific styles
  //     },
  //     body1: {
  //       fontSize: "1rem",
  //     },
  //     body2: {
  //       fontSize: "1rem",
  //     },
  //     button: {
  //       fontSize: "16px",
  //       fontWeight: "bold",
  //     },
  //     caption: {
  //       fontSize: "1rem",
  //     },
  //     overline: {
  //       fontSize: "1rem",
  //     },
  //     subtitle1: {
  //       fontSize: "1rem",
  //     },
  //     subtitle2: {
  //       fontSize: "1rem",
  //     },
  //     h2: {
  //       fontSize: "1.5rem",
  //     },
  //   } as unknown as TypographySystemOptions,
  // });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const matches = useMediaQuery("(max-width:950px)");

  return (
    <Box sx={{ marginTop: "90px" }}>
      <Stack>
        <Filters
          index={index}
          setIndex={setIndex}
          setPage={setPage}
          filters={filters}
          setSearchLoading={setSearchLoading}
          searchLoading={searchLoading}
          setLoading={setLoading}
          loading={loading}
          locale={locale}
          scrollBack= {scrollToTop}
        />
        <Box
          sx={{
            display: "flex",
            justifyContent: {xs:"center",sm:'flex-start',md:"flex-start"},
            width: "100%",
            mt: 7.5,
            flexDirection: { xs: "column-reverse",sm:'column-reverse', md: "row", lg: "row"},
          }}
        >
          <Box
            sx={{
              width: showMap ? { xs: "100%",sm:'100%', md: "49vw", lg:'70%' } : "100%",
              pl: 2,
              pr: {xs:0,sm:0,md: showMap?0:0,lg:0},
              pt: 4,
              pb: {xs: 20, sm: 20,md:5}
            }}
          >
            {loading ? (
              <Grid
                container
                rowSpacing={2}
                columnSpacing={{ xs: 2, md: 2 }}
                columns={
                  showMap ? { xs: 2, sm: 2, md: 5 } : { xs: 5, sm: 5, md: 8 }
                }
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <Grid
                    xs={showMap ? 2 : 4.5}
                    sm={showMap ? 2 : 2}
                    md={showMap ? 2 : 3.5}
                    lg={showMap ? 1.5 : 2}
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
                      <Skeleton
                        variant="text"
                        width="90%"
                        sx={{ borderRadius: "8px" }}
                      />
                      <Skeleton
                        variant="text"
                        width="90%"
                        sx={{ borderRadius: "8px" }}
                      />
                      <Skeleton
                        variant="text"
                        width="50%"
                        sx={{ borderRadius: "8px" }}
                      />
                      <Skeleton
                        variant="text"
                        width="70%"
                        sx={{ borderRadius: "8px" }}
                      />
                    </Box>
                  </Grid>
                ))}
              </Grid>
            ) : filteredProperties.length > 0 ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexDirection: "column",
                  gap: "20px",
                  width: "100%",
                }}
              >
                <Stack sx={{
                  width:'100%'
                }}>
                  <Grid
                    container
                    rowSpacing={4}
                    columnSpacing={{ xs: 2, md: 2 }}
                    sx={{
                      width:'100%'
                    }}
                    columns={
                      showMap
                        ? { xs: 2, sm: 6, md: 4.5, lg: 5 }
                        : { xs: 5, sm: 6, md: 6, lg: 12 }
                    }
                  >
                    {filteredProperties.map((property, index) => (
                      <Grid
                        xs={showMap ? 2.2 : 5}
                        sm={showMap ? 2 : 2}
                        md={showMap ? 2.15 : 2}
                        lg={showMap ? 1.5 : 2}
                        key={index}
                      >
                        <PropertyCard property={property} locale={locale} />
                      </Grid>
                    ))}
                  </Grid>
                  <Box
                    sx={{ display: "flex", justifyContent: "center", mt: 2}}
                  >
                    {totalPages > 1 && (
                      <Pagination
                        count={totalPages}
                        page={page}
                        onChange={handlePageChange}
                      />
                    )}
                  </Box>
                </Stack>
              </Box>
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
                minWidth: { xs: "100%", sm:'100%' , md: "45%", lg:'35%' },
                height: { xs: "calc(50vh - 100px)", sm:'calc(50vh - 150px)', md:'calc(100vh - 150px)' ,lg: "calc(100vh - 150px)" },
                backgroundColor: "#706cf76b",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: { xs: "none", sm:'none',md:'fixed', lg: "fixed" },
                right: {xs:'none',sm: 'none',md:showMap ? 0 : "-35%", lg: showMap ? 0 : "-35%"}, // Animation trigger
                transition: "right 10.5s ease-in-out", // Smooth transition for the 'right' property
              }}
            >
              <Skeleton
                variant="rectangular"
                width="100%"
                height="100%"
                animation="wave"
                loading={searchLoading}
                sx={{ opacity: loading ? 0.5 : 1 }} // Conditional opacity based on loading
              >
                <CsGoogleMap markers={mapMarkers} setShowMap={setShowMap} />
              </Skeleton>
            </Box>
          )}
          {!loading && (
            <Fab
              variant="extended"
              onClick={() => {
                setShowMap(!showMap)
                if(!showMap)
                  scrollToTop()
              }}
              sx={{
                position: "fixed",
                bottom: matches ? 90 : 20,
                right: 20,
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
