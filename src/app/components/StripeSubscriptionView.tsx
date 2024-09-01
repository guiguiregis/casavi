import { Box, Button, Grid, Typography } from '@mui/material';
import React from 'react';
import { pricing } from '../utils/data';
import { loadStripe } from "@stripe/stripe-js";
import { SubscriptionPlan } from '../utils/interfaces';

interface Props {
    // Define your component's props here
    email: string;
    setEmail: (email: string) => void;
    data: SubscriptionPlan
    locale: any
}

const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string
  );

const SubscriptionPlanBox = ({ title, price, features, priceFrequency, priceDetails, description,type,index,email,cta }: any) => {
    return (
      <Box
        sx={{
          border: type.includes('popular') ?"1px solid #F2CC8F" : "1px solid #e4e4e4",
          borderRadius: "12px",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          justifyContent: "left",
          width: "320px",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Poppins",
            textAlign: "left",
          }}
          variant="h6"
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Poppins",
            textAlign: "left",
          }}
          variant="h5"
        >
          {price}{priceFrequency}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Poppins",
            textAlign: "left",
          }}
          variant="body1"
        >
          {priceDetails}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Poppins",
            textAlign: "left",
          }}
          variant="body1"
        >
          {description}
        </Typography>
       
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          {features.map((feature: any, index: any) => (
            <Typography key={index}>{feature}</Typography>
          ))}
        </Box>
        <Button
          sx={{
            borderRadius: "12px",
            height: "48px",
            width: "100%",
            backgroundColor: "#8771D1",
            color: "white",
          }}
          onClick={() => {
            handleSubscribe(index,email);
          }}
        >
          {cta}
        </Button>
      </Box>
    );
  
  }

  const handleSubscribe = async (plan:any,email:string) => {
    console.log("plan:", plan,email);
    
    const res = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: email, plan: plan}),
    });

    const { sessionId } = await res.json();
    const stripe = await stripePromise;
    await stripe?.redirectToCheckout({ sessionId });
  };

const StripeSubscriptionView: React.FC<Props> = ({email,setEmail,data,locale}) => {
    // Add your component logic here
    console.log("data:", data);
    
    return (
        <Box>
          <Box>
            <Typography
              sx={{
                fontFamily: "Poppins",
                textAlign: "center",
                mt: "2rem",
                mb: "1rem",
              }}
              variant="h5"
            >
              {data.title[locale as string]}
            </Typography>
            
            <Grid container spacing={3} sx={{
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
            }}>
              {data.plans.map((plan,index:number) => (
                <Grid item xs={12} sm={6} md={5} key={index}>
                  <SubscriptionPlanBox
                    description={plan.description[locale as string]}
                    priceFrequency={plan.price_frequency[locale as string]}
                    priceDetails={plan.price_details[locale as string]}
                    title={plan.plan[locale as string]}
                    price={plan.price[locale as string]}
                    features={plan.features.map(f => f[locale as string])}
                    type={plan.type}
                    index={index}
                    email={email}
                    cta={plan.cta[locale as string]}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
    );
};

export default StripeSubscriptionView;