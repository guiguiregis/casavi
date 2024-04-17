import { useRouter } from 'next/router';
import LanguageSpecificPage from './[lang]';
import { client } from "../lib/sanity.client"
import { FC, useState } from "react";
import { joinPageQuery } from "../helpers/queries/joinPage";
import { HomeProps, JoinPageProps } from "@/app/utils/interfaces";

const HomePage: FC<HomeProps> = ({joinPageProps}) => {
  
  return <LanguageSpecificPage joinPageProps = {joinPageProps} />;
}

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