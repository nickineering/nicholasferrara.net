# Copilot Instructions

This is Nicholas Ferrara's personal portfolio site built with React Router 8
(framework mode) and deployed on Cloudflare Workers.

## Architecture Overview

**Deployment Pattern**: The app is a single Cloudflare Worker with static
assets, where:

- Main app renders at the edge via `workers/app.ts` using `createRequestHandler`
  from `react-router` and the `virtual:react-router/server-build` module
- `/api/contact_form` is handled in `workers/app.ts` before React Router, by
  `app/server/contactForm.tsx`
- Static assets in `public/` are served by Workers static assets before the
  Worker runs (`public/_headers` sets their headers)
- Bindings are read with `import { env } from "cloudflare:workers"`; their types
  live in the generated `worker-configuration.d.ts` (`npx wrangler types`)

**Key Files**:

- `workers/app.ts` - Worker entry point
- `vite.config.ts` - Vite with the Cloudflare and React Router plugins
- `react-router.config.ts` / `app/routes.ts` - Framework config and file routes
- `wrangler.toml` - Cloudflare deployment configuration
- `app/server/contactForm.tsx` - Contact form handler
- `app/server/securityHeaders.ts` - CSP and other headers for Worker responses

## Development Workflow

**Server Commands**:

- `npm run dev` - Vite dev server running the Worker in workerd on port 8788
- `npm run preview` - Production build served locally by `vite preview`
- Visual testing: `npm run vis` (test) / `npm run vis:update` (approve changes)

**Critical Dependencies**:

- Environment variables in `.dev.vars` (copy from `.dev-example.vars`)
- Playwright browsers: `npx playwright install chromium` for visual tests
- Node 22.22+ (React Router 8 minimum)

## Project-Specific Patterns

**Environment Context Pattern**:

```tsx
// Loaders read Cloudflare bindings directly
import { env } from "cloudflare:workers";

export const loader = () => {
  return { siteKey: env.TURNSTILE_SITE_KEY_PUBLIC };
};
```

**Client-Only Hydration**: Use `<ClientOnly>` wrapper for browser-only
components to prevent SSR mismatches.

**Form Handling**: Contact form uses native HTML forms with Turnstile CAPTCHA,
posting to `/api/contact_form` serverless function.

**Email Architecture**: Uses React Email templates with Resend API, with
development mode defaulting to safe test addresses.

## Visual Regression Testing

**Critical Workflow**: This project has comprehensive visual testing that runs
on every PR:

- Baseline images stored in `visual-baselines/` directory (git-tracked)
- `scripts/visual-regression.js` handles both local and CI testing with unified
  logic
- Updates require explicit approval via `npm run vis:update`
- CI downloads baselines from GitHub, compares screenshots, uploads artifacts

**Configuration**: All visual test settings centralized in `CONFIG` object in
the script.

## Cloudflare-Specific Considerations

**Build Configuration**: `@cloudflare/vite-plugin` builds the Worker (SSR
environment) and client assets into `build/`, and writes
`build/server/wrangler.json`, which `wrangler deploy` picks up automatically.
React 19 is required by React Router 8.

**Styling**: Uses Pico CSS framework with dark theme, CSS modules for component
styles.

## Code Standards

**Philosophy**: Prioritize simplicity and maintainability over complexity.
Refactor continuously to avoid technical debt. Adjust project-wide configs
rather than adding ignore patterns.

**Comments**: Only add comments that explain non-obvious context or complex
business logic - avoid restating what code already makes clear.
