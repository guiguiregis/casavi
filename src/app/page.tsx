/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/rules-of-hooks */
"use client"; // This line tells Next.js that this is a Client Component
import Image from "next/image";
import styles from "./page.module.css";
import { NextSeo } from 'next-seo';
import React, { useEffect, useState } from "react";
import {
  Container,
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link,
} from "@mui/material";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { ArrowForward } from "@mui/icons-material";
import { CheckSharp } from "@mui/icons-material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CheckIcon from "@mui/icons-material/Check";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { alpha } from "@mui/system";
import "@fontsource/poppins"; // Defaults to weight 400 with all styles included.
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Header from "./components/Header";
import { ThemeProvider } from "@mui/material/styles";
import Footer from "./components/Footer";
import JoinWaitlistForm from "./components/JoinWaitlistForm";
import Script from "next/script";
import SendMailModal from "./components/sendMailModal";
import SwipeableViews from "react-swipeable-views";
import MobileStepper from "@mui/material/MobileStepper";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import { useTheme } from "@mui/material/styles";
import Pagination from "@mui/lab/Pagination";
import useMediaQuery from '@mui/material/useMediaQuery';
import TwoSidedLayout from "./components/TwoSidedLayout";
import HomeSection from "./components/HomeSection";
import FeatureSection from "./components/FeatureSection";
import FeatureTitleSection from "./components/FeatureTitleSection";
import PricingSection from "./components/PricingSection";
import FaqSection from "./components/FaqSection";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [openSendModal, setOpenSendModal] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setOpenSendModal(false);
  };

  const features = [
    {
      title: "Manage Property Listings",
      points: [
        "Affordably list and manage properties",
        "Gain an additional marketing channel to drive organic growth.",
      ],
      image: "images/property.svg",
    },
    {
      title: "Manage your Realty Team",
      points: [
        "Invite and manage your realty team",
        "Manage your teams listings",
        "Track valuable sales analytics for your team such as sales history, average monthly sales, and more",
      ],
      image: "images/team.svg",
    },
    {
      title: "Connect with Clients Globally & Easily",
      points: [
        "Leverage our in-app video calling and booking system to quickly and easily connect with clients",
        "Connect your social media accounts so that clients can see your business content in one click!",
      ],
      image: "images/connect.svg",
    },
  ];

  const featuresTitles = [
    {
      title1: "FEATURES",
      title2: "Casavi Features",
      description: [
        "A streamlined and affordable way to manage your property",
        "listings, and realty business, all in one place.",
      ],
    },
    {
      title1: "PRICING",
      title2: "Simple, transparent pricing",
      description: ["Pricing you can trust, for a product you can rely on"],
    },
    {
      title1: "FAQ's",
      title2: "Let’s get down to business",
      description: ["How can we help?"],
    },
  ];

  const pricing = [
    {
      title: "Basic Plan",
      price: "$25",
      priceFrequency: "/mo",
      priceDetails: "$12.50 USD per listing",
      description: "List up to 2 properties for 30 days",
      features: [
        "Up to 10 photos & 1 video",
        "Unlimited edits to listings",
        "Ability to manage your team",
        "Ability to message with clients",
      ],
      cta: "Select Plan",
      type: "normal",
    },
    {
      title: "Plus Plan",
      price: "$49",
      priceFrequency: "/mo",
      priceDetails: "$9.80 USD per listing",
      description: "List up to 5 properties for 30 days",
      features: [
        "Up to 10 photos & 1 video",
        "Unlimited edits to listings",
        "Ability to manage your team",
        "Ability to message with clients",
      ],
      cta: "Select Plan",
      type: "blue,popular",
    },
    {
      title: "Premium Plan",
      price: "$75",
      priceFrequency: "/mo",
      priceDetails: "$7.50 USD per listing",
      description: "List up to 10 properties for 30 days",
      features: [
        "Up to 10 photos & 1 video",
        "Unlimited edits to listings",
        "Ability to manage your team",
        "Ability to message with clients",
      ],
      cta: "Select Plan",
      type: "normal",
    },
    {
      title: "Max Plan",
      price: "195",
      priceFrequency: "/mo",
      priceDetails: "$3.90 USD per listing",
      description: "List up to 50 properties for 30 days",
      features: [
        "Up to 10 photos & 1 video",
        "Unlimited edits to listings",
        "Ability to manage your team",
        "Ability to message with clients",
      ],
      cta: "Select Plan",
      type: "normal,max",
    },
  ];

  const faqs = [
    {
      question: "What can I manage within Casavi?",
      answer:
        "Casavi is built to onboard your realty team and properties for easy and seamless management. You can invite and manage your team, list and manage properties, and communicate with clients all within the app.",
    },
    {
      question: "How does Casavi let me interact with clients?",
      answer:
        "Casavi has in-app messaging. Clients will be able to message you, letting you chat with them.",
    },
    {
      question: "Is there a cost to edit property listings?",
      answer:
        "No. Casavi lets you edit listings as much as you’d like to make sure you can get that sale!",
    },
    {
      question: "Are there any hidden fees?",
      answer:
        "No. Our pricing is fully transparent. We understand the importance of cost management to maximize value on each listing.",
    },
    {
      question: "What happens if I hit my monthly limit on listings?",
      answer:
        "You’ll be able to either upgrade your monthly plan to access more listings per month, or you can purchase additional listings at your convenience.",
    },
    {
      question: "Why should I join the waitlist?",
      answer:
        "We’re offering waitlist members a special monthly price, and an additional 5 listings for the first month to help kickstart your experience! We understand the importance of having a reliable and capable product that enable businesses to scale effectively.",
    },
  ];

  return (
    <>
      <NextSeo title={'Casavi - Manage your realty firm under one roof'} />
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
    </>
  );
}

