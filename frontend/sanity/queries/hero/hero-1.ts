import { groq } from "next-sanity";
import { linkQuery } from "../shared/link";

// @sanity-typegen-ignore
export const hero1Query = groq`
  _type == "hero-1" => {
    _type,
    _key,
    tagLine,
    title,
    highlightedWord,
    description,
    links[]{
      ${linkQuery}
    },
    socialLinks[]{
      _key,
      platform,
      url
    },
    codeCard{
      name,
      passion,
      superpower,
      mission,
      skills,
      status
    },
    stats[]{
      _key,
      value,
      label,
      icon
    }
  }
`;
