import { useRouter } from "next/router";
import { FC, useState } from "react";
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

const supportedLanguages = ["en", "es"]; // Add more languages as needed

const HomePage: FC<HomeProps> = ({ joinPageProps }) => {
  const router = useRouter();
  const { locale } = router;
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(true);
  const [collection, setCollection] = useState(null);

  const filters = [
    {
      text: "Houses",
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
      text: "Appartments",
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
      text: "Villas",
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
      text: "Penthouse",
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
      text: "Business",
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
      text: "Buildings",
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
      text: "Farms",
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

  useEffect(() => {
    // Set a timeout to switch loading to false after 3 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Adjust time as necessary

    // Clear the timeout if the component unmounts
    return () => clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    // Set a timeout to switch loading to false after 3 seconds
    const timer = setTimeout(() => {
      setSearchLoading(false);
    }, 2000); // Adjust time as necessary

    // Clear the timeout if the component unmounts
    return () => clearTimeout(timer);
  }, [searchLoading]);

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
                maxWidth: "60%",
                px: 4,
                py: 4,
              }}
            >
              {searchLoading ? (
                <Grid
                  container
                  rowSpacing={2}
                  spacing={{ xs: 2, md: 3 }}
                  columns={{ xs: 1, sm: 3, md: 12 }}
                  sx={{ flexGrow: 1, width: "100%" }}
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <Grid xs={1} sm={1} md={4} key={i}>
                      <Skeleton
                        variant='rectangular'
                        width="100%"
                        height="100%"
                      >
                        <PropertyCard />
                      </Skeleton>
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
            <Box
              sx={{
                minWidth: "40%",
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
                <CsGoogleMap />
              </Skeleton>
            </Box>
          </CssVarsProvider>
        </Box>
      </Stack>
    </Box>
  );
};

export async function getStaticProps() {
  const data = await client.fetch<JoinPageProps[]>(`*[_type == "joinPage"]
  {
    ...,
    right_carousel[] {
      ...,
      image {
        en {
          asset-> {
            url
          }
        },
        es {
          asset-> {
            url
          }
        }
      },
    },
    SupportingCompany{
      ...,
      companyImages[]{
        asset-> {
          url
        }
      },
    },
    socialMedia{
      ...,
      items[] {
        ...,
        icon{
          asset-> {
            url
          }
        }
      }
    }
  }`);

  if (!data) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      joinPageProps: data[0],
    },
    revalidate: 10, // Optionally, enable ISR with a revalidation time (in seconds)
  };
}

export default HomePage;
