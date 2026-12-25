# MOALTech Portfolio

Mohammed Alhassan — Front-end Development, UI/UX Design, Prompt Engineering,
AI Full-Stack Web Development, AI Video Making.

## Stack

React + Vite + TypeScript + Tailwind CSS + React Router + Lucide React.

## Project structure

```
src/components/   layout, nav, video background, shared UI
src/pages/        Home, Projects, Capabilities, Contact
src/data/         siteConfig.ts, typed portfolio items, skills, workflow steps
public/assets/    hero-bg.mp4 (web video), hero-poster.jpg (poster frame)
```

## Getting started

```bash
npm install
npm run dev      # start dev server on http://localhost:5173
npm run build    # typecheck + production build
npm run preview  # preview production build
```

## Video background (scroll scrubbing)

The Home page (`/`) uses `public/assets/hero-bg.mp4` as a fixed full-viewport
background. Scroll progress maps to `video.currentTime` via `requestAnimationFrame`
with light interpolation. The video ends exactly at the bottom of the footer.

### Source video

Keep your original at `public/assets/hero-source.mp4` (you provide this file — it
is not in the repo). Create the web copy and poster with ffmpeg:

```bash
ffmpeg -i assets/hero-source.mp4 -an -vf "scale='min(1920,iw)':-2" \
  -c:v libx264 -crf 23 -g 5 -pix_fmt yuv420p -movflags +faststart \
  public/assets/hero-bg.mp4

ffmpeg -i public/assets/hero-bg.mp4 -frames:v 1 public/assets/hero-poster.jpg
```

Report the output file size — if it is over 15 MB, consider trimming or compressing.

### Adjust scrub smoothing

Edit `src/components/VideoBackground.tsx`:
- `SCRIB_METADATA_TIMEOUT` — ms before falling back to loop if metadata stalls
- `VIDEO_END_PADDING` — seconds before duration to treat as end (default 0.05)

## Personal details

Fill in your real details in `src/data/siteConfig.ts`:

- `email`, `phone`, `location`
- `socials.github`, `socials.linkedin`, `socials.x`, `socials.youtube`

While a value is still a placeholder (`[YOUR_...]`), its link/button is hidden or
disabled so there are no broken `mailto:`, `tel:` or social links.

## Deployment (Vercel)

`vercel.json` adds SPA rewrites so refreshing `/projects`, `/capabilities` or
`/contact` does not return 404.

## Verification

Before finishing any task, run `npm run build` and resolve all TypeScript, CSS,
or bundling errors.
