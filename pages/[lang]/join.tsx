import FaqSection from "@/app/components/FaqSection";
import FeatureSection from "@/app/components/FeatureSection";
import "@fontsource/poppins"; // Defaults to weight 400 with all styles included.
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import HomeSection from "@/app/components/HomeSection";
import JoinWaitlistForm from "@/app/components/JoinWaitlistForm";
import PricingSection from "@/app/components/PricingSection";
import SendMailModal from "@/app/components/sendMailModal";
import { GetStaticPaths, GetStaticProps } from 'next';
import {
  navItems,
  featuresTitles,
  pricing,
  faqs,
  waitlistForm,
  sendMailModal,
  footerItems,
  features,
} from "@/app/utils/data";
import { Container } from "@mui/material";
import { useRouter } from "next/router";
import { client } from "../../lib/sanity.client"
import { FC, useState } from "react";
import { joinPageQuery } from "../../helpers/queries/joinPage";
import { HomeProps, JoinPageProps,MenuItem } from "@/app/utils/interfaces";

import { ParsedUrlQuery } from 'querystring';

const JoinPage: FC<HomeProps> = ({joinPageProps}) => {

  const router = useRouter();

  const { locale } = router;

  console.log('join page:',locale,joinPageProps);
  
  
  const [open, setOpen] = useState(false);
  const [openSendModal, setOpenSendModal] = useState(false);
  const availableLanguages = ["en", "es"];
  const slocale = availableLanguages.includes(locale as string) ? locale : "en";
  
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setOpenSendModal(false);
  };

  return (
    <>
      {/* <Header
        setOpen={handleClickOpen}
        joinPageProps={joinPageProps}
        locale={slocale as string}
      /> */}
      <Container maxWidth="xl">
        <HomeSection setOpen={setOpen} locale={slocale as string} joinPageProps={joinPageProps} />
        <FeatureSection
          joinPageProps={joinPageProps}
          locale={slocale as string}
        />
        <PricingSection
          setOpen={setOpenSendModal}
          joinPageProps={joinPageProps}
          locale={slocale as string}
        />
        <FaqSection
          joinPageProps={joinPageProps}
          locale={slocale as string}
        />
        <JoinWaitlistForm
          locale={slocale as string}
          open={open}
          handleClose={handleClose}
          joinPageProps={joinPageProps}
        />
        <SendMailModal
          open={openSendModal}
          handleClose={handleClose}
          joinPageProps={joinPageProps}
          locale={slocale as string}
        />
      </Container>
      <Footer joinPageProps={joinPageProps} locale={slocale as string} />
    </>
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

console.log("look");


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

export default JoinPage;
