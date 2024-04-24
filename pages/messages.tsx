import React from 'react';
import '../src/app/globals.css';
import { useRouter } from 'next/router';
import Box from '@mui/joy/Box';

const DefaultPage: React.FC = () => {
    const router = useRouter();
    const { locale } = router;
    return (
        <Box sx={{marginTop:'90px',marginX:'10px'}}>
            <h1>{locale === 'en' ? 'Welcome to the message page!' : 'beimvindo'}</h1>
            <p>This is a placeholder for your content.</p>
        </Box>
    );
};

export default DefaultPage;