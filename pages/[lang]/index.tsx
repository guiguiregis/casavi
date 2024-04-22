// pages/[lang]/index.tsx
import { useRouter } from 'next/router';
import { GetStaticProps, GetStaticPaths } from 'next';
import Container from '@mui/material/Container';
import { Box } from '@mui/material';

const Landing = () => {
  const router = useRouter();
    const { lang } = router.query;
    const { locale } = router;

  return (
   <Box sx={{marginTop:'90px',marginX:'10px'}}>
      <h1>Welcome to Our Property Renting Home App</h1>
      <p>Find your perfect place with our comprehensive property listings.</p>
   </Box>
  );
};

export default Landing;

// This function runs at build time to generate the paths for all supported locales
// export const getStaticPaths: GetStaticPaths = async () => {
//   return {
//     paths: [
//       { params: { lang: 'en' } },
//       { params: { lang: 'es' } },
//       // Add more paths for additional languages
//     ],
//     fallback: false, // Show a 404 for other routes not pre-rendered
//   };
// };

// // Fetches the content based on the language code and passes it to the page as props
// export const getStaticProps: GetStaticProps = async (context) => {
//   const lang = context.params?.lang;

//   // Here, you would fetch and return the content for the page based on the language
//   // For now, let's use static content for demonstration purposes
//   const content = {
//     en: {
//       title: 'Welcome to Our Property Renting App',
//       description: 'Find your perfect place with our comprehensive property listings.',
//     },
//     es: {
//       title: 'Bienvenido a Nuestra Aplicación de Alquiler de Propiedades',
//       description: 'Encuentra tu lugar perfecto con nuestro amplio catálogo de propiedades.',
//     },
//   };

//   return {
//     props: {
//       content: content[lang],
//     },
//   };
// };