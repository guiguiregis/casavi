/* eslint-disable @next/next/no-img-element */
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
import { CarouselItem, HomeProps, JoinPageProps, LocaleImageField } from "../utils/interfaces";
import { join } from "path";

const HomeSection: React.FC<HomeProps> = ({ setOpen, locale,joinPageProps }) => {

  // const matches = useMediaQuery("(max-width:600px)");
  const backImage1 = "images/buildings.svg";

//   const images = joinPageProps?.right_carousel?.map(item => ({
//     en: item.image.en.asset.url,
//     es: item.image.es.asset.url
// }));;


  // const imgCaptions = joinPageProps?.right_carousel?.map(item => ({
  //   title: { en: item.title.en, es: item.title.es },
  //   subtitle: { en: item.subtitle.en, es: item.subtitle.es }}))
  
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

  //const companyLogos = joinPageProps?.SupportingCompany.companyImages?.map(item => item.asset.url);
  
  // const titles = [
  //   joinPageProps?.title,
  //   joinPageProps?.description,
  //   joinPageProps?.SupportingCompany.supportingCompanyTitle
  // ];

  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = joinPageProps?.right_carousel.length||1;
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

  //const localImages = locale === "es" ? images?.map((img) => img.es) : images?.map((img) => img.en);
  //const localCaptions = locale === "es" ? imgCaptions?.map((caption) => ({ title: caption.title.es, subtitle: caption.subtitle.es })) : imgCaptions?.map((caption) => ({ title: caption.title.en, subtitle: caption.subtitle.en }));
  //const localnavItems = locale === "es" ? joinPageProps?.menu_items?.map((item) => item.name.es) : joinPageProps?.menu_items?.map((item) => item.name.en);
  
  const localListItems = locale === "es" ? listItems?.map((item) => item.es) : listItems?.map((item) => item.en);
  //const localTitles = locale === "es" ? titles?.map((title) => title!.es) : titles?.map((title) => title!.en);
  //const joinButton = locale === "es" ? joinPageProps?.joinButton.es : joinPageProps?.joinButton.en;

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
      {leftSide(localListItems, setOpen,joinPageProps!,locale)}
      {rightSide(backImage1, theme, activeStep, handleStepChange,joinPageProps?.right_carousel||[], maxSteps, handleDotClick,locale)}
    </Box>
  );
};

function leftSide(listItems: string[], setOpen: any,join: JoinPageProps,locale:any) {
  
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
        {locale === "es" ? join?.title.es : join?.title.en}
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
        {locale === "es" ? join?.description.es||'' : join?.description.en||''}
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
          {locale === "es" ? join?.SupportingCompany.supportingCompanyTitle.es : join?.SupportingCompany.supportingCompanyTitle.en}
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
          {join?.SupportingCompany.companyImages.map((logo:any, index:any) => (
            <img
              key={index}
              src={logo.asset.url}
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
        {locale === "es" ? join?.joinButton.es : join?.joinButton.en}
      </Button>
    </Box>
  </Box>;
}

function rightSide(backImage1: string, theme: Theme, activeStep: number, handleStepChange: (step: React.SetStateAction<number>) => void,right_carousel: CarouselItem[], maxSteps: number, handleDotClick: (index: React.SetStateAction<number>) => void,locale: any) {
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
          {right_carousel.map((item:any, index:any) => (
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
                  {locale === "es" ? item.title.es : item.title.en}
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
                   {locale === "es" ? item.subtitle.es : item.subtitle.en}
                </Typography>
              </Box>
              <Image
                src={locale === "es" ? item.image.es.asset.url : item.image.en.asset.url}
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

