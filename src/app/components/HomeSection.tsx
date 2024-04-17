import {
  Box,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Theme,
  Typography,
  alpha,
  useTheme,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import SwipeableViews from "react-swipeable-views";
import CheckIcon from "@mui/icons-material/Check";
import Image from "next/image";
import { HomeProps, LocaleImageField } from "../utils/interfaces";
import { join } from "path";

const HomeSection: React.FC<HomeProps> = ({ setOpen, navItems, locale,joinPageProps }) => {

  // const matches = useMediaQuery("(max-width:600px)");
  const backImage1 = "images/buildings.svg";
  // const images = [
  //   {en: "/images/carousel44.png", es: "/images/carousel44es.png"},
  //   {en: "/images/carousel55.png", es: "/images/carousel55es.png"},
  //   {en: "/images/carousel6.png", es: "/images/carousel6es.png"},
  // ];

  const images = joinPageProps?.right_carousel.map(item => ({
    en: item.image.en.asset.url,
    es: item.image.es.asset.url
}));;

  console.log('ing:',joinPageProps?.right_carousel[0].image.en.asset.url); //https://cdn.sanity.io/images/m8fw1vng/production/eaad6e23126618cc57573946f39cc01104a4f296-2503x2013.png


  

  // const imgCaptions = [
  //   {
  //     title: { en: "List For Less", es: "Mas Por Menos" },
  //     subtitle: {
  //       en: "Access another channel for less that can help drive more traffic to your properties.",
  //       es: "Te ayudamos a dirigir más tráfico a tus propiedades a un menor costo.",
  //     },
  //   },
  //   {
  //     title: { en: "Manage Your Business", es: "Gestiona Tu Negocio" },
  //     subtitle: {
  //       en: "Manage your property listings, and employees all under one roof.",
  //       es: "Gestiona tu listado de propiedades y empleados, todo bajo un mismo techo.",
  //     },
  //   },
  //   {
  //     title: { en: "Client Messaging Made Easy", es: "Mensajes Fáciles con tus clientes" },
  //     subtitle: {
  //       en: "Clients can message you directly and book meetings with you all within Casavi.",
  //       es: "Los clientes pueden enviarte mensajes directamente y reservar reuniones contigo, todo dentro de Casavi.",
  //     },
  //   },
  // ];

  const imgCaptions = joinPageProps?.right_carousel.map(item => ({
    title: { en: item.title.en, es: item.title.es },
    subtitle: { en: item.subtitle.en, es: item.subtitle.es }}))
  
  const listItems = [
    {
      en: "List properties for as low as $12 USD per month",
      es: "Lista de propiedades por tan solo USD $12 al mes",
    },
    {
      en: "Manage your staff, listings, and clients under one dashboard",
      es: "Gestiona tu personal, listados y clientes desde un único panel",
    },
    {
      en: "Frictionless communication & coordination with clients",
      es: "Comunicación y coordinación sin fricciones con los clientes",
    },
  ];

  // const listItems = joinPageProps?.list_items.map(item => ({
  //   en: item.en,
  //   es: item.es
  // }));

  // const companyLogos = [
  //   "images/Kenzen_management_and_rental.png",
  //   "images/h&j_real_estate.jpg",
  //   "images/arkitec_group.jpg",
  // ];

  const companyLogos = joinPageProps?.SupportingCompany.companyImages.map(item => item.asset.url);

  console.log('companyLogos:',companyLogos);
  
  // const titles = [
  //   {
  //     en: "Manage Your Realty Firm Under One Roof",
  //     es: "Gestiona Tu Empresa Inmobiliaria Bajo Un Mismo Techo",
  //   },
  //   {
  //     en: "A streamlined and affordable way to publish your property listings, manage your realty team, and connect with potential clients - all in one place.",
  //     es: "Una forma simplificada y asequible de publicar tu listado de propiedades, gestionar tu equipo inmobiliario y conectarte con posibles clientes, todo en un solo lugar.",
  //   },
  //   {
  //     en: "Companies supporting Casavi:",
  //     es: "Empresas que apoyan a Casavi:",
  //   },
  // ]

  const titles = [
    joinPageProps?.title,
    joinPageProps?.description,
    joinPageProps?.SupportingCompany.supportingCompanyTitle
  ];

  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = images?.length||1;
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

  const handleStepChange = (step: React.SetStateAction<number>) => {
    setActiveStep(step);
  };

  // Call this function when a dot is clicked
  const handleDotClick = (index: React.SetStateAction<number>) => {
    setActiveStep(index);
  };

  const localImages = locale === "es" ? images.map((img) => img.es) : images.map((img) => img.en);
  const localCaptions = locale === "es" ? imgCaptions.map((caption) => ({ title: caption.title.es, subtitle: caption.subtitle.es })) : imgCaptions.map((caption) => ({ title: caption.title.en, subtitle: caption.subtitle.en }));
  const localListItems = locale === "es" ? listItems.map((item) => item.es) : listItems.map((item) => item.en);
  const localnavItems = locale === "es" ? navItems?.map((item) => item.es) : navItems?.map((item) => item.en);
  const localTitles = locale === "es" ? titles.map((title) => title.es) : titles.map((title) => title.en);
  const joinButton = locale === "es" ? joinPageProps?.joinButton.es : joinPageProps?.joinButton.en;

  return (
    <Box
      id="home"
      sx={{
        display: "flex",
        flexDirection: { xs: "column-reverse", md: "row" }, // Box 2 on top for xs to sm, side by side for md and up
        alignItems: "center",
        justifyContent: "center",
        gap: { md: "80px", lg: "102px" },
        mt: 12,
        px: { xs: 1,sm:0, md: 0, lg: 0 }, // Padding left and right
      }}
    >
      {leftSide(localListItems, companyLogos, setOpen,localnavItems,localTitles,joinButton)}
      {rightSide(backImage1, theme, activeStep, handleStepChange,localImages , localCaptions, maxSteps, handleDotClick)}
    </Box>
  );
};

function leftSide(listItems: string[], companyLogos: string[], setOpen: any,navItem: any,localeTitle: any,join: any) {
  
  return <Box
    sx={{
      color: "black", // Text color
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "100%",
      px: { xs: 0, md: 0, lg: 5 }, // Padding left and right
      mt: { xs: "30px", md: 0, lg: 0 }, // Margin top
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
        gap: 1,
      }}
    >
      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontSize: { xs: "30px", md: "35px", lg: "40px" },
          width: { xs: "100%", lg: "462px" },
          fontWeight: "bold",
          color: "#180D39",
          textAlign: "left",
          lineHeight: "150%",
          mb: 2, // Margin bottom
        }}
      >
        {localeTitle[0]} 
      </Typography>
      <Typography
        sx={{
          //mb: 3,
          fontFamily: "Poppins, sans-serif",
          fontSize: { xs: "14px", md: "14px", lg: "18px" },
          fontWeight: "regular",
          color: "#3B404A",
        }}
      >
         {localeTitle[1]} 
      </Typography>
      <List
        sx={{
          mt: 2,
          pt: 0,
          pb: 0,
        }}
      >
        {listItems.map((text, index) => (
          <ListItem
            key={index}
            alignItems="flex-start"
            sx={{
              pt: 0,
              pb: 0,
            }}
          >
            <ListItemIcon
              sx={{
                //mt:{ xs: .6, md: 0, lg: 0 }, // Adjust as needed to align correctly with the text
                //mt: .35,
                color: "#8771D1",
                borderRadius: "50%",
                width: 20,
                height: 15,
                minWidth: 20,
                minHeight: 15,
                backgroundColor: alpha("#8771D1", 0.2),
                marginRight: "10px", // Adjust spacing as needed
                pt: 0.5,
              }}
            >
              <CheckIcon
                fontSize="small"
                sx={{
                  height: "12px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }} />
            </ListItemIcon>
            <ListItemText
              primary={text}
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontSize: { xs: "15px", md: "15px", lg: "18px" },
                fontWeight: "medium",
                color: "#3B404A",
                pt: 0.38,
              }} />
          </ListItem>
        ))}
      </List>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          gap: 1,
        }}
      >
        <Typography
          sx={{
            mt: 3,
            fontFamily: "Poppins, sans-serif",
            fontSize: { xs: "14px", md: "14px", lg: "14px" },
            fontWeight: "medium",
            color: "#3B404A",
          }}
        >
           {localeTitle[2]} 
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            ml: 1,
            gap: 3,
          }}
        >
          {companyLogos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Company logo ${index}`}
              style={{
                width: "auto",
                height: "30px",
              }} />
          ))}
        </Box>
      </Box>
      <Button
        onClick={() => setOpen(true)}
        sx={{
          mt: { xs: 5, sm: 5, lg: 4 },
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
        {join}
      </Button>
    </Box>
  </Box>;
}

function rightSide(backImage1: string, theme: Theme, activeStep: number, handleStepChange: (step: React.SetStateAction<number>) => void,images: any[], imgCaptions: { title: string; subtitle: string; }[], maxSteps: number, handleDotClick: (index: React.SetStateAction<number>) => void) {
  return <Box
    id="bluebox"
    sx={{
      position: "relative",
      zIndex: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "auto", // Set the height to the viewport height
      width: { xs: "100%", md: 510, lg: 650 }, // Smaller width on xs, fixed width on md
      pt: { lg: 0 }, // Padding top
      mt: { xs: "10px", md: 0, lg: 0 }, // Margin top
    }}
  >
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        px: { xs: 3, sm: 3, md: 3, lg: 3 }, // Padding left and right
        width: { xs: "100%", md: 510, lg: 696 }, // Smaller width on xs, fixed width on md 696
        height: "100%", //{ xs: "576px", md: 488, lg: "100%" }, // Smaller height on xs, fixed height on md
        //minHeight: "766px",
        backgroundColor: "#8771D1",
        color: "white",
        borderRadius: 4,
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
          mt: { xs: 3, sm: 3, md: 3, lg: 4 },
          width: "100%",
          px: { xs: 3, sm: 3, md: 3, lg: 3 },
        }}
      >
        <SwipeableViews
          axis={theme.direction === "rtl" ? "x-reverse" : "x"}
          index={activeStep}
          onChangeIndex={handleStepChange}
          enableMouseEvents
          style={{ overflow: "hidden" }} // Ensure the SwipeableViews container itself does not create scrollbars
        >
          {images.map((imgSrc, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 4,
                mx: 1,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                }}
              >
                <Box 
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: 'center',
                  //height: "104px",
                }}
                >
                <Typography
                  sx={{
                    
          
                    fontFamily: "Poppins",
                    fontSize: "35px",
                    fontWeight: "bold",
                    color: "white",
                    textAlign: "center",
                  }}
                >
                  {imgCaptions[index].title}
                </Typography>
                </Box>
                <Typography
                  sx={{
                    mb: { xs: 0, sm: 2, md: 3, lg: 4 },
                    fontFamily: "Poppins",
                    fontSize: "17px",
                    fontWeight: "thin",
                    color: "white",
                    textAlign: "center",
                    //height: "50px",
                  }}
                >
                  {imgCaptions[index].subtitle}
                </Typography>
              </Box>
              <Image
                src={imgSrc}
                alt={`Carousel image ${index}`}
                width={602}
                height={488}
                layout="responsive"
                objectFit="fit" />
            </Box>
          ))}
        </SwipeableViews>
      </Box>

      <Box
        sx={{
          //position: "absolute",
          //backgroundPosition: "bottom",
          //bottom: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mt: { xs: 3, sm: 3, md: 3, lg: 4 }, // Margin top
          mb: { xs: 3, sm: 3, md: 3, lg: 4 }, // Margin bottom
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
                backgroundColor: activeStep !== index ? "#f5f5f57a" : "white",
                width: activeStep === index ? theme.spacing(4) : "white",
                borderRadius: activeStep === index ? "10px" : "50%",
              },
            }} />
        ))}
      </Box>
    </Box>
  </Box>;
}

export default HomeSection;

