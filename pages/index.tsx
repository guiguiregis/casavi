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
import { Stack } from "@mui/joy";
import { Card, CardContent, Box, Container } from "@mui/joy";
import { CssVarsProvider } from "@mui/joy/styles";
import CsGoogleMap from "@/app/components/GoogleMaps";

const supportedLanguages = ["en", "es"]; // Add more languages as needed

const HomePage: FC<HomeProps> = ({ joinPageProps }) => {
  const router = useRouter();
  const [index, setIndex] = useState(0);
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
  return (
    <Box sx={{ marginTop: "90px" }}>
      <Stack>
        <Filters index={index} setIndex={setIndex} filters={filters} />
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            mt: 7.5,
            //height: '100vh'
          }}
        >
          <CssVarsProvider>
            <Box sx={{ width: "60%", px: 1 }}>
              {/* <AccommodationList /> */}
              {index}
            </Box>
            <Box sx={{ 
              width: "40%",
              backgroundColor: "#706cf76b",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              
             }}>
              {/* Here you would insert your map component */}
              <CsGoogleMap />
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
