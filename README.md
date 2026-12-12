# Rachakonda Sai Kumar's portfolio

This single-page portfolio uses React and Vite. It runs with Node.js 20.19+ on the Node 20 line, or Node.js 22.12 and later.

## Run locally

```powershell
npm ci
npm run dev
```

Open the URL Vite prints. Use `npm run build` to generate the static site in `dist/` and `npm run preview` to check that build locally.

## Project structure

- `src/App.jsx` assembles the page and passes portfolio data into its sections.
- `src/components/sections/` contains the individual portfolio sections. Keep interactions and state with the section that owns them.
- `src/components/orbit/` contains the hero animation, canvas renderer, and orbit effects.
- `src/hooks/` contains page navigation behavior.

## Update the content

Edit [src/data/portfolio.json](src/data/portfolio.json). The order of items in each array controls the order on the page. You can add as many roles, projects, skill groups, and education entries as you need.

| Field | What to edit |
| --- | --- |
| `profile` | Name, hero copy, current role, location, email, social links, and résumé filename. Edit both `name` and `nameLines` if the display name changes. |
| `sections` | Headings, navigation labels, and introductory copy. |
| `impact` | Headline metrics. Each entry has a `value` and `description`, plus an optional `suffix`. |
| `experience` | Copy an entry, assign a unique `id`, and edit the role, summary, and highlights. The first entry is expanded by default. `highlights` and `result` can be omitted. |
| `projects` | Copy an entry and assign a unique `id`. You can set `status`, `url`, and `linkLabel` as needed. |
| `skills` | Add a technology to an existing `items` list or add a group with `category`, `label`, and `items`. New category names automatically get filter buttons. |
| `education` | Copy an entry and assign a unique `id`, then update the institution, qualification, location, and period. |

For example, add an entry like this inside the `projects` array.

```json
{
  "id": "my-next-project",
  "title": "My Next Project",
  "technologies": ["React", "TypeScript"],
  "description": "Describe what it does and what you built.",
  "url": "https://example.com",
  "linkLabel": "Visit project"
}
```

Replace `public/resume.pdf` to update the résumé download. If the file has a different name, update `profile.resume.file` as well. Changes show up in the development server. Run `npm run build` again when you need an updated static build.
