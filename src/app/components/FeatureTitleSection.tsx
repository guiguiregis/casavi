// components/FeatureTitleSection.tsx
import { Box, Typography } from '@mui/material';
import React from 'react';
import { alpha } from '@mui/system';
import { HomeProps } from '../utils/interfaces';
import { useLocale } from "@/app/context/LocaleContext";

const FeatureTitleSection: React.FC<HomeProps> = ({ featureTitle }) => {
    const { locale } = useLocale();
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
            {locale === "es" ? featureTitle?.title1.es: featureTitle?.title1.en}
          </Typography>
          <Typography
            sx={{
              mb: 2,
              fontFamily: "Poppins, sans-serif",
              textTransform: "none",
              fontSize: "40px",
              fontWeight: "medium",
              color: featureTitle?.title1.en === "PRICING" ? "#ffffff" : "#1E2034",
            }}
          >
            {locale === "es" ? featureTitle?.title2.es : featureTitle?.title2.en}
          </Typography>
          <Typography
            sx={{
              fontFamily: "Poppins, sans-serif",
              textTransform: "none",
              fontSize: "20px",
              fontWeight: "medium",
              color: featureTitle?.title1.en === "PRICING" ? "#ffffff67" : "#3B404A",
            }}
          >
            {featureTitle?.description.map((text, index) => (
              <React.Fragment key={index}>
                {locale === "es" ? text.es : text.en}
                {index < featureTitle?.description.length - 1 && <br />}
              </React.Fragment>
            ))}
          </Typography>
        </Box>
      );
}

export default FeatureTitleSection;