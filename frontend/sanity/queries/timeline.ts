import { groq } from "next-sanity";

// @sanity-typegen-ignore
export const timelineQuery = groq`
  _type == "timeline-row" => {
    _type,
    _key,
    title,
    icon,
    padding,
    colorVariant,
    timelines[]{
      _key,
      role,
      company,
      period,
      description,
      colorGradient
    },
  }
`;
