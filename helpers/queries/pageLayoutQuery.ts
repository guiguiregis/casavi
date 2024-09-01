import { groq } from "next-sanity";

export const pageLayoutQuery = groq`*[_type == "pageLayout"]{
   ...
  }`;