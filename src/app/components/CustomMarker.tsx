import React from 'react';
import { Box } from '@mui/material';
import ReactDOMServer from 'react-dom/server';

const CustomMarker = ({ title }:any) => (
  <Box
    sx={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '8px',
    //   boxShadow: '0px 0px 10px rgba(0,0,0,0.5)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '100px',
    }}
  >
    <Box
      sx={{
        width: '20px',
        height: '20px',
        backgroundColor: 'red',
        borderRadius: '50%',
        marginBottom: '8px',
      }}
    />
    <Box
      sx={{
        fontSize: '12px',
        color: 'black',
        borderRadius: '8px',
        padding: '4px',
        backgroundColor: 'white',
      }}
    >
      title
    </Box>
  </Box>
);

// Convert the JSX to a string that Google Maps can use
const markerHTML = (title: any) => ReactDOMServer.renderToString(<CustomMarker title={title} />);

export default markerHTML;
