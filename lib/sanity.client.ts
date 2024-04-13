// import sanityClient from '@sanity/client';

// export default sanityClient({
//   projectId: 'your-project-id', // you can find this in sanity.json
//   dataset: 'production', // or the name of your dataset
//   apiVersion: '2021-03-25', // use a UTC date string
//   useCdn: true, // `false` if you want to ensure fresh data
// });

import { createClient } from "next-sanity";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "invalid";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "invalid"; // "production"
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION; // "2023-01-01"

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_TOKEN,
});