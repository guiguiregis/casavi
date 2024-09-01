import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { loadStripe } from '@stripe/stripe-js';
import supabase from '../lib/supabaseClient';
import { useAuth } from '@/app/contexts/AuthContext';
import { client } from 'lib/sanity.client';
import { pageLayoutQuery } from 'helpers/queries/pageLayoutQuery';
import { LayoutPageProps } from '@/app/utils/interfaces';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);

interface HomePageProps {
  layout: LayoutPageProps;
}

const Subscribe = ({layout}:HomePageProps) => {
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

  const handleSubscribe = async () => {
    setLoading(true);

    const res = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: userProfile.email }),
    });

    const { sessionId } = await res.json();
    const stripe = await stripePromise;
    await stripe?.redirectToCheckout({ sessionId });
  };

  return (
    <div>
      <h1>Select a Subscription Plan</h1>
      <button onClick={handleSubscribe} disabled={loading}>
        {loading ? 'Loading...' : 'Subscribe'}
      </button>
    </div>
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

export default Subscribe;
