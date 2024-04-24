import React from 'react';
import '../src/app/globals.css';
import Box from '@mui/joy/Box';

const DefaultPage: React.FC = () => {
    return (
        <Box sx={{marginTop:'90px',marginX:'10px'}}>
            <h1>Welcome to the team page!</h1>
            <p>This is a placeholder for your content.</p>
        </Box>
    );
};

export default DefaultPage;