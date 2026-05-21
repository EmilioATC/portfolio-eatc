import { groq } from "next-sanity";

// @sanity-typegen-ignore
export const tabsRowQuery = groq`
  _type == "tabs-row" => {
    _type,
    _key,
    padding,
    colorVariant,
    tabs[]{
      _key,
      label,
      type,
      skills[]{
        _key,
        name,
        level
      },
      items[]{
        _key,
        title,
        subtitle,
        period,
        description
      }
    }
  }
`;
