// components/PricingSection.tsx
import React from 'react';
import { Box, Grid, Typography, Card, CardContent, List, ListItem, ListItemIcon, ListItemText, Button } from '@mui/material';
import CheckIcon from "@mui/icons-material/Check";
import FeatureTitleSection from './FeatureTitleSection';
import { HomeProps } from '../utils/interfaces';
import { alpha } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';

const PricingSection: React.FC<HomeProps> = ({joinPageProps,setOpen,locale}) => {
    
    return (
        <Box
          id="pricing"
          sx={{
            pt: 8,
            pb: 4,
            px: 3,
            mt: 10,
            width: "auto",
            height: "100%",
            color: "white",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#180D39",
            borderRadius: 4,
          }}
        >
          <FeatureTitleSection featureTitle={joinPageProps?.featureTitles[1]} locale={locale} />
          <Grid container spacing={4}>
            {joinPageProps?.pricings?.pricingItems?.map((plan) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={plan.title.en}>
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
                        {locale === "es" ? 'Más Popular' : 'Most Popular'}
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
                          {locale === "es" ? plan.title.es.split(" ")[0] : plan.title.en.split(" ")[0]}
                        </span>{" "}
                        {(locale === 'es' ? plan.title.es : plan.title.en).split(" ").length > 1 &&
                          (locale === 'es' ? plan.title.es : plan.title.en).split(" ").slice(1).join(" ")}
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
                          {locale === "es"  ? plan.priceFrequency.es : plan.priceFrequency.en}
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
                        {locale === "es" ? plan.priceDetails.es : plan.priceDetails.en}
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
                        {locale === "es" ? plan.description.es : plan.description.en}
                      </Typography>
                      <List>
                        {plan.features.map((feature) => (
                          <ListItem key={feature.en} alignItems="flex-start">
                            <ListItemIcon
                              sx={{
                                color: "#ffffff",
                                borderRadius: "50%", // Creates a circle
                                width: 13, // Circle size
                                height: 13, // Circle size
                                backgroundColor: alpha("#ffffff", 0.2), // Circle color
                                minWidth: "8px",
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
                              primary={locale === 'es' ? feature.es : feature.en}
                              sx={{
                                fontFamily: "Poppins, sans-serif",
                                fontSize: "14px",
                                fontWeight: "medium",
                                color: "#ffffffbd",
                                maxWidth: "300px",
                                pt: 0.3,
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
              //height: { xs: "auto", md: "70px" },
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexDirection: { xs: "column", md: "row" },
              mt: 5,
              py: 3,
              mx: 0,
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
                mx: 3,
              }}
            >
              {locale === 'es' ? joinPageProps?.pricings?.contact.es : joinPageProps?.pricings?.contact.en}
            </Typography>
            <Typography
              onClick={() => setOpen(true)}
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
                mx: 3,
              }}
            >
              {locale === 'es' ? joinPageProps?.pricings?.ctaContact.es : joinPageProps?.pricings?.ctaContact.en}
              <ArrowForward fontSize="medium" sx={{ color: "#8771D1" }} />
            </Typography>
          </Box>
        </Box>
      );
}

export default PricingSection;