# ClassRoots Edu Root Website - Design Spec

## Objective
Create a professional, static EdTech landing page for `classrootsedu.com` to satisfy grant, partner, and API verifications. The site must look legitimate, modern, and highlight key EdTech properties (AI Tutor, School App Platform, ETP Tools).

## Infrastructure & Hosting
Since GitHub Actions workflows are required for deployment, we will use the standard AWS static site architecture:
- **Origin:** AWS S3 Bucket (configured for static website hosting).
- **CDN:** AWS CloudFront distribution (for fast delivery and HTTPS).
- **SSL:** AWS ACM Certificate in `us-east-1` attached to CloudFront.
- **DNS:** AWS Route53 A/AAAA Alias records for `classrootsedu.com` and `www.classrootsedu.com`.
- **CI/CD:** A GitHub Actions workflow (`.github/workflows/deploy.yml`) that triggers on pushes to `main`. It will build the SvelteKit app, sync the `build/` directory to S3, and invalidate the CloudFront cache.

## Tech Stack
- **Framework:** SvelteKit with `@sveltejs/adapter-static` (generates purely static HTML/JS/CSS).
- **Styling:** Tailwind CSS v4 (matching the theme and design system from `~/plan/website`).
- **Icons/Assets:** Modern EdTech and AI icons, with a generated "ClassRoots Edu" typography logo.

## Page Structure & Content
1. **Home (`/`)**: 
   - Hero section highlighting AI-first education.
   - Stats/Metrics (e.g., "Used by X schools", "Y+ AI Integrations").
   - Services Grid highlighting "AI Tutor", "School Management", and "Curriculum Knowledge Base".
2. **About (`/about`)**:
   - Mission statement regarding modernizing education through AI and robust infrastructure.
3. **Services (`/services`)**:
   - Deeper dive into the specific tools (School App CMS, Teach Buddy OMS, etc.).
4. **Contact (`/contact`)**:
   - Displaying `devs@classrootsedu.com` and a clean contact form UI.
5. **Legal (`/legal/terms` & `/legal/privacy`)**:
   - Standard Terms of Service and Privacy Policy stubs (crucial for grant and third-party API verifications).

## Deployment Flow
1. Scaffold the SvelteKit app locally in `/Users/amsahara2401/workn/b/root-website`.
2. Provision AWS resources (S3, ACM, CloudFront, Route53) via AWS CLI using the `class` profile.
3. Create the GitHub repository `classrootsedu/root-website`.
4. Configure AWS IAM credentials as GitHub Repository Secrets.
5. Push the code to trigger the GitHub Action, verify deployment, and test live at `https://classrootsedu.com`.
