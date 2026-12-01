<div align="center">

<img src="./assets/ai-skill-gap-analyzer-banner.svg" alt="AI Skill Gap Analyzer project banner" width="100%"/>

</div>

<div align="center">

# AI Skill Gap Analyzer

**Turn a target role into a prioritized learning plan.**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev/) [![Supabase](https://img.shields.io/badge/Supabase-Edge_Functions-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com/)

<img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,supabase" alt="React, TypeScript, Vite, Tailwind CSS and Supabase" />

</div>

## What it does

- Accepts current skills and a target job role.
- Calls the Supabase Edge Function **analyze-skills**.
- Displays matched skills, prioritized gaps, estimated learning time and a phased roadmap.

## In the browser

![Skill analysis form](./screenshots/homepage.png)

The capture shows the local form with safe sample text. Analysis itself requires the deployed Supabase Edge Function and was not submitted during this local preview.

## Flow

~~~text
Skills + target role
        |
        v
React form -> Supabase Edge Function
        |
        v
Structured analysis
        +--> Skill matches
        +--> Priority-ranked gaps
        +--> Learning roadmap
~~~

## Run locally

**Requirements:** Node.js 18+, npm, Supabase project with the analysis function deployed.

~~~bash
git clone https://github.com/AzmatSiddiqui18/AI-Skill-Gap-Analyzer.git
cd AI-Skill-Gap-Analyzer
npm install
~~~

Create **.env.local**:

~~~env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
~~~

~~~bash
npm run dev
npm run build
npm run lint
~~~

Open the local URL printed by Vite (normally http://localhost:5173).

## Project layout

~~~text
src/
├── components/       # Analysis form and result views
├── pages/            # Application pages
└── integrations/
    └── supabase/     # Client and generated types
supabase/functions/
└── analyze-skills/   # Server-side analysis endpoint
~~~

## Deploy

The Vite frontend is Vercel-compatible. Add both Vite variables in Vercel project settings. Deploy the Edge Function separately through the Supabase CLI.

> The analysis logic lives in the Edge Function. Review its provider configuration and server-side secrets before describing the model or treating the service as production-ready.
