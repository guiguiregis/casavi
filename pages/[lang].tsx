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
import { FC, useState } from "react";
import { client } from "../lib/sanity.client"
import { joinPageQuery } from "../helpers/queries/joinPage";
import { HomeProps, JoinPageProps,MenuItem } from "@/app/utils/interfaces";

import { ParsedUrlQuery } from 'querystring';

interface IParams extends ParsedUrlQuery {
    lang: string;
}


// export async function getStaticProps() {
//   console.log('JOIN:');
  
//   const data = await client.fetch<JoinPageProps[]>(`*[_type == "joinPage"]`);
//   console.log('JOINin:', data);

//   // Check if data is fetched correctly
//   if (!data) {
//     return {
//       notFound: true,
//     };
//   }

//   return {
//     props: {
//       joinPage: data,
//     },
//     revalidate: 10, // Optionally, enable ISR with a revalidation time (in seconds)
//   };
// };

const LanguagePage: FC<HomeProps> = ({joinPageProps}) => {
  //const { joinPage } = props;
  const router = useRouter();

  const { locale } = router;

  console.log('join page:',joinPageProps);
  
  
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
      <Header
        handleClickOpen={handleClickOpen}
        menuItems={joinPageProps?.menu_items||[]}
        joinButton={joinPageProps?.joinButton||{en:'',es:''}}
        locale={slocale as string}
      />
      <Container maxWidth="xl">
        <HomeSection setOpen={setOpen} navItems={navItems} locale={slocale as string} joinPageProps={joinPageProps} />
        <FeatureSection
          features={joinPageProps?.features}
          featureTitle={joinPageProps?.featureTitles[0]}
          locale={slocale as string}
        />
        <PricingSection
          pricings={joinPageProps?.pricings}
          setOpen={setOpenSendModal}
          featureTitle={joinPageProps?.featureTitles[1]}
          locale={slocale as string}
        />
        <FaqSection
          faqs={joinPageProps?.faqs}
          featureTitle={joinPageProps?.featureTitles[2]}
          locale={slocale as string}
        />
        <JoinWaitlistForm
          locale={slocale as string}
          open={open}
          handleClickOpen={handleClickOpen}
          handleClose={handleClose}
          waitlistForm={joinPageProps?.waitListForm}
        />
        <SendMailModal
          open={openSendModal}
          handleClose={handleClose}
          sendMailModal={joinPageProps?.sendEmail}
          locale={slocale as string}
        />
      </Container>
      <Footer footerItems={joinPageProps?.footer.items} navItems={joinPageProps?.menu_items} locale={slocale as string} />
    </>
  );
};

export default LanguagePage;

// export const getStaticProps: GetStaticProps = async () =>{
//   //const joinPage =  await client.fetch(joinPageQuery);
//   //console.log('JOINin:',joinPage);
//   return {
//     props: {
//       joinPage,
//     },
//   };
// }
