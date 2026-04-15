# Patient Registration System

A frontend-only patient registration module built with Next.js and TypeScript for the UI assignment.

## Included scope

- Patient Registration page with validation
- Patient List page with search and filters
- Patient Detail page
- Seeded sample patient rows
- Mock document upload interactions
- Responsive reusable UI components

## Tech stack

- Next.js
- TypeScript
- React local state with `localStorage`
- Plain CSS for custom responsive styling

## Getting started

1. Install dependencies:

```bash
npm.cmd install
```

2. Start the development server:

```bash
npm.cmd run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Assumptions

- Backend integration is intentionally omitted as requested.
- Patient data is persisted in browser `localStorage` so new records remain available across refreshes on the same machine.
- Document upload is a mock UI only and does not send files anywhere.
- Filters currently cover search, gender, and status to keep the list page focused and usable.

## Project structure

- `app/` contains the routes and top-level layout
- `components/` contains reusable UI and patient-specific components
- `lib/` contains shared types, mock data, and helpers

## Notes

- The app ships with sample records so the list and detail pages are immediately reviewable.
- Submitting the registration form creates a patient record locally and redirects to the detail page.
