import { groq } from "next-sanity";
import { imageQuery } from "./shared/image";

// @sanity-typegen-ignore
export const profileCardQuery = groq`
  _type == "profile-card" => {
    _type,
    _key,
    name,
    role,
    profileImage{
      ${imageQuery}
    },
    workspaceImage{
      ${imageQuery}
    },
    bio,
    infoItems[]{
      _key,
      label,
      value,
      icon
    },
    philosophy
  }
`;
