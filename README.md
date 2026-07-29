# ClassRoots Edu — Root Website

Marketing and information site for [classrootsedu.com](https://classrootsedu.com).
Static SvelteKit site, deployed to AWS Amplify.

## Stack

| Concern  | Choice                                        |
| -------- | --------------------------------------------- |
| Framework| SvelteKit 2 (Svelte 5) with `adapter-static`  |
| Styling  | Tailwind CSS 4 via `@tailwindcss/vite`        |
| Hosting  | AWS Amplify (CloudFront + S3)                 |
| DNS      | Route 53 hosted zone `classrootsedu.com`      |
| CI/CD    | GitHub Actions                                |

Every route is prerendered to HTML at build time — there is no server runtime.

## Local development

```bash
npm install
npm run dev      # dev server on :5173
npm run check    # svelte-check typecheck
npm run build    # static output into build/
npm run preview  # serve the production build
```

## Project layout

```
src/
  app.css                 design tokens, animation and component primitives
  lib/
    actions/inview.ts     scroll-reveal action
    components/           Nav, Footer, Logo, Seo, PageHeader, CtaPanel, LegalPage
    content/              site.ts and products.ts — all copy data lives here
    sections/             home page sections
  routes/                 one directory per page
static/                   favicon, robots.txt, sitemap.xml
```

Page copy is data, not markup. To change product descriptions or navigation,
edit `src/lib/content/` rather than the route files.

## Deployment

`main` is the production branch. Pushing to it runs `.github/workflows/deploy.yml`,
which typechecks, builds, uploads a bundle to S3, triggers an Amplify deployment,
waits for it to finish, and then smoke-tests every public route against the live
domain.

> Amplify is **not** connected directly to the repository. The GitHub
> organisation disables deploy keys, so Amplify cannot pull the source itself.
> The workflow builds here and hands Amplify a finished artifact.

### Required repository secrets

| Secret                  | Purpose                                        |
| ----------------------- | ---------------------------------------------- |
| `AWS_ACCESS_KEY_ID`     | IAM user `classrootsedu-website-deployer`      |
| `AWS_SECRET_ACCESS_KEY` | —                                              |
| `AMPLIFY_APP_ID`        | Target Amplify app                             |
| `DEPLOY_BUCKET`         | S3 bucket holding deployment bundles           |

The IAM user is scoped to uploading bundles to that one bucket and starting
deployments on that one Amplify branch.

### Manual deploy

```bash
npm run build
cd build && zip -qr ../site.zip . && cd ..
aws --profile class s3 cp site.zip s3://classrootsedu-root-website-deployments/site.zip
aws --profile class --region us-east-1 amplify start-deployment \
  --app-id <APP_ID> --branch-name main \
  --source-url s3://classrootsedu-root-website-deployments/site.zip
```

## DNS

The Route 53 zone also carries Google Workspace `MX` records and SES
verification records. Amplify manages only the apex `A` alias and the `www`
`CNAME` — leave the mail records alone when changing domain configuration.
