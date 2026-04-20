# Interrail Fleet Hosted Starter

This is a hosted-ready starter for the Interrail Fleet app.

## What it includes
- mobile-first Next.js app layout
- your logo in the header and login screen
- simple pages for Home, Vehicles, New Report, Reports, Archive, and Users
- Supabase schema for users, vehicles, reports, notes, and attachments
- logic plan for report closing, vehicle mileage/hours updates, and 30-day archive handling

## What it does not include yet
- live Supabase auth wiring
- real database reads and writes
- real file upload code
- role-based route protection
- admin create-user workflow

This is the correct next step toward a real hosted build, but it still needs the Supabase project connected before it can be published as a production app.

## Recommended stack
- Hosting: Vercel
- Database/Auth/Storage: Supabase
- App: Next.js

## Setup
1. Create a Supabase project.
2. Run `supabase-schema.sql` in the Supabase SQL editor.
3. Create a Vercel account.
4. Upload this project to a GitHub repository.
5. Import the repo into Vercel.
6. Add these environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
7. Deploy.

## Local run
```bash
npm install
npm run dev
```

## Notes for your workflow
- Reports use a dropdown with: Service, Repair, Note.
- Mileage and hours are optional.
- When a mechanic or admin closes a report, vehicle mileage and hours only update if a newer reading is entered.
- Next oil change is entered manually during close-out.
- Employees see open and in-progress reports.
- Closed reports remain visible for 30 days, then move to the monthly archive for admins and mechanics.

## Safe upgrades later
You can publish a V2 later without losing records as long as database changes are handled through migrations and backups.
