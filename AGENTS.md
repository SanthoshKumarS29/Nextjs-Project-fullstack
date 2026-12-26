# AGENTS.md

## Project overview

This repository is a Next.js landing page built with the App Router, React 19, and Tailwind CSS. The home page is assembled from section components under [src/app/homePageComponent/sections](src/app/homePageComponent/sections), and the main page entry is [src/app/page.tsx](src/app/page.tsx).

For broader project context, start with [README.md](README.md), [DESIGN.md](DESIGN.md), and [rule.md](rule.md).

## Key architecture

- App entry and layout: [src/app/layout.js](src/app/layout.js)
- Home page composition: [src/app/page.tsx](src/app/page.tsx)
- Reusable landing-page sections: [src/app/homePageComponent/sections](src/app/homePageComponent/sections)
- Shared UI primitives: [src/app/homePageComponent/components](src/app/homePageComponent/components)
- Contact validation: [src/app/lib/contactValidation.js](src/app/lib/contactValidation.js)
- API routes: [src/app/api](src/app/api)
- MongoDB schema/data layer: [src/app/models](src/app/models) and [src/app/service](src/app/service)

## Working conventions

- Prefer the existing component structure instead of introducing a new framework or folder pattern.
- Keep changes scoped to the relevant landing-page section or API flow.
- Use Tailwind utility classes and match the styling patterns already used by the section components.
- If a contact-form change is needed, update the validation, service, and route together so the request flow remains consistent.
- Do not add unnecessary dependencies or broad refactors without confirming the task scope.

## Commands

Run these from the repository root:

- `npm run dev` — local development server
- `npm run build` — production build check
- `npm run lint` — ESLint validation
- `npm run start` — serve the production build

## Before making changes

- Check the relevant section file and nearby components before editing.
- Keep edits minimal and targeted.
- Prefer updating existing patterns over creating parallel abstractions.
- Avoid touching secrets, environment files, or credentials without explicit approval.

## Guardrails

- Follow the instructions in [rule.md](rule.md) for planning, communication, and scope control.
- Do not rewrite large files or unrelated sections as part of a small fix.
- Verify the relevant behavior with the smallest practical command after changes.
