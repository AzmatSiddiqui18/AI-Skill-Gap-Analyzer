# AI Skill Gap Analyzer

A role-oriented career analysis interface that compares a user's current skills with a target job role and turns the gap into a prioritized learning plan.

The application collects two inputs — current skills and target role — then invokes a Supabase Edge Function named `analyze-skills`. The returned structured result is rendered as strengths, missing skills and a phased roadmap.

## Analysis output

- **Required skills** for the target role.
- **Existing skills** that match the role.
- **Missing skills**, each with a priority (`high`, `medium`, `low`) and estimated learning time.
- **Learning roadmap** divided into phases, with duration, focus skills, descriptions and recommended resources.
- **Summary** explaining the result.

The interface is designed to make the output actionable: users can see what they already have, what is missing, what matters first and what to study next.

## Request flow

```text
Current skills + target role
          |
          v
SkillAnalysisForm
          |
          v
Supabase Edge Function: analyze-skills
          |
          v
Structured analysis response
          |
          +--> Summary
          +--> Existing skills
          +--> Prioritized missing skills
          +--> Phased learning roadmap
```

The frontend handles loading state, errors and completion feedback. The analysis logic is delegated to the Supabase function rather than embedded in the React components.

## Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui + Radix UI
- Supabase JavaScript client and Edge Functions
- TanStack Query
- React Hook Form / Zod dependencies
- Sonner notifications

## Screenshots

The repository currently contains a hero background asset, but no dedicated application screenshots. Add a screenshot of the input form and a populated analysis result when available; the background artwork is not presented as a UI capture.

## Run locally

### Requirements

- Node.js 18+
- npm
- Supabase project with the `analyze-skills` Edge Function deployed

```bash
git clone https://github.com/AzmatSiddiqui18/AI-Skill-Gap-Analyzer.git
cd AI-Skill-Gap-Analyzer
npm install
```

Configure the Supabase URL and public anon key in the project's local environment/client configuration. Keep service-role credentials and model-provider secrets inside the Edge Function's server-side environment.

```bash
npm run dev
```

## Important implementation boundary

The React application is the client interface. The quality, model/provider, prompt strategy and persistence behaviour depend on the deployed `analyze-skills` Edge Function. Review that function and its environment configuration before making claims about the underlying model or deploying the service for real users.

## Repository map

```text
src/
├── components/
│   ├── SkillAnalysisForm.tsx
│   └── SkillGapResults.tsx
├── pages/
│   └── Index.tsx
├── integrations/supabase/    # Supabase client
└── App.tsx

supabase/
└── functions/
    └── analyze-skills/       # Server-side analysis function
```

## Engineering focus

The interesting part of this project is the contract between an unstructured user input and a structured, UI-ready response. It demonstrates a clean separation between input collection, remote analysis and result visualization.
