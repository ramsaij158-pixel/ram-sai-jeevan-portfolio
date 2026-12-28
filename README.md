# Paluvadi Ram Sai Jeevan — Portfolio

A responsive AI & Data Science portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Three.js, and React Three Fiber. Includes a procedural interactive globe, project filtering and native detail dialogs, a mobile menu, a resume download, and a contact draft form.

See [PROJECT_STATUS.md](PROJECT_STATUS.md) for the file inventory, latest validation results, and information still needed before publishing.

## Run locally

Use a current Node.js LTS release supported by Next.js (Node 20.9 or later). Dependencies are installed and pinned by `package-lock.json`.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Validate

```sh
npm run lint
npm run format:check
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

Browser tests run against a production server and cover desktop/mobile rendering, project filters and dialogs, resume downloads, draft copying, reduced motion, navigation, and automated WCAG checks. Tests use Chromium with desktop and mobile viewport emulation; this does not claim coverage of physical devices or every browser. Tests also save full-page screenshots under `test-results/`.

To serve the production build manually:

```sh
npm run start
```

## Add verified content

- `src/lib/portfolio.ts`: profile URLs, email, resume URL, project summaries, and suggested skill groups. Missing profile values are `null`; the interface shows honest placeholders rather than dead or invented profile links.
- `src/components/portfolio.tsx`: personal introduction, education, internships, and certifications. These are explicitly marked as pending. Suggested skills must be confirmed before being presented as actual proficiency.
- `public/resume.pdf`: the supplied resume, linked by the homepage Download Resume and View Resume buttons, the header, and the resume section. The original `public/Paluvadi_Ram_Sai_Jeevan_.pdf` is preserved. The old text template is retained but is no longer linked.
- `src/components/project-art.tsx`: illustrative project concepts. They are not screenshots of completed applications or reported results.
- `src/app/globals.css`: layout, typography, colors, and responsive styles. Tailwind is installed through the PostCSS integration and can be used alongside these component styles.

Project titles were supplied by the owner. Descriptions are broad topic summaries inferred from those titles; no dataset, stack, completion status, employment, certification, proficiency, or measured outcome is asserted. Replace the pending fields in the project dialog with verified information and actual repository/demo URLs when available.

## Contact behavior

There is no backend, message storage, or email service. Until `profile.email` is configured, the contact form copies a draft to the visitor's clipboard and explicitly says nothing was sent. When an email is configured, it opens a `mailto:` draft for the visitor to review and send. Clipboard denial produces a useful fallback message. GitHub and LinkedIn become external links only after their URLs are configured.

## SEO and deployment

Deploy to a Node-compatible Next.js host such as Vercel, or run `npm run build` and `npm run start`. Copy `.env.example` to `.env.local` and replace the example origin with the real production URL. Set `NEXT_PUBLIC_SITE_URL` in the deployment environment before building. This enables canonical metadata and the sitemap. Without a configured URL, the site intentionally omits a guessed canonical and returns an empty sitemap.

The site includes a generated Open Graph image, metadata, robots rules, a favicon, semantic headings, locally hosted fonts, and security response headers. Do not publish the example domain as the real URL.

Run `npm run format` after editing to keep source files consistently formatted. A custom 404 page helps visitors return to the portfolio from an unknown URL.

## Accessibility and performance

- Keyboard navigation, visible focus indicators, skip link, labeled inputs, native modal focus management, and live status feedback.
- Reduced-motion preferences replace the animated globe with a static illustration and disable CSS animation. A pause control is available otherwise.
- The Three.js bundle loads dynamically; rendering pauses when the hero is offscreen or the tab is hidden. Device pixel ratio is capped at 1.5. WebGL failures have a static fallback.
- No external image, model, analytics, or font requests. Illustrations are local SVG/CSS and the 3D network is procedural.

Automated accessibility checks supplement, but do not replace, manual keyboard and assistive-technology testing.
