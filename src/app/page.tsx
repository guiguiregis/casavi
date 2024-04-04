/* eslint-disable react-hooks/rules-of-hooks */
"use client"; // This line tells Next.js that this is a Client Component
import Image from "next/image";
import styles from "./page.module.css";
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
        "Gain international reach to clients via the platform to expand your sales funnel and sell-through rate.",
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
      {/* <Script
        src="//static.klaviyo.com/onsite/js/klaviyo.js?company_id=Y6q2vN"
        strategy="afterInteractive"
      /> */}
      {/* <script type="text/javascript" src="//static.klaviyo.com/onsite/js/klaviyo.js?company_id=Y6q2vN" ></script> */}
      <Header handleClickOpen={handleClickOpen} />
      <Container
        maxWidth="xl"
        sx={{
          //mt: { xs: 16, sm: 25, md: 12, lg: 12 },
        }}
      >
        {homeSection(handleClickOpen)}
        {featuresSection(features, featuresTitles[0])}
        {pricingSection()}
        {faqSection()}
        <JoinWaitlistForm
          open={open}
          handleClickOpen={handleClickOpen}
          handleClose={handleClose}
        />
      </Container>
      <Footer />
    </>
  );

  function faqSection() {
    return (
      <Box
        id="faq"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          mt: 10,
          mb: 10,
        }}
      >
        {featureTitleSection(featuresTitles[2])}
        {FaqAccordion()}
      </Box>
    );
  }

  function pricingSection() {
    return (
      <Box
        id="pricing"
        sx={{
          pt: 8,
          pb: 4,
          px: 3,
          mt: 10,
          width: "100%",
          height: "100%",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "top",
          backgroundColor: "#180D39",
          borderRadius: 4,
        }}
      >
        {featureTitleSection(featuresTitles[1])}
        <Grid container spacing={4}>
          {pricing.map((plan) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={plan.title}>
              <Box sx={{ position: "relative", marginTop: "25px" }}>
                {plan.type.includes("popular") && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: {
                        xs: "-35px",
                        sm: "-35px",
                        md: "-40px",
                        lg: "-40px",
                      }, // Adjust the value for different breakpoints
                      //left: { xs: '50%', sm: '18.4%', md: '20.4%', lg: '20.5%' }, // Set to 50% to always be in the middle
                      //transform: 'translateX(-50%)', // This centers the box regardless of the screen size
                      bgcolor: "#F2CC8F",
                      py: 1,
                      px: 2,
                      borderTopRightRadius: "10px",
                      borderTopLeftRadius: "10px",
                      zIndex: 0,
                      // Adjust font size responsively if needed
                      "& > p": {
                        fontSize: {
                          xs: "12px",
                          sm: "14px",
                          md: "16px",
                          lg: "16px",
                        },
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: "medium",
                        color: "#180D39",
                        height: "100px",
                        fontSize: "16px",
                        fontFamily: "poppins",
                      }}
                    >
                      Most Popular
                    </Typography>
                  </Box>
                )}
                <Card
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    height: "100%",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: 3,
                    backgroundColor: plan.type.includes("blue")
                      ? "#21173b"
                      : "#180D39",
                    //border: "1px solid",
                    borderColor: plan.type.includes("popular")
                      ? "#f2cc8f"
                      : "#8871d158",
                    "&:before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      zIndex: 0,
                      margin: "-1px", // Adjust this value to the width of your border
                      borderRadius: "inherit", // Match border radius of Card
                      background: plan.type.includes("popular")
                        ? "linear-gradient(180deg, rgb(242, 204, 143) 0%, #f2cc8f2d 100%)"
                        : "linear-gradient(180deg, rgba(135,113,209,1) 0%, #8871d111 100%)",
                      padding: "2px", // Adjust this value to the width of your border
                      "-webkit-mask":
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      "-webkit-mask-composite": "destination-out",
                      "mask-composite": "exclude",
                    },
                  }}
                >
                  <CardContent>
                    <Typography
                      component="div"
                      sx={{
                        textAlign: "left",
                        color: "#ffffff",
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "16px",
                        fontWeight: "medium",
                        mb: 5,
                      }}
                    >
                      <span
                        style={{
                          color: plan.type.includes("popular")
                            ? "#F2CC8F"
                            : plan.type.includes("max")
                            ? "#8771D1"
                            : "white",
                        }}
                      >
                        {plan.title.split(" ")[0]}
                      </span>{" "}
                      {plan.title.split(" ").length > 1 &&
                        plan.title.split(" ").slice(1).join(" ")}
                    </Typography>
                    <Typography
                      component="div"
                      sx={{
                        textAlign: "left",
                        color: "#ffffff",
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "40px",
                        fontWeight: "regular",
                        mb: 2,
                      }}
                    >
                      {plan.price}
                      <Typography
                        variant="h6"
                        component="span"
                        sx={{
                          color: "#ffffff84",
                          fontFamily: "Poppins, sans-serif",
                          fontSize: "16px",
                          fontWeight: "regular",
                        }}
                      >
                        {plan.priceFrequency}
                      </Typography>
                    </Typography>
                    <Typography
                      sx={{
                        textAlign: "left",
                        color: "#ffffff",
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "14px",
                        fontWeight: "medium",
                        mb: 3,
                      }}
                    >
                      {plan.priceDetails}
                    </Typography>
                    <Typography
                      sx={{
                        textAlign: "left",
                        color: "#ffffff",
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "14px",
                        fontWeight: "medium",
                        mb: 2,
                      }}
                    >
                      {plan.description}
                    </Typography>
                    <List>
                      {plan.features.map((feature) => (
                        <ListItem key={feature} sx={{ p: 0.2 }}>
                          <ListItemIcon
                            sx={{
                              color: "#ffffff",
                              borderRadius: "50%", // Creates a circle
                              width: 20, // Circle size
                              height: 20, // Circle size
                              backgroundColor: alpha("#ffffff", 0.2), // Circle color
                              minWidth: "20px",
                              display: "flex",
                              justifyContent: "center",
                              marginRight: 1,
                              padding: "4px",
                            }}
                          >
                            {/* Set the color you want here */}
                            <CheckIcon
                              fontSize="small"
                              sx={{
                                height: "12px",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                            />
                          </ListItemIcon>
                          <ListItemText
                            primary={feature}
                            sx={{
                              fontFamily: "Poppins, sans-serif",
                              fontSize: "14px",
                              fontWeight: "medium",
                              color: "#ffffffbd",
                              maxWidth: "300px",
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                  <Button
                    sx={{
                      backgroundColor: "#8771D",
                    }}
                  />
                </Card>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            width: "100%",
            height: { xs: "auto", md: "70px" },
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexDirection: { xs: "column", md: "row" },
            mt: 5,
            p: 3,
            borderRadius: 4,
            backgroundColor: alpha("#ffffff", 0.1),
          }}
        >
          <Typography
            sx={{
              color: alpha("#ffffff", 0.7),
              fontFamily: "Poppins, sans-serif",
              fontSize: "16px",
              fontWeight: "medium",
              textAlign: "center",
            }}
          >
            Custom pricing available for Enterprises.
          </Typography>
          <Typography
            onClick={() => setOpenSendModal(true)}
            sx={{
              color: "#8771D1",
              fontFamily: "Poppins, sans-serif",
              fontSize: "16px",
              fontWeight: "medium",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
              cursor: "pointer",
            }}
          >
            Contact us
            <ArrowForward fontSize="medium" sx={{ color: "#8771D1" }} />
          </Typography>
        </Box>
        <SendMailModal open={openSendModal} handleClose={handleClose} />
      </Box>
    );
  }

  function FaqAccordion() {
    const [expanded, setExpanded] = useState(false);

    const handleChange = (panel: any) => (event: any, isExpanded: any) => {
      setExpanded(isExpanded ? panel : false);
    };

    return (
      <Container maxWidth="lg">
        {faqs.map((faq, index) => (
          <Accordion
            key={index}
            expanded={expanded === (`panel${index}` as any)}
            onChange={handleChange(`panel${index}`)}
            sx={{
              border: "none", // Removes all borders
              boxShadow: "none", // Removes box shadow
              "&:before": {
                display: "none", // Removes the default MUI border
              },
              "&:not(:last-child)": {
                borderBottom: "none", // Only adds bottom border
              },
            }}
          >
            <AccordionSummary
              expandIcon={
                expanded === (`panel${index}` as any) ? (
                  <RemoveIcon />
                ) : (
                  <AddIcon />
                )
              }
              aria-controls={`panel${index}a-content`}
              id={`panel${index}a-header`}
              sx={{
                padding: "12px 0", // Padding top and bottom
                borderBottom: "1px solid rgba(0, 0, 0, .125)", // Visible when expanded
                "&.Mui-expanded": {
                  minHeight: 48,
                },
                "& .MuiAccordionSummary-content.Mui-expanded": {
                  margin: "12px 0",
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "20px",
                  fontWeight: "medium",
                  color: "#000000",
                }}
              >
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails
              sx={{
                padding: "0", // Padding top and bottom
                pt: 2, // Padding top
                borderTop: "none", // Ensures no border on top of the details section
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "16px",
                  fontWeight: "regular",
                  color: "#333333",
                }}
              >
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    );
  }
}

function DotStepper({
  steps,
  activeStep,
  onStepChange,
}: {
  steps: any;
  activeStep: any;
  onStepChange: any;
}) {
  const theme = useTheme();

  return (
    <MobileStepper
      steps={steps}
      position="static"
      activeStep={activeStep}
      variant="dots"
      sx={{
        backgroundColor: theme.palette.background.default,
      }}
      backButton={null}
      nextButton={null}
      // This will remove the built-in back and next buttons
    />
  );
}

function homeSection(
  handleClickOpen: React.MouseEventHandler<HTMLButtonElement> | undefined
) {
  const backImage1 = "images/buildings.svg";
  const images = ["images/carousel4.png", "images/carousel5.png"];
  const imgCaptions = [
    {
      title: "List For Less",
      subtitle:
        "Access another channel for less that can help drive more traffic to your properties.",
    },
    {
      title: "Manage your realty firm under one roof",
      subtitle:
        "Manage your property listings, and employees all under one roof.",
    },
  ];
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = images.length;
  const intervalTime = 8000; // 3 seconds for each slide

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prevActiveStep) => {
        if (prevActiveStep === maxSteps - 1) {
          // Last image, go back to the first one
          return 0;
        }
        return prevActiveStep + 1;
      });
    }, intervalTime);

    return () => {
      clearInterval(interval); // Clean up the interval on component unmount
    };
  }, [maxSteps]);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStepChange = (step: React.SetStateAction<number>) => {
    setActiveStep(step);
  };

  // Call this function when a dot is clicked
  const handleDotClick = (index: React.SetStateAction<number>) => {
    setActiveStep(index);
  };

  return (
    <Box
      id="home"
      sx={{
        display: "flex",
        flexDirection: { xs: "column-reverse", md: "row" }, // Box 2 on top for xs to sm, side by side for md and up
        alignItems: "center",
        justifyContent: "center",
        //gap: { md: 4, lg: "102px" },
        mt: 12,
        // height: {
        //   xs: "100%",
        //   md: "calc(100vh - 110px)",
        //   lg: "calc(100vh - 110px)",
        // }, // Set the height to the viewport height
        //maxHeight: "1000px",
      }}
    >
      {/* First inner Box */}
      <Box
        sx={{
          color: "black", // Text color
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          px: { xs: 0, md: 0, lg: 5 }, // Padding left and right
          mt: { xs: '30px', md: 0, lg: 0 }, // Margin top
        }}
      >
        <Box
          sx={{
            width: "100%", // Set a specific width
            height: "100%",
            display: "flex",
            flexDirection: "column", // Arranges children in a column
            alignItems: "left",
            justifyContent: "center",
            //pt: { xs: 5, md: 17, lg: 15 }, // Padding top
          }}
        >
          <Typography
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "40px",
              width: { xs: "100%", lg: "462px" },
              fontWeight: "bold",
              color: "#180D39",
              textAlign: "left",
              lineHeight: "150%",
              mb: 3, // Margin bottom
            }}
          >
            Manage Your Realty Firm Under One Roof
          </Typography>
          <Typography
            sx={{
              mb: 3,
              fontFamily: "Poppins, sans-serif",
              fontSize: "18px",
              fontWeight: "regular",
              color: "#3B404A",
            }}
          >
            A streamlined and affordable way to publish your property listings,
            manage your realty team, and connect with potential clients - all in
            one place.
          </Typography>
          <List>
            {/* Map through your items here */}
            <ListItem
              alignItems="flex-start"
              sx={{
                pl: 0,
              }}
            >
              <ListItemIcon
                sx={{
                  color: "#8771D1",
                  borderRadius: "50%", // Creates a circle
                  width: 20, // Circle size
                  height: 20, // Circle size
                  minWidth: "20px",
                  backgroundColor: alpha("#8771D1", 0.2), // Circle color
                  display: "flex",
                  justifyContent: "center",
                  marginRight: 1,
                  padding: "4px",
                }}
              >
                {/* Set the color you want here */}
                <CheckIcon
                  fontSize="small"
                  sx={{
                    height: "13px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                />
              </ListItemIcon>
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "18px",
                  fontWeight: "medium",
                  color: "#3B404A",
                }}
              >
                List properties for as low as $12 USD per month
              </Typography>
            </ListItem>
            <ListItem
              alignItems="flex-start"
              sx={{
                pl: 0,
              }}
            >
              <ListItemIcon
                sx={{
                  color: "#8771D1",
                  borderRadius: "50%", // Creates a circle
                  width: 20, // Circle size
                  height: 20, // Circle size
                  minWidth: "20px",
                  backgroundColor: alpha("#8771D1", 0.2), // Circle color
                  display: "flex",
                  justifyContent: "center",
                  marginRight: 1,
                  padding: "4px",
                }}
              >
                {/* Set the color you want here */}
                <CheckIcon
                  fontSize="small"
                  sx={{
                    height: "13px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                />
              </ListItemIcon>
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "18px",
                  fontWeight: "medium",
                  color: "#3B404A",
                }}
              >
                Manage your staff, listings, and clients under one dashboard
              </Typography>
            </ListItem>
            <ListItem
              alignItems="flex-start"
              sx={{
                pl: 0,
              }}
            >
              <ListItemIcon
                sx={{
                  color: "#8771D1",
                  borderRadius: "50%", // Creates a circle
                  width: 20, // Circle size
                  height: 20, // Circle size
                  minWidth: "20px",
                  backgroundColor: alpha("#8771D1", 0.2), // Circle color
                  display: "flex",
                  justifyContent: "center",
                  marginRight: 1,
                  padding: "4px",
                }}
              >
                {/* Set the color you want here */}
                <CheckIcon
                  fontSize="small"
                  sx={{
                    height: "13px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                />
              </ListItemIcon>
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "18px",
                  fontWeight: "medium",
                  color: "#3B404A",
                }}
              >
                Frictionless communication & coordination with clients
              </Typography>
            </ListItem>
          </List>
          <Button
            onClick={handleClickOpen}
            sx={{
              mt: { xs: 5, sm: 5, lg: 10 },
              width: { xs: "fit-content", sm: "fit-content" },
              px: 4,
              whiteSpace: "nowrap",
              borderRadius: "8px",
              height: "48px",
              backgroundColor: "#8771D1",
              color: "white",
              fontFamily: "Poppins, sans-serif",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: "medium",
              "&:hover": {
                backgroundColor: "#7651aa",
              },
            }}
          >
            Join Waitlist
          </Button>
        </Box>
      </Box>
      {/* Second inner Box */}
      <Box
        id="bluebox"
        sx={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "auto", // Set the height to the viewport height
          pt: { lg: 0 }, // Padding top
          mt: { xs: '10px', md: 0, lg: 0 }, // Margin top
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: { xs: "100%", md: 510, lg: 780 }, // Smaller width on xs, fixed width on md
            //height: "100%",
            minHeight: { xs: "100%", sm: "100%", md: "100%", lg: "600px" },
            height: {
              xs: "100%",
              sm: "100%",
              md: "calc(100vh - 110px)",
              lg: "calc(100vh - 110px)",
            },
            maxHeight: "1000px",
            backgroundColor: "#8771D1",
            color: "white",
            borderRadius: 4,
            py: 3,
            position: "relative", // Needed for absolute positioning of the pseudo-element
            "&::before": {
              // Use ::after to overlay the image on the content if needed
              content: '""',
              position: "absolute",
              right: 0,
              bottom: 0,
              width: "50%", // Set width to 100% of the parent to maintain aspect ratio
              height: "50%", // Set height to 100% of the parent to maintain aspect ratio
              backgroundImage: `url(${backImage1})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "contain",
              backgroundPosition: "bottom right",
              pointerEvents: "none", // Allows clicking through the pseudo-element
              zIndex: 0, // Ensures the background image is behind the box content
            },
          }}
        >
          <Box
            sx={{
              mt: { xs: 0, sm: 0,md: 0, lg: 5 },
              mb: 2,
              //backgroundColor:'green',
              px: { xs: 3, sm: 3, md: 3, lg: 8 },
            }}
          >
            <SwipeableViews
              axis={theme.direction === "rtl" ? "x-reverse" : "x"}
              index={activeStep}
              onChangeIndex={handleStepChange}
              enableMouseEvents
            >
              {images.map((imgSrc, index) => (
                <>
                  <Box
                    key={index}
                    component="img"
                    sx={{
                      overflow: "hidden",
                      width: "100%",
                      //maxHeight: "200vh",
                      //backgroundColor:'yellow'
                    }}
                    src={imgSrc}
                    alt={`Carousel image ${index}`}
                  />
                  <Box
                    sx={{
                      key: index,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "top",
                      mt: 5,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "24px",
                        fontWeight: "extraBold",
                        color: "white",
                        textAlign: "center",
                        mb: 3,
                      }}
                    >
                      {imgCaptions[index].title}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "14px",
                        fontWeight: "regular",
                        color: "white",
                        textAlign: "center",
                        maxWidth: "400px",
                      }}
                    >
                      {imgCaptions[index].subtitle}
                    </Typography>
                  </Box>
                </>
              ))}
            </SwipeableViews>
          </Box>

          <Box
            sx={{
              position: "absolute",
              backgroundPosition: "bottom",
              bottom: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: { xs: 5, sm: 5, md: 5, lg: 10 }, // Margin bottom
            }}
          >
            {Array.from({ length: maxSteps }, (_, index) => (
              <Button
                key={index}
                size="small"
                onClick={() => handleDotClick(index)}
                sx={{
                  borderRadius: "50%",
                  width: theme.spacing(1),
                  height: theme.spacing(1),
                  margin: "0 2px",
                  padding: 0,
                  minWidth: 0,
                  "&.MuiButtonBase-root": {
                    backgroundColor:
                      activeStep !== index ? "#f5f5f57a" : "white",
                    width: activeStep === index ? theme.spacing(4) : "white",
                    borderRadius: activeStep === index ? "10px" : "50%",
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function featuresSection(
  features: { title: string; points: string[]; image: string }[],
  featuresTitles: { title1: string; title2: string; description: string[] }
) {
  return (
    <Box
      id="features"
      sx={{
        pt: { xs: 10, sm: 10, lg: 10 },
      }}
    >
      {featureTitleSection(featuresTitles)}
      <Grid container spacing={4} sx={{}}>
        {features.map((feature) => (
          <Grid item xs={12} sm={6} md={4} lg={4} key={feature.title} sx={{}}>
            <Box sx={{ textAlign: "center" }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "left",
                  padding: 3,
                  flexDirection: "column",
                  width: "100%",
                  height: "280px",
                  borderRadius: "20px",
                  backgroundColor: alpha("#8771D1", 0.1), // 10% opacity
                  color: "white",
                  mb: 2, // margin bottom
                }}
              >
                {/* Icon - Replace with actual icon */}
                <Box
                  sx={{
                    backgroundColor: "#F2CC8F", // Icon background color
                    borderRadius: "50%",
                    width: "70px", // Icon size, adjust as needed
                    height: "70px", // Icon size, adjust as needed
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2, // Space between icon and text
                    ml: 2.5,
                  }}
                >
                  {/* Replace with actual icon */}
                  <Box
                    sx={{
                      pr: 2.5,
                      pt: 5,
                    }}
                  >
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      width={80}
                      height={80}
                    />
                  </Box>
                </Box>
                {/* Title */}
                <Typography
                  sx={{
                    fontWeight: "medium",
                    fontFamily: "Poppins, sans-serif",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    textTransform: "none",
                    fontSize: "20px",
                    color: "#000000",
                    textAlign: "left",
                    mb: 2,
                  }}
                >
                  <Box sx={{ maxWidth: "230px" }}>{feature.title}</Box>
                  <ArrowForward
                    fontSize="large"
                    sx={{ color: "#8A4FFF", display: "none" }}
                  />
                </Typography>
              </Box>
              <List
                sx={{
                  padding: 1,
                }}
              >
                {feature.points.map((point) => (
                  <ListItem
                    key={point}
                    sx={{
                      p: 0.2,
                      marginBottom: "16px",
                    }}
                    alignItems="flex-start"
                  >
                    <ListItemIcon
                      sx={{
                        color: "#180D39",
                        borderRadius: "50%", // Creates a circle
                        width: 22, // Circle size
                        height: 22, // Circle size
                        backgroundColor: "#F2CC8F", // Circle color
                        minWidth: "20px",
                        display: "flex",
                        justifyContent: "center",
                        marginRight: 1,
                        padding: "1px",
                      }}
                    >
                      {/* Set the color you want here */}
                      <ChevronRightIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText
                      primary={point}
                      sx={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "18px",
                        fontWeight: "regular",
                        color: "#000000",
                        //width: "300px",
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

function featureTitleSection(featuresTitles: {
  title1: string;
  title2: string;
  description: string[];
}) {
  return (
    <Box sx={{ textAlign: "center", mb: { xs: 6, lg: 10 } }}>
      <Typography
        sx={{
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "14px",
          p: 1, // padding inside the Typography
          pr: 2, // padding right
          pl: 2, // padding right
          border: "2px solid #8771D1", // border color and width
          backgroundColor: alpha("#8771D1", 0.1), // 10% opacity
          borderRadius: "50px", // border radius
          display: "inline-block", // makes the border wrap around the text
          mb: 2, // margin bottom
          color: "#8771D1", // text color
        }}
      >
        {featuresTitles.title1}
      </Typography>
      <Typography
        sx={{
          mb: 2,
          fontFamily: "Poppins, sans-serif",
          textTransform: "none",
          fontSize: "40px",
          fontWeight: "medium",
        }}
      >
        {featuresTitles.title2}
      </Typography>
      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          textTransform: "none",
          fontSize: "20px",
          fontWeight: "medium",
          color: featuresTitles.title1 === "PRICING" ? "#ffffff67" : "#3B404A",
        }}
      >
        {featuresTitles.description.map((text, index) => (
          <React.Fragment key={index}>
            {text}
            {index < featuresTitles.description.length - 1 && <br />}
          </React.Fragment>
        ))}
      </Typography>
    </Box>
  );
}
