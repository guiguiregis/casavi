import React from 'react';
import '../src/app/globals.css';
import Box from '@mui/joy/Box';
import { Container } from '@mui/material';
import { client } from 'lib/sanity.client';
import { pageLayoutQuery } from 'helpers/queries/pageLayoutQuery';
import { LayoutPageProps } from '@/app/utils/interfaces';

interface HomePageProps {
    layout: LayoutPageProps;
}

const DefaultPage = ({layout}:HomePageProps) => {
    return (
        <Container maxWidth='xl'>
            <Box sx={{marginTop:'90px'}}>
            <h1>Welcome to the setting page!</h1>
            <p>This is a placeholder for your content.</p>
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

export default DefaultPage;