import React, { useState } from "react";
import "../src/app/globals.css";
import Box from "@mui/joy/Box";
import { Container } from "@mui/material";
import { useRouter } from "next/router";
import { useAuth } from "@/app/contexts/AuthContext";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string
);

const DefaultPage: React.FC = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const {
    userProfile,
    profile,
    updateUser,
    setLoadingProfile,
    loadingProfile,
  }: any = useAuth();

  //   useEffect(() => {
  //     const checkUser = async () => {
  //       const user = supabase.auth.user();
  //       if (!user) {
  //         router.push('/login'); // Redirect to login if not authenticated
  //       } else {
  //         setUser(user);
  //       }
  //     };

  //     checkUser();
  //   }, [router]);

  const handleSubscribe = async (plan:any) => {
    setLoading(true);

    const res = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: userProfile.email, plan: plan}),
    });

    const { sessionId } = await res.json();
    const stripe = await stripePromise;
    await stripe?.redirectToCheckout({ sessionId });
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ marginTop: "90px" }}>
        <h1>Welcome to the profile page!</h1>
        <p>This is a placeholder for your content.</p>
        <button onClick={() => handleSubscribe(0)} disabled={loading}>
          {loading ? "Loading..." : "Subscribe 1"}
        </button>
        <button onClick={() => handleSubscribe(1)} disabled={loading}>
          {loading ? "Loading..." : "Subscribe 2"}
        </button>
        <button onClick={() => handleSubscribe(2)} disabled={loading}>
          {loading ? "Loading..." : "Subscribe 3"}
        </button>
        <button onClick={() => handleSubscribe(3)} disabled={loading}>
          {loading ? "Loading..." : "Subscribe 4"}
        </button>
      </Box>
    </Container>
  );
};

export default DefaultPage;
