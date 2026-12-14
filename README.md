# IT Infrastructure & Systems Engineer Portfolio

A responsive, single-page Next.js portfolio designed for corporate and enterprise IT professionals. Built with Next.js 14, TypeScript, Tailwind CSS, Lucide icons and Framer Motion.

## 1. Requirements

- Node.js 18.17 or later (Node.js 20 LTS recommended)
- npm
- Git (optional, for GitHub deployment)

## 2. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 3. Build check

```bash
npm run build
```

## 4. Deploy to Vercel

1. Create a GitHub repository.
2. Upload/push this project to the repository.
3. Sign in to Vercel using GitHub.
4. Select **Add New → Project** and import the repository.
5. Keep the detected Next.js settings and click **Deploy**.
6. Vercel will provide a `*.vercel.app` address.

No database or environment variables are required for the starter portfolio.

## 5. Personalize before publishing

Search in `app/page.tsx` and replace:
- `IT INFRASTRUCTURE` / `IT Infrastructure & Systems Engineer` branding if desired.
- Sample contact email `your.email@example.com`.
- LinkedIn link `https://www.linkedin.com/` with your profile URL.
- Add your actual project descriptions, dates, scope and verified outcomes.
- Update the learning section to reflect the exact certification name and current status.

Update `app/layout.tsx`:
- Replace `https://example.vercel.app` in `metadataBase` with your real Vercel URL after deployment.
- Update page title and description if desired.

## 6. Add your own project photos

The six project visuals are original SVG placeholder illustrations in `public/projects/`.

To use your own photos:
1. Put optimized images in `public/projects/`, for example `network-installation.webp`.
2. In `app/page.tsx`, update the matching `image` path in the `projects` array.
3. Recommended image size: 1200 × 750 px, WebP or optimized JPG.
4. Remove or blur sensitive information before publishing: public IPs, internal hostnames, usernames, email addresses, serial numbers, VPN details, network diagrams with sensitive topology, firewall rules and customer data.

## 7. Project content accuracy

Project cards are editable starter case studies based on the professional areas supplied. Before making the portfolio public, confirm that each project reflects work you personally delivered. Clearly distinguish projects you led, contributed to, supported, designed, or are still learning.

## 8. Suggested future improvements

- Add a real CV PDF to `public/` and a Download CV link.
- Add real profile photo if preferred.
- Add detailed project case-study pages.
- Add actual employment history and certification evidence.
- Add a custom domain when ready.

## Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Vercel hosting
