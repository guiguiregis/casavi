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
import { Checkbox, CheckboxProps, Container, FormControlLabel, FormGroup, Pagination, Typography } from "@mui/material";
import { useAuth } from "@/app/contexts/AuthContext";
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";
import Swal from 'sweetalert2'
import { styled } from '@mui/material/styles';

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
  const [index, setIndex] = useState(0);
  const [searchLoading, setSearchLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [showMap, setShowMap] = useState(false);
  const [amenities, setAmenities] = useState([]);
  const [mapMarkers, setMapMarkers] = useState<any>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(['all']);
  const limit = showMap ? 9 : 12;
  const { properties, loading, setLoading, error } = useProperties({
    property: true,
  });
  const { userProfile, profile, updateUser, setLoadingProfile }: any =
    useAuth();

    const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);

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

  const BpIcon = styled('span')(({ theme }) => ({
    borderRadius: 3,
    width: 16,
    height: 16,
    boxShadow:
      theme.palette.mode === 'dark'
        ? '0 0 0 1px rgb(16 22 26 / 40%)'
        : 'inset 0 0 0 1px rgba(16,22,26,.2), inset 0 -1px 0 rgba(16,22,26,.1)',
    backgroundColor: theme.palette.mode === 'dark' ? '#394b59' : '#f5f8fa',
    backgroundImage:
      theme.palette.mode === 'dark'
        ? 'linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))'
        : 'linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))',
    '.Mui-focusVisible &': {
      outline: '2px auto rgba(19,124,189,.6)',
      outlineOffset: 2,
    },
    'input:hover ~ &': {
      backgroundColor: theme.palette.mode === 'dark' ? '#30404d' : '#ebf1f5',
    },
    'input:disabled ~ &': {
      boxShadow: 'none',
      background:
        theme.palette.mode === 'dark' ? 'rgba(57,75,89,.5)' : 'rgba(206,217,224,.5)',
    },
  }));
  
  const BpCheckedIcon = styled(BpIcon)({
    backgroundColor: '#8771D1',
    backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))',
    '&::before': {
      display: 'block',
      width: 16,
      height: 16,
      backgroundImage:
        "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath" +
        " fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 " +
        "1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
      content: '""',
    },
    'input:hover ~ &': {
      backgroundColor: '#8771D1',
    },
  });

  function BpCheckbox(props: CheckboxProps) {
    return (
      <Checkbox
        sx={{
          '&:hover': { bgcolor: 'transparent' },
        }}
        disableRipple
        color="default"
        checkedIcon={<BpCheckedIcon />}
        icon={<BpIcon />}
        inputProps={{ 'aria-label': 'Checkbox demo' }}
        {...props}
      />
    );
  }

  const handleStatusChange = (status: string) => {
    if (status === 'all') {
      setSelectedStatuses(['all']);
    } else {
      setSelectedStatuses((prevStatuses) => {
        if (prevStatuses.includes(status)) {
          return prevStatuses.filter((s) => s !== status);
        } else {
          const updatedStatuses = prevStatuses.filter((s) => s !== 'all');
          return [...updatedStatuses, status];
        }
      });
    }
  };

  const m_filteredProperties = filteredProperties.filter((property) => {
    if (selectedStatuses.includes('all')) {
      return true;
    }
    if (selectedStatuses.includes('draft') && property.draft) {
      return true;
    }
    if (selectedStatuses.includes('undraft') && !property.draft) {
      return true;
    }
    if (selectedStatuses.includes(property.listing_status)) {
      return true;
    }
    return false;
  });

  const randomIndex = Math.floor(Math.random() * properties.length);

  return (
    <Container
      maxWidth="xl"
      sx={{
        paddingTop: "120px",
      }}
    >
      <Box>
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: "medium",
            fontSize: "24px",
            color: "#2d2d2d",
          }}
        >
          {layout?.favorites_title[locale as string]}
        </Typography>
      </Box>
      <Box
        sx={{
          marginTop: "20px",
          borderRadius: "12px",
          backgroundColor: "white",
          padding: "10px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          fontSize: "20px",
          fontFamily: "Poppins",
          fontWeight: "medium",
          
        }}
      >
        <Typography sx={{
          fontFamily: "Poppins",
          fontWeight: "medium",
          fontSize: "18px",
          color: "#A2A0B0",
        }}>{layout?.filters.filterTitle[locale as string]}</Typography>
        <FormGroup row >
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('all')}
                onChange={() => handleStatusChange('all')}
                // sx={{
                //   '& .MuiSvgIcon-root': {
                //     borderRadius: '10px', // Customize border radius here
                //   },
                //   color: '#A2A0B0', // Default color
                //   '&.Mui-checked': {
                //     color: '#8771D1', // Customize selected color here
                //   },
                  
                // }}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_all_text[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('listed')}
                onChange={() => handleStatusChange('listed')}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_listed_title[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('delisted')}
                onChange={() => handleStatusChange('delisted')}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_delisted_title[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('draft')}
                onChange={() => handleStatusChange('draft')}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_draft_title[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('undraft')}
                onChange={() => handleStatusChange('undraft')}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_undraft_title[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
        </FormGroup>
      </Box>
      {userProfile ? (
        <Box
          sx={{
            width: showMap
              ? { xs: "100%", sm: "100%", md: "49vw", lg: "70%" }
              : "100%",
            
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
          ) : m_filteredProperties.length > 0 ? (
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
          {loading ? (
            <></>
          ) : filteredProperties.length > 0 ? (
            <><Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "medium",
                  fontSize: "20px",
                  color: "#A2A0B0",
                  mt: 4,
                  mb: 1,
                }}
              >
                {locale === "es"
                  ? "Propiedades similares"
                  : "Properties you may like"}
              </Typography><Grid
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
                      (prop) => (prop.state !== properties[randomIndex].state ||
                        prop.status === properties[randomIndex].status) &&
                        profile && profile.favorite_properties && !profile.favorite_properties.includes(prop.id)
                    )
                    .map((prop, index) => (
                      <Grid xs={5} sm={2} md={2} lg={2} key={index}>
                        <PropertyCard property={prop} locale={locale} texts={layout} />
                      </Grid>
                    ))}
                </Grid></>
          )
          :
          <></>
          }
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

export default DefaultPage;
