# Paul Oyeleke · Portfolio

A single-page portfolio for a data scientist and ML engineer, built with React 19 and Vite. No UI libraries: plain CSS with design tokens, so it stays small and fast.

## Run it

Requires Node 20.19 or newer.

```bash
npm install
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Edit your content

Everything you see lives in **`src/data/profile.js`**: profile, stats, projects, approach, experience, skills and education. You rarely need to touch the components.

Do these before you publish:

1. **Project links.** Each project has `links: { repo: '', demo: '' }`. Paste the exact GitHub repo URL and any live demo URL (for example a Hugging Face Space). Until you do, cards link to your GitHub profile.
2. **CV button.** Put your PDF in `public/` and set `cv: '/your-file.pdf'` in `profile.js`. Leave it empty to hide the button.
3. **Loan project numbers.** There is a note in `profile.js`: check that loan grade or sub-grade is not a feature before you show an R² of 0.98, since they largely determine the rate.
4. **Contact details.** The site shows your email, GitHub and LinkedIn only. Your phone number is left off on purpose, since the page is public.
5. **Optional: a cricket or sports project.** Add a new object to the `projects` array. It will appear in the list and filters automatically.

## Structure

```
src/
  data/profile.js     all content
  styles/
    tokens.css        colours, type scale, spacing, motion (light and dark)
    base.css          reset, layout helpers, focus and reveal styles
    components.css    every component's styles
  components/         Header, Hero, Projects, ProjectCard, Approach,
                      Experience, Skills, Contact, Footer, Section, Reveal, Icons
  hooks/useTheme.js   light/dark toggle, remembered between visits
```

The design rules are documented in `DESIGN.md`.

## Put it on GitHub and host it (free)

The repo includes a workflow (`.github/workflows/deploy.yml`) that builds the site and publishes it to GitHub Pages every time you push to `main`.

1. **Optional: test locally.** Run `npm install` then `npm run dev` to preview the site. You can skip this: GitHub builds it for you.
2. **Create an empty repository on GitHub.** Name it `portfolio` (your site will be at `https://Oyeleke01.github.io/portfolio/`), or name it `Oyeleke01.github.io` to get the shorter `https://Oyeleke01.github.io/`. Do not add a README or licence there.
3. **Push the code.** From this folder:

   ```bash
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/Oyeleke01/portfolio.git
   git push -u origin main
   ```

   (Change `portfolio` in the URL if you chose another repo name.)
4. **Turn on Pages.** In the repo go to **Settings → Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.
5. **Wait for the deploy.** Open the **Actions** tab. When the "Deploy to GitHub Pages" run goes green (about a minute), your site is live at the address above. Every later `git push` redeploys it.

**No terminal?** On GitHub open your new repo, choose **Add file → Upload files**, and drag in the *contents* of the project folder (not the folder itself). If the hidden `.github` folder does not upload, choose **Add file → Create new file**, type `.github/workflows/deploy.yml` as the name, and paste in the contents of that file. Then continue from step 4.

**Custom domain:** add it under Settings → Pages. No code changes are needed.

**Other hosts:** on Vercel or Netlify, import the repo with build command `npm run build` and output directory `dist`. Asset paths are relative, so the site works on a project URL like `/portfolio/` without extra config.

## Accessibility and performance

Semantic landmarks, a skip link, visible focus rings, `aria-pressed` filters, and `prefers-reduced-motion` support. Text colours meet WCAG AA contrast in both themes. Fonts (Inter and JetBrains Mono) load from Google Fonts with a system-font fallback; remove the `<link>` in `index.html` if you prefer to self-host.
