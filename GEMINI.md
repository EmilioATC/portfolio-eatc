# Project Standards & Development Workflow

This document defines the foundational mandates, coding standards, and workflows for the **Portfolio Emilio Torres** project. All contributions MUST adhere to these rules.

## 1. Core Mandates
- **Author:** Emilio Torres
- **Language:** All code, variables, schema fields, and documentation MUST be in **English**.
- **Responsiveness:** ALL components MUST be fully responsive (mobile-first approach). Use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, etc.).
- **Theme Support:** ALL components MUST support both **Light** and **Dark** modes. Use `dark:` variants or CSS variables (`var(--...)`) that adapt based on the theme.
- **Design Consistency:** Maintain a unified "Revolutionary" aesthetic:
    - **Palette:** Dark Slate (`#1E303D`), Deep Blue (`#0A5F83`), and Teal/Cyan (`#89CBD0`).
    - **Visibility:** Use high-contrast text. In Hero/Main sections, prefer **White** text for maximum impact and readability over dark backgrounds.
    - **Glassmorphism:** Use `backdrop-blur-xl`, `bg-white/5` (dark) or `bg-slate-500/5` (light), and `border-white/10`.
- **Component Headers:** Every new component file MUST start with a header comment following this format:
  ```typescript
  /**
   * Description: [Brief description of what the component does]
   * Function: [Detailed purpose and use cases]
   * Author: Emilio Torres
   */
  ```

## 2. Development Workflow
Always follow the **Research -> Strategy -> Execution** lifecycle.
1. **Schema First:** Always define or modify the Sanity Schema in the `studio/` directory first.
2. **MCP Integration:** Use Sanity MCP tools to validate schemas, check datasets, or perform content migrations when applicable.
3. **Frontend Implementation:** Once the schema is stable, implement the UI in the `frontend/` directory.
4. **Validation:** Ensure the component works with live data from Sanity Studio and handles all edge cases (empty states, loading, errors).

## 3. Sanity Schema Standards (studio/)
- **Data > Presentation:** Model **what things are**, not **what they look like**. Avoid names like `RedButton` or `TwoColumnRow`. Use `ctaButton` or `featuresSection`.
- **Strict Syntax:** Use `defineType`, `defineField`, and `defineArrayMember` helpers from `sanity`.
- **Icons:** Assign an icon from `@sanity/icons` to every document and object.
- **Validation:** Add `validation: (Rule) => Rule.required()` for mandatory fields.
- **Descriptions:** Provide `description` for fields to guide the content editor.

## 4. Frontend Standards (frontend/)
- **Styling:** Use **Tailwind CSS**. Maintain consistency with existing **Shadcn/UI** components.
- **Types:** Use Sanity TypeGen to maintain strict type safety between the schema and the frontend.
- **Sanity Data:**
    - Always include `_key` in GROQ projections for array items.
    - Use `_key` as the React `key` prop (NEVER use array index).
    - Use `stegaClean` from `@sanity/client/stega` for any field used in logic or comparisons.
- **Images:** Use the `SanityImage` component or the `urlFor` helper for responsive and optimized images.

## 5. Architectural Patterns
- **Page Builder:** Use the `pageBuilder` array pattern for flexible layouts.
- **Portable Text:** Use the customized `PortableText` renderer for rich text content.
- **Shared Fields:** Export shared field definitions (e.g., SEO, Metadata) to maintain DRY principles in schemas.
