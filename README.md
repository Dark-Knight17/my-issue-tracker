# Issue Tracker

A full-stack app for reporting, assigning and discussing issues, with a dashboard that shows how many are open, in progress and closed.

**[Live demo](https://my-issue-tracker-sable.vercel.app/)**

Anyone can view the dashboard and the issues. Sign in with Google to create, edit, assign, comment on or delete them.

## Features

- **Dashboard:** counts by status, a bar chart and the latest issues
- **Issue list:** filter by status or assignee, sort by column, and page through results
- **Markdown descriptions:** written in a Markdown editor and rendered on the issue page
- **Assignment:** assigning an issue to someone moves it to "In progress" automatically
- **Comments:** a discussion thread on each issue that refreshes every five seconds
- **Google sign-in:** the create and edit pages, and every API route that changes data, require a session

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Database | MySQL with Prisma |
| Authentication | NextAuth (Auth.js) with Google |
| Interface | Radix UI Themes, Tailwind CSS, Recharts |
| Data and forms | TanStack Query, React Hook Form, Zod |
| Error monitoring | Sentry |
| Hosting | Vercel |

## How it works

- Filters, sorting and page number live in the URL, so any view of the issue list can be shared or bookmarked.
- The issue list and dashboard are server components that query the database directly through Prisma.
- The issue form and the API share the same Zod schema, so the browser and the server apply the same validation rules.

## Run it locally

You need Node.js, a MySQL database and a Google OAuth client.

1. Clone the project and install its packages:

   ```bash
   git clone https://github.com/Dark-Knight17/my-issue-tracker.git
   cd my-issue-tracker
   npm install
   ```

2. Copy `envExample` to `.env` and fill it in:

   | Variable | Value |
   | --- | --- |
   | `DATABASE_URL` | MySQL connection string, such as `mysql://user:password@localhost:3306/issue_tracker` |
   | `AUTH_GOOGLE_ID` | Google OAuth client ID |
   | `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
   | `AUTH_SECRET` | A random string, which `npx auth secret` can generate |

   In the Google Cloud console, add `http://localhost:3000/api/auth/callback/google` as an authorised redirect URI.

3. Create the database tables and start the app:

   ```bash
   npx prisma migrate deploy
   npx prisma generate
   npm run dev
   ```

4. Open http://localhost:3000.

## Project structure

```
app/
  api/          API routes for issues, comments, users and sign-in
  issues/       Issue list, detail, create and edit pages
  _components/  Shared interface components
prisma/         Database schema and migrations
auth.ts         Authentication setup
middleware.ts   Protects the create and edit pages
```

## Author

Israel Pedro: [Portfolio](https://dark-knight17.github.io/portfolio/) | [GitHub](https://github.com/Dark-Knight17)
