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
import { useSearch } from "@/app/contexts/SearchContext";

const HomePage: FC<HomeProps> = ({ joinPageProps }) => {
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
  } = useSearch();
  const { push, asPath, query, locale, isReady } = router;

  const [filters, setFilters] = useState<any[]>([
    {
      id: "house",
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
      id: "apartment",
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
      id: "villa",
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
      id: "penthouse",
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
      id: "business",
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
      id: "building",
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

  const [index, setIndex] = useState(
    query.type ? filters.findIndex((filter) => filter.id === query.type) : 0
  );

  const [searchLoading, setSearchLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [showMap, setShowMap] = useState(true);
  const [price, setPrice] = useState("");
  const [size, setSize] = useState("");
  const [amenities, setAmenities] = useState([]);
  const [mapMarkers, setMapMarkers] = useState<any>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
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
    query: searchQuery,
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
    // Set a timeout to switch loading to false after 3 seconds
    const timer = setTimeout(() => {
      setSearchLoading(false);
    }, 2000); // Adjust time as necessary

    // Clear the timeout if the component unmounts
    return () => clearTimeout(timer);
  }, [searchLoading]);

  // useEffect(() => {
  //   // This effect updates the index based on the URL's query.type
  //   const newIndex = filters.findIndex(filter => filter.id === query.type);
  //   if (newIndex !== -1) {
  //     setIndex(newIndex);
  //   } else {
  //     setIndex(0);  // Default to 0 ('house') if query.type is invalid or not present
  //   }
  // }, [query.type, filters]);

  // useEffect(() => {
  //   if (isReady) {
  //     //console.log("QUERY ready set", router);
  //   }
  // }, [query.type, filters, isReady, router]);

  useEffect(() => {
    if(type){
      setIndex(filters.findIndex(filter => filter.id === type));
    }
  },[filters, type]);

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
    if (status && status !== "") newQuery["status"] = status;
    if (rentalOptions && rentalOptions !== "") newQuery["rentalOptions"] = rentalOptions;
    newQuery["type"] = filters[index].id;
    newQuery["price"] = priceRange.join(",");
    if (stat && stat !== "") newQuery["stat"] = stat;
    if (sizeRange) newQuery["size"] = sizeRange.join(",");
    if (bedrooms && bedrooms !== 0) newQuery["bedrooms"] = bedrooms;
    if (bathrooms && bathrooms !== 0) newQuery["bathrooms"] = bathrooms;
    if (selectedAmenities.length > 0) newQuery["amenities"] = selectedAmenities.join(",");

    //const searchString = new URLSearchParams(newQuery).toString();

    const searchString = new URLSearchParams(newQuery).toString();
    router.push(`/?${searchString}`, undefined, { shallow: true });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amenities, index, price, size, status, page,bedrooms,bathrooms,type,selectedAmenities,priceRange,sizeRange,stat,rentalOptions]);

  useEffect(() => {
    console.log("Router:", router.asPath);

    const query = new URLSearchParams(router.asPath.split('?')[1]);

      const status = query.get('status');
      const rentalOptions = query.get('rentalOptions');
      const type = query.get('type');
      const price = query.get('price');
      const stat = query.get('stat');
      const size = query.get('size');
      const bedrooms = query.get('bedrooms');
      const bathrooms = query.get('bathrooms');
      const amenities = query.get('amenities');

      setStatus(status || '');
      setRentalOptions(rentalOptions || '');
      setType(type || '');
      setPriceRange(price ? price.split(',').map(Number) : []);
      setStat(stat || '');
      setSizeRange(size ? size.split(',').map(Number) : []);
      setBedrooms(bedrooms ? parseInt(bedrooms) : 0);
      setBathrooms(bathrooms ? parseInt(bathrooms) : 0);
      setSelectedAmenities(amenities ? amenities.split(',') : []);
    
    // if (query.type) {
    //   const index = filters.findIndex((filter) => filter.id === query.type);
    //   setIndex(index);
    // }
    // setPrice(query.price ? query.price.toString() : "");
    // setSize(query.size ? query.size.toString() : "");
    // setBedrooms(query.bedrooms ? query.bedrooms as unknown as number : 0);
    // setBathrooms(query.bathrooms ? query.bathrooms as unknown as number : 0);
    // setStatus(query.status ? query.status.toString() : "");
    // setRentalOptions(query.rentalOptions ? query.rentalOptions.toString() : "");
    // //setSelectedAmenities(query.amenities ? query.amenities.toString().split(",") : []);
    // setStat(query.stat ? query.stat.toString() : "");
    // if (query.amenities) {
    //   const amenities = query.amenities as string | any;
    //   const amenitiesArray = amenities.split(",");
    //   console.log("Amenities:", amenitiesArray);
    //   setSelectedAmenities(amenitiesArray);
    // }
    // console.log("Query:", query.amenities);

    // setLoading(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady]);

  const handlePageChange = (event: any, value: any) => {
    scrollToTop();
    setLoading(true);
    setPage(value);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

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
                ? { xs: "100%", sm: "100%", md: "49vw", lg: "70%" }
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
                        <PropertyCard property={property} locale={locale} />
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
              <Card sx={{
                width: showMap
                ? { xs: "100%", sm: "100%", md: "49vw", lg: "70%" }
                : "98%",
                height: "100%",
              
              }}>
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
                minWidth: { xs: "100%", sm: "100%", md: "45%", lg: "35%" },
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
