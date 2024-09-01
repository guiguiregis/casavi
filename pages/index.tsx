import { useRouter } from "next/router";
import { FC, use, useState } from "react";
import { joinPageQuery } from "../helpers/queries/joinPage";
import { HomeProps, JoinPageProps, LayoutPageProps, Property } from "@/app/utils/interfaces";
import { useEffect } from "react";
import "../src/app/globals.css";
import Filters from "@/app/components/Filters";
import IconComponent from "@/app/components/IconComponent";
import { Typography, duration, easing, useMediaQuery } from "@mui/material";
import Pagination from "@mui/material/Pagination";
import {
  AspectRatio,
  CardOverflow,
  DialogContent,
  Divider,
  Grid,
  IconButton,
  Link,
  Modal,
  ModalDialog,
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
import { useSearch } from "@/app/contexts/SearchContext";
import AuthModal from "@/app/components/AuthModal";
import { Metadata } from "next";
import { useAuth } from "@/app/contexts/AuthContext";
import AddPropertyModal from "@/app/components/AddPropertyModal";
import AutocompleteInput from "@/app/components/AutoCompleteInput";
import useCompany from "@/app/contexts/useCompany";
import GoogleMap from "@/app/components/GoogleMap";
import { client } from "../lib/sanity.client"
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";

interface MarkerData {
  lat: number;
  lng: number;
}

interface GoogleMapProps {
  markers: MarkerData[];
  mapHeight: string;
  mapWidth: string;
  center?: { lat: number; lng: number };
  zoom?: number;
}

interface HomePageProps {
  layout: LayoutPageProps;
}

const HomePage = ({layout}:HomePageProps) => {
  const router = useRouter();
  const {
    searchQuery,
    stat,
    setStat,
    status,
    setStatus,
    rentalOptions,
    setRentalOptions,
    type,
    setType,
    priceRange,
    setPriceRange,
    sizeRange,
    setSizeRange,
    bedrooms,
    setBedrooms,
    bathrooms,
    setBathrooms,
    selectedAmenities,
    setSelectedAmenities,
    setFilterCount,
  } = useSearch();
  const { push, asPath, query, locale, isReady } = router;
  const { userProfile, profile, loadingProfile }: any = useAuth();
  const { companies, loadingCompanies } = useCompany();
  const { token } = router.query;

  //console.log("layout",layout);
  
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
      id: "apartement",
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
  const [index, setIndex] = useState(0);
  const [searchLoading, setSearchLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [showMap, setShowMap] = useState(true);
  const [amenities, setAmenities] = useState([]);
  const [mapMarkers, setMapMarkers] = useState<any>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [AddProperty, setAddPropertyModal] = useState(false);
  const [open, setOpen] = useState(false);
  const limit = showMap ? 9 : 12;
  const { properties, loading, setLoading, error } = useProperties({
    page,
    limit,
    filter:
      filters[
        query.type
          ? filters.findIndex((filter) => filter.id === query.type)
          : index
      ].id,
    index,
    setTotalPages,
    query: '',//searchQuery,
    _query: query,
    status,
    rentalOptions,
    priceRange,
    sizeRange,
    stat,
    bedrooms,
    bathrooms,
    selectedAmenities,
  });

  useEffect(() => {
    if (token) {
      // Verify the token and get the user's email
      console.log("Token: ", token);
    }
  }, [token]);

  useEffect(() => {
    // Set a timeout to switch loading to false after 3 seconds
    const timer = setTimeout(() => {
      setSearchLoading(false);
    }, 2000); // Adjust time as necessary

    // Clear the timeout if the component unmounts
    return () => clearTimeout(timer);
  }, [searchLoading]);

  // useEffect(() => {
  //   if (type) {
  //     setIndex(filters.findIndex((filter) => filter.id === type));
  //   }
  // }, [filters, type]);

  useEffect(() => {
    if (properties && !loading) {
      //const markers = properties.filter((property) => property.geolocation); //property.type.includes(filters[index].id) &&
      setMapMarkers(properties);
      setFilteredProperties(properties);
    }
  }, [properties, loading, router.query]);

  //http://localhost:3000/?status=For+Rent&rentalOptions=Rental+Furnished&type=farm&price=184000%2C368000&stat=Living&size=1868%2C5472&bedrooms=4&bathrooms=3&amenities=Free+Parking%2CHome+security%2CGym%2CPool%2C24+Hour+Security%2CAccess+Control
  useEffect(() => {
    let newQuery: { [key: string]: any } = {};
    if (index !== 0 && type === "") newQuery["fltr"] = filters[index].id;
    if (status && status !== "") newQuery["status"] = status;
    if (rentalOptions && rentalOptions !== "")
      newQuery["rentalOptions"] = rentalOptions;
    if (type && type !== "") newQuery["type"] = filters[index].id;
    if (priceRange.length > 0 && priceRange[0] > 0)
      newQuery["price"] = priceRange.join(",");
    if (stat && stat !== "") newQuery["stat"] = stat;
    if (sizeRange.length > 0 && sizeRange[0] > 0)
      newQuery["size"] = sizeRange.join(",");
    if (bedrooms && bedrooms > 0) newQuery["bedrooms"] = bedrooms;
    if (bathrooms && bathrooms > 0) newQuery["bathrooms"] = bathrooms;
    if (selectedAmenities.length > 0)
      newQuery["amenities"] = selectedAmenities.join(",");

    //const searchString = new URLSearchParams(newQuery).toString();

    const searchString = new URLSearchParams(newQuery).toString();
    router.push(`/?${searchString}`, undefined, { shallow: true });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    amenities,
    index,
    status,
    page,
    bedrooms,
    bathrooms,
    type,
    selectedAmenities,
    priceRange,
    sizeRange,
    stat,
    rentalOptions,
  ]);

  useEffect(() => {
    //console.log("loaded path: ", router.asPath);

    const query = new URLSearchParams(router.asPath.split("?")[1]);
    let updatedFilterCount = 0;

    const m_fl = query.get("fltr");
    const m_status = query.get("status");
    const m_rentalOptions = query.get("rentalOptions");
    const m_type = query.get("type");
    const m_price = query.get("price");
    const m_stat = query.get("stat");
    const m_size = query.get("size");
    const m_bedrooms = query.get("bedrooms");
    const m_bathrooms = query.get("bathrooms");
    const m_amenities = query.get("amenities");

    if (m_status) {
      updatedFilterCount++;
    }

    if (m_rentalOptions) {
      updatedFilterCount++;
    }

    if (m_type) {
      updatedFilterCount++;
    }

    if (m_price) {
      updatedFilterCount++;
    }

    if (m_stat) {
      updatedFilterCount++;
    }

    if (m_size) {
      updatedFilterCount++;
    }

    if (m_bedrooms) {
      updatedFilterCount++;
    }

    if (m_bathrooms) {
      updatedFilterCount++;
    }

    if (m_amenities) {
      updatedFilterCount++;
    }

    setStatus(m_status || status);
    setRentalOptions(m_rentalOptions || rentalOptions);
    const _m_type = m_type || type || filters[0].id;
    setType(_m_type);
    const _index = m_fl ? filters.findIndex((filter) => filter.id === m_fl) : 0;
    setIndex(_index);
    setPriceRange(m_price ? m_price.split(",").map(Number) : priceRange);
    setStat(m_stat || stat);
    setSizeRange(m_size ? m_size.split(",").map(Number) : sizeRange);
    setBedrooms(m_bedrooms ? parseInt(m_bedrooms) : bedrooms);
    setBathrooms(m_bathrooms ? parseInt(m_bathrooms) : bathrooms);
    setSelectedAmenities(
      m_amenities ? m_amenities.split(",") : selectedAmenities
    );
    setFilterCount(updatedFilterCount);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady]);

  const handlePageChange = (event: any, value: any) => {
    scrollToTop();
    setLoading(true);
    setPage(value);
  };

  const handleClose = () => setOpen(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const markerList = filteredProperties.map((property) => {
    return {
      lat: property.geolocation?.lat,
      lng: property.geolocation?.lng,
    };
  });

  const matches = useMediaQuery("(max-width:768px)");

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
          data={layout.filters}
          text={
            {apply:layout.apply_filters_button,
            clear:layout.clear_filters_button}
          }
          scrollBack={scrollToTop}
        />
        <Box
          sx={{
            display: "flex",
            justifyContent: {
              xs: "center",
              sm: "flex-start",
              md: "flex-start",
            },
            width: "100%",
            mt: 7.5,
            flexDirection: {
              xs: "column-reverse",
              sm: "column-reverse",
              md: "row",
              lg: "row",
            },
          }}
        >
          <Box
            sx={{
              width: showMap
                ? { xs: "100%", sm: "100%", md: "49vw", lg: "50%" }
                : "100%",
              pl: 2,
              pr: { xs: 0, sm: 0, md: showMap ? 0 : 0, lg: 0 },
              pt: 4,
              pb: { xs: 20, sm: 20, md: 5 },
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
                        height="190px"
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
                <Stack
                  sx={{
                    width: "100%",
                  }}
                >
                  <Grid
                    container
                    rowSpacing={4}
                    columnSpacing={{ xs: 2, md: 2 }}
                    sx={{
                      width: "100%",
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
                        <PropertyCard
                          property={property}
                          locale={locale}
                          setOpen={setOpen}
                          texts={layout}
                        />
                      </Grid>
                    ))}
                  </Grid>
                  <Box
                    sx={{ display: "flex", justifyContent: "center", mt: 2 }}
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
              <Card
                sx={{
                  width: showMap
                    ? { xs: "100%", sm: "100%", md: "49vw", lg: "70%" }
                    : "98%",
                  height: "100%",
                }}
              >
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
                minWidth: { xs: "100%", sm: "100%", md: "45%", lg: "50%" },
                height: {
                  xs: "calc(50vh - 100px)",
                  sm: "calc(50vh - 150px)",
                  md: "calc(100vh - 150px)",
                  lg: "calc(100vh - 150px)",
                },
                backgroundColor: "#706cf76b",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: { xs: "none", sm: "none", md: "fixed", lg: "fixed" },
                right: {
                  xs: "none",
                  sm: "none",
                  md: showMap ? 0 : "-35%",
                  lg: showMap ? 0 : "-35%",
                }, // Animation trigger
                //marginTop: { xs: 0, sm: 12, md: 0, lg: 0 },
                //transition: "right 10.5s ease-in-out", // Smooth transition for the 'right' property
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
                
                <GoogleMap
                  markers={properties.map((mark: any) => {
                    return {
                      lat: mark.geolocation?.lat,
                      lng: mark.geolocation?.lng,
                      title: mark.title,
                      image: mark.images[0].link,
                      description: mark.description,
                      property: mark
                    };
                  })}
                  mapHeight={matches ? "100%" : "calc(100vh - 150px)"}
                  mapWidth={"100%"}
                  texts={layout}
                />
              </Skeleton>
            </Box>
          )}
          {!loading && (
            <Fab
              variant="extended"
              onClick={() => {
                setShowMap(!showMap);
                if (!showMap) scrollToTop();
              }}
              sx={{
                position: "fixed",
                bottom: matches ? 70 : 20,
                right: 15,
                backgroundColor: "white",
              }}
            >
              <Typography
                sx={{
                  color: "#7b6cd8",
                  textTransform: "none",
                  fontFamily: "poppins",
                }}
              >
                {showMap ? layout.hide_map_button[locale as string]: layout.show_map_button[locale as string]}
              </Typography>
              <MapIcon sx={{ ml: 1,color:'#7b6cd8' }} />
            </Fab>
          )}
          {profile?.role === "realtor" && (
            <Fab
              variant="extended"
              onClick={() => {
                setAddPropertyModal(!AddProperty);
              }}
              sx={{
                position: "fixed",
                bottom: matches ? 70 : 20,
                left: matches ? 20 : 95,
                backgroundColor: "#7b6cd8",
                '&:hover': {
                  backgroundColor: "#493f8d",
                }
              }}
            >
              <Typography
                sx={{
                  color: "white",
                  textTransform: "none",
                  fontFamily: "poppins",
                }}
              >
                {layout.add_property_button[locale as string]}
              </Typography>
            </Fab>
          )}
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
            <AuthModal closeDialog={handleClose} logType={true} loginData={layout.loginModal} signupData={layout.signupModal} />
          </DialogContent>
        </ModalDialog>
      </Modal>
      {!loadingCompanies && profile && (
        <AddPropertyModal
          open={AddProperty}
          filters={filters}
          onClose={() => {
            setAddPropertyModal(false);
          }}
          companies={companies}
          user={profile}
          locale={locale}
          layout={layout}
        />
      )}
    </Box>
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

export default HomePage;
