import { groq } from "next-sanity";

export const profilePageLayoutQuery = groq`*[_type == "profilePageLayout"]{
   ...
  }`;