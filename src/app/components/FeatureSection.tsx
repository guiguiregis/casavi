// FeatureSection.tsx
import Image from "next/image";
import {
  Box,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  alpha,
} from "@mui/material";
import React from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { ArrowForward } from "@mui/icons-material";
import { HomeProps } from "../utils/interfaces";
import FeatureTitleSection from "./FeatureTitleSection";


const FeatureSection: React.FC<HomeProps> = ({ joinPageProps, locale }) => {
  return (
    <Box
      id="features"
      sx={{
        pt: { xs: 10, sm: 10, lg: 10 },
      }}
    >
      <FeatureTitleSection featureTitle={joinPageProps?.featureTitles[0]} locale={locale} />
      <Grid container spacing={4}>
        {joinPageProps?.features?.map((feature) => (
          <Grid item xs={12} sm={6} md={4} lg={4} key={locale === 'es' ? feature.title.es : feature.title.en}>
            <Box sx={{ textAlign: "center" }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "left",
                  padding: 3,
                  flexDirection: "column",
                  //width: "100%",
                  height: { xs: "200px", sm: "200px", md: "280px", lg: "280px" },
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
                      alt={locale === 'es' ? feature.title.es : feature.title.en}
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
                    maxWidth: { xs: "auto", sm: "auto", md: "230px", lg: "230px" },
                  }}
                >
                  {locale === 'es' ? feature.title.es : feature.title.en}
                  <ArrowForward
                    fontSize="large"
                    sx={{ color: "#8A4FFF", display: "none" }}
                  />
                </Typography>
              </Box>
              <List>
                {feature.points.map((point) => (
                  <ListItem key={point.toString()} alignItems="flex-start">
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
                      primary={locale === 'es' ? point.es : point.en}
                      sx={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "18px",
                        fontWeight: "regular",
                        color: "#000000",
                        pt: 0.38,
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
};

export default FeatureSection;
