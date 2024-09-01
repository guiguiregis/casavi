import React, { use, useEffect, useState } from "react";
import "../src/app/globals.css";
import Box from "@mui/joy/Box";
import useProperties from "@/app/contexts/useProperties";
import { LayoutPageProps, Property } from "@/app/utils/interfaces";
import { useRouter } from "next/router";
import { useSearch } from "@/app/contexts/SearchContext";
import IconComponent from "@/app/components/IconComponent";
import { Card, CardContent, Grid, Skeleton, Stack } from "@mui/joy";
import PropertyCard from "@/app/components/PropertyCard";
import { Pagination, Typography } from "@mui/material";
import { useAuth } from "@/app/contexts/AuthContext";
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";

interface HomePageProps {
  layout: LayoutPageProps;
}

const DefaultPage = ({layout}:HomePageProps) => {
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
  const [filters, setFilters] = useState<any[]>([
    {
      id: "home",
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
      id: "apartement",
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
  const [index, setIndex] = useState(0);
  const [searchLoading, setSearchLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [showMap, setShowMap] = useState(false);
  const [amenities, setAmenities] = useState([]);
  const [mapMarkers, setMapMarkers] = useState<any>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const limit = showMap ? 9 : 12;
  const { properties, loading, setLoading, error } = useProperties({
    property: true,
  });
  const { userProfile, profile, updateUser, setLoadingProfile }: any =
    useAuth();

  useEffect(() => {
    if (properties && !loading && profile) {
      const favorites = profile.favorite_properties;
      if (favorites) {
        const markers = properties.filter((property) =>
          profile.favorite_properties.includes(property.id)
        ); //property.type.includes(filters[index].id) &&
        setFilteredProperties(markers);
      }
      //   setMapMarkers(properties);
    }
  }, [properties, loading, router.query, profile]);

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

  const randomIndex = Math.floor(Math.random() * properties.length);

  return (
    <Box sx={{ marginTop: "90px", marginX: "10px" }}>
      {userProfile ? (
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
                  columns={{ xs: 5, sm: 6, md: 6, lg: 12 }}
                >
                  {filteredProperties.map((property, index) => (
                    <Grid xs={5} sm={2} md={2} lg={2} key={index}>
                      <PropertyCard property={property} locale={locale} texts={layout}/>
                    </Grid>
                  ))}
                </Grid>
                <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                  {totalPages > 1 && (
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={handlePageChange}
                    />
                  )}
                </Box>
              </Stack>
              <Stack
                sx={{
                  width: "100%",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: "medium",
                    fontSize: "23px",
                    mt: 4,
                    mb: 1,
                  }}
                >
                  {locale === "es"
                    ? "Propiedades similares"
                    : "Properties you may like"}
                </Typography>

                <Grid
                  container
                  rowSpacing={4}
                  columnSpacing={{ xs: 2, md: 2 }}
                  mt={1}
                  sx={{
                    width: "100%",
                  }}
                  columns={{ xs: 5, sm: 6, md: 6, lg: 12 }}
                >
                  {properties
                    .slice(0, 5)
                    .filter(
                      (prop) =>
                        (prop.state !== properties[randomIndex].state ||
                        prop.status === properties[randomIndex].status) &&
                        profile && profile.favorite_properties && !profile.favorite_properties.includes(prop.id)
                    )
                    .map((prop, index) => (
                      <Grid xs={5} sm={2} md={2} lg={2} key={index}>
                        <PropertyCard property={prop} locale={locale} texts={layout}  />
                      </Grid>
                    ))}
                </Grid>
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

export default DefaultPage;
