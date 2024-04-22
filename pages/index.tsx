import { useRouter } from 'next/router';
import { FC, useState } from "react";
import { joinPageQuery } from "../helpers/queries/joinPage";
import { HomeProps, JoinPageProps } from "@/app/utils/interfaces";
import { useEffect } from 'react';
import Landing from './[lang]';
import Join from './[lang]/join';
import Message from './[lang]/messages';
import Team from './[lang]/team';
import Favs from './[lang]/favorites';
import '../src/app/globals.css';
import Box from '@mui/joy/Box';
import { client } from "../lib/sanity.client"

const supportedLanguages = ['en', 'es']; // Add more languages as needed

const HomePage: FC<HomeProps> = ({joinPageProps}) =>  {
  const router = useRouter();
  const { locale,pathname } = router;
  console.log(pathname);
  return (
    <Box sx={{marginTop:'90px',marginX:'10px'}}>
      <Landing />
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
  }`
);

console.log("look",data);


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
};

export default HomePage;