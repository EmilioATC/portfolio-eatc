import { groq } from "next-sanity";

export const gridProjectQuery = groq`
  _type == "grid-project" => {
    _type,
    _key,
    project->{
      _id,
      title,
      "slug": slug.current,
      description,
      longDescription,
      year,
      category->{
        _id,
        title
      },
      images[]{
        ...,
        asset->{
          ...,
          metadata
        }
      },
      technologies,
      githubUrl,
      liveUrl
    }
  }
`;
