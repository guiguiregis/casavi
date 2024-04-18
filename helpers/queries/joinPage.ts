import { groq } from "next-sanity";

export const joinPageQuery = groq`
  *[_type == "joinPage"] {
    ...,
  }
`;