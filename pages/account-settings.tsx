import React from 'react';
import '../src/app/globals.css';
import Box from '@mui/joy/Box';
import { Container } from '@mui/material';

const DefaultPage: React.FC = () => {
    return (
        <Container maxWidth='xl'>
            <Box sx={{marginTop:'90px'}}>
            <h1>Welcome to the setting page!</h1>
            <p>This is a placeholder for your content.</p>
        </Box>
        </Container>
        
    );
};

export default DefaultPage;