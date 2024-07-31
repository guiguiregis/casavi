import { useEffect } from "react";
import { useAuth } from "@/app/contexts/AuthContext";
import router from "next/router";
import { Box, Container } from "@mui/material";
import axios from "axios";
import supabase from "lib/supabaseClient";

const SuccessPage = () => {
  const { userProfile, profile, loadingProfile }: any = useAuth();

  useEffect(() => {
    const checkUser = async () => {
      if (userProfile === null && loadingProfile === false) {
        router.push("/"); // Redirect to login if not authenticated
      } else {
        console.log("userProfile exist", userProfile);
      }
    };

    checkUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  useEffect(() => {
    const query = new URLSearchParams(router.asPath.split("?")[1]);
    let _plan = "";
    const plan = query.get("plan");
    console.log("plan", plan);
    
    if (plan === "0") {
      _plan = "Max Plan";
    }
    if (plan === "1") {
      _plan = "Premium Plan";
    }
    if (plan === "2") {
      _plan = "Plus Plan";
    }
    if (plan === "3") {
      _plan = "Basic Plan";
    }

    const updateUser = async () => {
      // Check if the Stripe subscription is valid
      const isSubscriptionValid = await checkStripeSubscription();

      if (isSubscriptionValid && _plan !== "") {
        // Update the Supabase user

        if (userProfile) {
          const { error } = await supabase
            .from("Users")
            .update({
              subscription: {
                status: "active",
                plan: _plan,
              },
            })
            .eq("user_id", userProfile.id);

          if (error) {
            console.error("Failed to update user:", error);
          } else {
            console.log("User updated successfully");
          }
        }
      }
    };

    updateUser();
  }, []);

  const checkStripeSubscription = async () => {
    // Implement your logic to check the Stripe subscription validity here
    // Return true if the subscription is valid, false otherwise
    // You can use the Stripe API or any other method to check the subscription status
    if (userProfile) {
      const isSubscribedResponse = await axios.post(
        "/api/checkStripeSubscription",
        {
          email: userProfile.email,
        }
      );

      return isSubscribedResponse.data.status === "active";
    }
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ marginTop: "90px" }}>
        <h1>Success!</h1>
        <p>This is a placeholder for your content.</p>
      </Box>
    </Container>
  );
};

export default SuccessPage;
