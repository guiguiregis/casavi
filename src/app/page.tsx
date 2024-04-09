/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import {
  Container,
} from "@mui/material";
import "@fontsource/poppins"; // Defaults to weight 400 with all styles included.
import Header from "./components/Header";
import Footer from "./components/Footer";
import JoinWaitlistForm from "./components/JoinWaitlistForm";
import SendMailModal from "./components/sendMailModal";
import HomeSection from "./components/HomeSection";
import FeatureSection from "./components/FeatureSection";
import PricingSection from "./components/PricingSection";
import FaqSection from "./components/FaqSection";
import axios from 'axios';
import { faqs, features, featuresTitles, pricing } from './utils/data';
import { LocaleProvider } from "@/app/context/LocaleContext";
import { NextApiRequest } from 'next';

//{ country }: { country: string }
const Home = () => {
  //const locale = country === 'DO' ? 'es' : 'en';
  const [open, setOpen] = useState(false);
  const [openSendModal, setOpenSendModal] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setOpenSendModal(false);
  };

  return (
    <LocaleProvider >
      <Header handleClickOpen={handleClickOpen} />
      <Container maxWidth="xl">
        <HomeSection setOpen={setOpen} />
        <FeatureSection features={features} featureTitle={featuresTitles[0]} />
        <PricingSection pricings={pricing} setOpen={setOpenSendModal} featureTitle={featuresTitles[1]} />
        <FaqSection faqs={faqs} featureTitle={featuresTitles[2]} />
        <JoinWaitlistForm
          open={open}
          handleClickOpen={handleClickOpen}
          handleClose={handleClose}
        />
        <SendMailModal open={openSendModal} handleClose={handleClose} />
      </Container>
      <Footer />
    </LocaleProvider>
  );
}

// export async function getServerSideProps({ req }: { req: NextApiRequest }) {
//   // Replace YOUR_ACCESS_TOKEN with your actual ipinfo.io access token
//   const API_TOKEN = process.env.GEO_API_KEY;
//   let country = 'CA'; // Default to US

//   try {
//     // Extract the visitor's IP address from the request headers
//     const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
//     // Call ipinfo.io API to get the location data
//     const response = await fetch(`https://ipinfo.io/${ip}?token=${API_TOKEN}`, {
//       headers: {
//         Accept: 'application/json',
//       },
//     });
//     const data = await response.json();
//     country = data.country;
//   } catch (error) {
//     console.error('Error fetching IP information:', error);
//     // Handle errors or fallback scenarios
//   }

//   return {
//     props: {
//       country,
//     },
//   };
// }

export default Home;

