import React from 'react';
import '../src/app/globals.css';
import { useRouter } from 'next/router';
import Box from '@mui/joy/Box';
import { client } from 'lib/sanity.client';
import { pageLayoutQuery } from 'helpers/queries/pageLayoutQuery';
import { LayoutPageProps } from '@/app/utils/interfaces';

interface HomePageProps {
    layout: LayoutPageProps;
  }

const DefaultPage = ({layout}:HomePageProps) => {
    const router = useRouter();
    const { locale } = router;
    return (
        <Box sx={{marginTop:'90px',marginX:'10px'}}>
            <h1>{locale === 'en' ? 'Welcome to the message page!' : 'beimvindo'}</h1>
            <p>This is a placeholder for your content.</p>
        </Box>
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

export default DefaultPage;