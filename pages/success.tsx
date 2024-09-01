/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useAuth } from "@/app/contexts/AuthContext";
import router from "next/router";
import { Box, Container } from "@mui/material";
import axios from "axios";
import supabase from "lib/supabaseClient";
import useCompany from "@/app/contexts/useCompany";
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";
import { LayoutPageProps } from "@/app/utils/interfaces";

interface HomePageProps {
  layout: LayoutPageProps;
}

const SuccessPage = ({layout}:HomePageProps) => {
  const { userProfile, profile, loadingProfile }: any = useAuth();
  const { companies,loadingCompanies } = useCompany()
  const [companyError, setCompanyError] = useState<string | null>(null);
  const [userError,setUserError] = useState<string|null>(null);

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
    let tokens = 0;
    const plan = query.get("plan");
    console.log("plan", plan);
    
    if (plan === "0") {
      _plan = "Max Plan";
      tokens = 50;
    }
    if (plan === "1") {
      _plan = "Premium Plan";
      tokens = 10;
    }
    if (plan === "2") {
      _plan = "Plus Plan";
      tokens = 5;
    }
    if (plan === "3") {
      _plan = "Basic Plan";
      tokens = 2;
    }

    const updateUser = async () => {
      // Check if the Stripe subscription is valid
      const isSubscriptionValid = await checkStripeSubscription();

      if (isSubscriptionValid && _plan !== "") {
        // Update the Supabase user

        if (userProfile) {

          // const { error } = await supabase
          //   .from("Users")
          //   .update({
          //     subscription: {
          //       status: "active",
          //       plan: _plan,
          //       start_date: new Date(),
          //       // Implement your logic to calculate the end date here, the current date + 30 days for example
          //       end_date: new Date(new Date().setDate(new Date().getDate() + 30)),

          //     },
          //   })
          //   .eq("user_id", userProfile.id);

          // if (error) {
          //   console.error("Failed to update user:", error);
          // } else {
          //   console.log("User updated successfully");
          // }

          // Update the company tokens for the company team members if the user is a company admin
          if (profile && profile.is_admin) {
            const company = companies.find(
              (company: any) => company.team.includes(profile.user_id)
            );

            if (company) {
              const teamMembers = company.team;

              // const updatedTeamMembers = teamMembers.map((teamMember: any) => {
              //   if (teamMember.user_id === userProfile.id) {
              //     teamMember.tokens = tokens;
              //   }

              //   return teamMember;
              // });

              const { error } = await supabase
                .from("Companies")
                .update({
                  tokens: tokens,
                })
                .eq("id", company.id);

              //update all users that are in the company team
              const { error:error2 } = await supabase
                .from("Users")
                .update({
                  subscription: {
                    status: "active",
                    plan: _plan,
                    start_date: new Date(),
                    // Implement your logic to calculate the end date here, the current date + 30 days for example
                    end_date: new Date(new Date().setDate(new Date().getDate() + 30)),
    
                  },
                })
                .in("user_id", teamMembers);

              if (error2) {
                console.error("Failed to update user:", error2);
                setUserError('Failed to update user')
              }else{
                console.log("User updated successfully");
                setUserError('Success!')
              }

              if (error) {
                console.error("Failed to update company:", error);
                setCompanyError('Failed to update company')
              } else {
                console.log("Company updated successfully");
              }
            }
          }
          
        }
      }
    };

    updateUser();
  }, [userProfile]);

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
        <h1>{userError}</h1>
        
      </Box>
    </Container>
  );
};

export async function getStaticProps() {

  const data = await client.fetch(pageLayoutQuery);

  //console.log("look",data);


  if (!data) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      layout: data[0] || null,
    },
    revalidate: 10, // Optionally, enable ISR with a revalidation time (in seconds)
  };
};

export default SuccessPage;
