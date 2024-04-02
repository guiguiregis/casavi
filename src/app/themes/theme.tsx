import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    // Define your palette options here
    text: {
      primary: '#3B404A', // Change this to your desired primary text color
      secondary: '#6c757d',
      // You can also define secondary, disabled, hint, etc.
    },
    // You can also customize other aspects of the theme here
  },
});
export default theme;