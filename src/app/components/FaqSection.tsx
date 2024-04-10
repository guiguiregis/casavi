// FaqSection.tsx
import React, { useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Container, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import FeatureTitleSection from './FeatureTitleSection';
import { HomeProps } from '../utils/interfaces';
import { useLocale } from '@/app/context/localeContext';

const FaqSection: React.FC<HomeProps> = ({featureTitle,faqs}) => {
    const { locale } = useLocale();
    const [expanded, setExpanded] = useState(false);
    const handleChange = (panel: any) => (event: any, isExpanded: any) => {
      setExpanded(isExpanded ? panel : false);
    };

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
      <FeatureTitleSection featureTitle={featureTitle}/>
      <Container maxWidth="lg">
        {faqs?.map((faq, index) => (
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
                {locale === "es" ? faq.question.es : faq.question.en}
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
                {locale === "es" ? faq.answer.es : faq.answer.en}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
}

export default FaqSection;