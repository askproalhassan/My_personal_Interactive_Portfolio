# MOALTech Portfolio — Claude Code Rules

## Brand & Identity

* **Brand:** MOALTech
* **Founder / Creator:** Mohammed Alhassan
* **Core Capabilities:** Front-end Development, UI/UX Design, Prompt Engineering, AI Full-Stack Web Development, AI Video Making
* **Tone:** Sharp, technical, editorial, confident, and modern.

## Personal Details & Contact Config (IMPORTANT)

* Do NOT invent or hardcode fake email addresses, phone numbers, physical addresses, or social URLs anywhere inside components.
* Centralize all editable brand and personal details in `src/data/siteConfig.ts` using clear placeholder strings:
  * `email`: `"[YOUR_EMAIL]"`
  * `phone`: `"[YOUR_PHONE]"`
  * `location`: `"[YOUR_LOCATION]"`
  * `socials`: `github`, `linkedin`, `x`, `youtube` (e.g., `"[YOUR_GITHUB_URL]"`)
* Every component or page that displays contact info—Header, Hero, Contact page, copy-email button, `mailto:`/`tel:` links, and Footer—must import its values directly from `siteConfig.ts`.
* While a value is still a placeholder, hide or disable its link or button so there are no broken `mailto:`, `tel:` or social links.

## Tech Stack & Structure

* React + Vite + TypeScript + Tailwind CSS + React Router + Lucide React.
* Lucide no longer includes brand icons (GitHub, LinkedIn, YouTube). Use inline SVGs or `simple-icons` for social links, and a text label if a logo is unavailable.
* Keep code modular under:
  * `src/components/` (layout, nav, video background, shared UI)
  * `src/pages/` (`Home`, `Projects`, `Capabilities`, `Contact`)
  * `src/data/` (`siteConfig.ts`, typed portfolio items, skills, workflow steps — clearly marked as editable placeholders)
* Keep the video and poster paths (`public/assets/hero-bg.mp4`, `public/assets/hero-poster.jpg`) configurable in `src/data/siteConfig.ts`.

## Background Video & Scroll-Scrubbing Rules

1. **Primary mechanism:** Render `public/assets/hero-bg.mp4` as a fixed, full-viewport background behind landing page (`/`) sections with a subtle dark scrim for high text contrast.
2. **Smooth scrubbing:** Map scroll progress (`0` to `1`) to `video.currentTime` via `requestAnimationFrame` with light interpolation. Do not start a new seek while the video is still seeking.
3. **Strict scroll bounds:** `progress = scrollY / (scrollHeight - innerHeight)`, clamped to `0`–`1` and recalculated when the page resizes. The video ends (at `duration - 0.05`) exactly at the bottom of the footer, with no blank space after it.
4. **Required fallbacks:**
   * The video must be `muted`, `playsInline` and `preload="auto"`. If metadata has not loaded after about 4 seconds or seeking does not work (common on mobile Safari), switch to muted looping autoplay. If autoplay is also blocked, show the poster.
   * Respect `prefers-reduced-motion` by displaying a static poster frame or clean dark fallback instead of scrubbing.
5. **No frame dumps:** Use HTML5 `<video>` scrubbing, not image sequences, unless explicitly requested.
6. **Prepare the video once:** Smooth scrubbing needs frequent keyframes. Keep my original at `assets/hero-source.mp4` and create the web copy and poster with `ffmpeg` (ask before installing it):
   * `ffmpeg -i assets/hero-source.mp4 -an -vf "scale='min(1920,iw)':-2" -c:v libx264 -crf 23 -g 5 -pix_fmt yuv420p -movflags +faststart public/assets/hero-bg.mp4`
   * `ffmpeg -i public/assets/hero-bg.mp4 -frames:v 1 public/assets/hero-poster.jpg`
   * Report the output file size. If it is over 15 MB, suggest trimming or compressing it.

## Visual & UI Rules

* **Direct-on-background layout:** Layer text and content directly over the video using clean typography, hairline dividers, and subtle surface tints.
* **Avoid heavy glassmorphism:** Do NOT wrap every section or block in heavy frosted-blur (`backdrop-blur`) card boxes.
* **Secondary pages (`/projects`, `/capabilities`, `/contact`):** Use a dark canvas with subtle, low-opacity warm amber/orange-red radial gradient accents for depth without hurting readability.
* **Accessibility:** Maintain strong foreground/background contrast over video frames, semantic HTML landmarks, and keyboard-navigable controls.

## Engineering & Verification

* Never leave broken placeholder imports or unused dependencies.
* All forms (e.g., `/contact`) must include client-side validation, a capability/scope selector matching the 5 core skills, a copy-email button, phone/location display, and `mailto:`/`tel:` links pulled from `siteConfig.ts`.
* There is no backend: submitting the form opens a pre-filled `mailto:` message. Never show "message sent".
* Add a `vercel.json` rewrite so refreshing `/projects`, `/capabilities` or `/contact` does not return 404.
* Include a `README.md` note explaining where to put the source video and how to rebuild `hero-bg.mp4`, where to fill in personal details (`src/data/siteConfig.ts`), and how to adjust scrub smoothing.
* Before finishing any task, run typecheck and production build (`npm run build`) and resolve all TypeScript, CSS, or bundling errors.