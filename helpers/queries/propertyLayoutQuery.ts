import { groq } from "next-sanity";

export const propertyLayoutQuery = groq`*[_type == "propertyLayout"]{
   ...
  }`;