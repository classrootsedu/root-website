# ClassRoots Edu Root Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a static, professional EdTech landing page for `classrootsedu.com` using SvelteKit, Tailwind v4, and AWS Amplify.

**Architecture:** A static SvelteKit site built via `@sveltejs/adapter-static`, utilizing Tailwind v4 for styling. We will use AWS Amplify linked directly to a new GitHub repository (`classrootsedu/root-website`) to handle CI/CD, SSL (ACM), and Route53 DNS management natively.

**Tech Stack:** SvelteKit, Tailwind CSS v4, AWS Amplify, GitHub.

## Global Constraints

- Must use `devs@classrootsedu.com` for contact references.
- Must accurately represent the EdTech focus (AI Tutor, School App Platform, ETP Tools).
- Must run in the local directory `/Users/amsahara2401/workn/b/root-website`.
- Must generate static files only (`adapter-static`).
- Must not touch existing `classrootsedu.com` MX/TXT Route53 records.
- GitHub actions deployment is replaced by AWS Amplify's native GitHub integration (simpler, safer, and recommended for this AWS setup).

---

### Task 1: Scaffold SvelteKit Project & Configuration

**Files:**
- Create: `package.json`
- Create: `svelte.config.js`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `src/app.html`
- Create: `src/app.css`

**Interfaces:**
- Produces: A clean, bootable SvelteKit static application with Tailwind v4 configured.

- [ ] **Step 1: Initialize package.json**

```json
{
  "name": "classroots-root-website",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite dev",
    "build": "vite build",
    "preview": "vite preview",
    "check": "svelte-kit sync && svelte-check --tsconfig ./tsconfig.json"
  },
  "devDependencies": {
    "@sveltejs/adapter-static": "^3.0.1",
    "@sveltejs/kit": "^2.5.0",
    "@sveltejs/vite-plugin-svelte": "^3.0.2",
    "@tailwindcss/vite": "^4.0.0",
    "svelte": "^4.2.12",
    "svelte-check": "^3.6.4",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.3.3",
    "vite": "^5.1.4"
  }
}
```

- [ ] **Step 2: Install dependencies**

Run: `npm install`
Expected: Node modules installed successfully.

- [ ] **Step 3: Configure SvelteKit for static generation**

```javascript
// svelte.config.js
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: true
		})
	}
};

export default config;
```

- [ ] **Step 4: Configure Vite & Tailwind v4**

```typescript
// vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()]
});
```

- [ ] **Step 5: Add base CSS**

```css
/* src/app.css */
@import "tailwindcss";

@theme {
  --color-primary-500: #2563eb;
  --color-primary-600: #1d4ed8;
}
```

- [ ] **Step 6: Add app.html**

```html
<!-- src/app.html -->
<!DOCTYPE html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<link rel="icon" href="%sveltekit.assets%/favicon.png" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		<title>ClassRoots Edu</title>
		%sveltekit.head%
	</head>
	<body data-sveltekit-preload-data="hover" class="antialiased bg-slate-50 text-slate-900">
		<div style="display: contents">%sveltekit.body%</div>
	</body>
</html>
```

- [ ] **Step 7: Add tsconfig and gitignore**

Run: `echo "node_modules\n.svelte-kit\nbuild\n.env" > .gitignore`
Run: `echo '{"extends": "./.svelte-kit/tsconfig.json","compilerOptions": {"allowJs": true,"checkJs": true,"esModuleInterop": true,"forceConsistentCasingInFileNames": true,"resolveJsonModule": true,"skipLibCheck": true,"sourceMap": true,"strict": true}}' > tsconfig.json`

- [ ] **Step 8: Commit**

```bash
git init
git add .
git commit -m "chore: scaffold sveltekit static project with tailwind v4"
```

---

### Task 2: Build Layout & Shared Components

**Files:**
- Create: `src/routes/+layout.svelte`
- Create: `src/routes/+layout.ts`
- Create: `src/lib/components/Navbar.svelte`
- Create: `src/lib/components/Footer.svelte`

**Interfaces:**
- Consumes: Tailwind CSS from Task 1.
- Produces: The main UI shell for the website.

- [ ] **Step 1: Enforce Prerendering**

```typescript
// src/routes/+layout.ts
export const prerender = true;
```

- [ ] **Step 2: Create Navbar Component**

```svelte
<!-- src/lib/components/Navbar.svelte -->
<script lang="ts">
</script>

<nav class="bg-white shadow-sm sticky top-0 z-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between h-16">
      <div class="flex items-center">
        <a href="/" class="flex-shrink-0 flex items-center gap-2">
          <div class="w-8 h-8 bg-blue-600 rounded text-white flex items-center justify-center font-bold text-xl">C</div>
          <span class="font-bold text-xl text-slate-900">ClassRoots Edu</span>
        </a>
      </div>
      <div class="hidden sm:ml-6 sm:flex sm:space-x-8 items-center">
        <a href="/about" class="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">About</a>
        <a href="/services" class="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">Services</a>
        <a href="/contact" class="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition-colors">Contact</a>
      </div>
    </div>
  </div>
</nav>
```

- [ ] **Step 3: Create Footer Component**

```svelte
<!-- src/lib/components/Footer.svelte -->
<script lang="ts">
  const year = new Date().getFullYear();
</script>

<footer class="bg-slate-900 py-12 mt-auto">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 class="text-white text-lg font-bold mb-4">ClassRoots Edu</h3>
        <p class="text-slate-400 text-sm">Empowering the next generation of education through AI and robust digital infrastructure.</p>
      </div>
      <div>
        <h3 class="text-white text-lg font-bold mb-4">Links</h3>
        <ul class="space-y-2">
          <li><a href="/about" class="text-slate-400 hover:text-white text-sm">About Us</a></li>
          <li><a href="/services" class="text-slate-400 hover:text-white text-sm">Services</a></li>
          <li><a href="/contact" class="text-slate-400 hover:text-white text-sm">Contact</a></li>
        </ul>
      </div>
      <div>
        <h3 class="text-white text-lg font-bold mb-4">Legal</h3>
        <ul class="space-y-2">
          <li><a href="/legal/privacy" class="text-slate-400 hover:text-white text-sm">Privacy Policy</a></li>
          <li><a href="/legal/terms" class="text-slate-400 hover:text-white text-sm">Terms of Service</a></li>
        </ul>
      </div>
    </div>
    <div class="mt-8 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
      <p class="text-slate-400 text-sm">&copy; {year} ClassRoots Edu. All rights reserved.</p>
      <p class="text-slate-400 text-sm mt-2 md:mt-0">devs@classrootsedu.com</p>
    </div>
  </div>
</footer>
```

- [ ] **Step 4: Create Main Layout**

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import '../app.css';
  import Navbar from '$lib/components/Navbar.svelte';
  import Footer from '$lib/components/Footer.svelte';
  let { children } = $props();
</script>

<div class="min-h-screen flex flex-col">
  <Navbar />
  <main class="flex-grow">
    {@render children()}
  </main>
  <Footer />
</div>
```

- [ ] **Step 5: Commit**

```bash
git add src/
git commit -m "feat: add global layout, navbar, and footer"
```

---

### Task 3: Build Pages (Home, About, Services)

**Files:**
- Create: `src/routes/+page.svelte`
- Create: `src/routes/about/+page.svelte`
- Create: `src/routes/services/+page.svelte`

**Interfaces:**
- Consumes: Layout from Task 2.

- [ ] **Step 1: Create Home Page**

```svelte
<!-- src/routes/+page.svelte -->
<svelte:head>
  <title>ClassRoots Edu | AI-First Education Infrastructure</title>
</svelte:head>

<section class="bg-blue-600 text-white py-20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Modernizing Education with AI</h1>
    <p class="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10">We build the digital infrastructure and AI tools that power the next generation of learning environments.</p>
    <a href="/contact" class="bg-white text-blue-600 font-bold rounded-lg px-8 py-4 hover:bg-slate-50 transition-colors">Get in Touch</a>
  </div>
</section>

<section class="py-20 bg-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h2 class="text-3xl font-bold text-slate-900">Our Core Platforms</h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <!-- Feature 1 -->
      <div class="bg-slate-50 rounded-xl p-8 border border-slate-100">
        <div class="text-4xl mb-4">🤖</div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">AI Tutor</h3>
        <p class="text-slate-600">Personalized, real-time AI assistance for students, integrating seamlessly with existing curricula.</p>
      </div>
      <!-- Feature 2 -->
      <div class="bg-slate-50 rounded-xl p-8 border border-slate-100">
        <div class="text-4xl mb-4">🏫</div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">School App Platform</h3>
        <p class="text-slate-600">Comprehensive management system (CMS & OMS) for educational institutions and administrators.</p>
      </div>
      <!-- Feature 3 -->
      <div class="bg-slate-50 rounded-xl p-8 border border-slate-100">
        <div class="text-4xl mb-4">🛠️</div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">ETP Tools</h3>
        <p class="text-slate-600">Robust backend API and simulation tools tailored for educational technology providers.</p>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Create About Page**

```svelte
<!-- src/routes/about/+page.svelte -->
<svelte:head>
  <title>About | ClassRoots Edu</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
  <h1 class="text-4xl font-bold text-slate-900 mb-8">About ClassRoots Edu</h1>
  <div class="prose prose-lg prose-blue">
    <p class="text-xl text-slate-600 mb-6">ClassRoots Edu is dedicated to bridging the gap between cutting-edge technology and classroom learning.</p>
    <p class="text-slate-600 mb-6">Founded with the mission to provide scalable, secure, and intelligent infrastructure to schools and educational tech providers, our team builds systems that handle everything from student data management to real-time AI tutoring.</p>
    <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">Our Vision</h2>
    <p class="text-slate-600">We believe that education should be accessible, personalized, and empowered by data. By providing strong architectural foundations, we allow educators to focus on what they do best: teaching.</p>
  </div>
</div>
```

- [ ] **Step 3: Create Services Page**

```svelte
<!-- src/routes/services/+page.svelte -->
<svelte:head>
  <title>Services | ClassRoots Edu</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
  <h1 class="text-4xl font-bold text-slate-900 mb-12 text-center">Our Services & Technologies</h1>
  
  <div class="space-y-16">
    <div class="flex flex-col md:flex-row gap-8 items-center">
      <div class="md:w-1/2">
        <h2 class="text-3xl font-bold text-slate-900 mb-4">Curriculum Knowledge Base</h2>
        <p class="text-lg text-slate-600">A structured, accessible repository of educational standards and content, easily integrated via our secure APIs.</p>
      </div>
      <div class="md:w-1/2 bg-slate-100 h-64 rounded-xl flex items-center justify-center border border-slate-200">
        <span class="text-slate-400">Knowledge Base Integration</span>
      </div>
    </div>
    
    <div class="flex flex-col md:flex-row-reverse gap-8 items-center">
      <div class="md:w-1/2">
        <h2 class="text-3xl font-bold text-slate-900 mb-4">Teach Buddy OMS</h2>
        <p class="text-lg text-slate-600">Operations Management System designed specifically for teaching staff, streamlining scheduling, grading, and parent communication.</p>
      </div>
      <div class="md:w-1/2 bg-slate-100 h-64 rounded-xl flex items-center justify-center border border-slate-200">
        <span class="text-slate-400">Operations Management</span>
      </div>
    </div>
  </div>
</div>
```

- [ ] **Step 4: Commit**

```bash
git add src/routes/
git commit -m "feat: add home, about, and services pages"
```

---

### Task 4: Build Contact & Legal Pages

**Files:**
- Create: `src/routes/contact/+page.svelte`
- Create: `src/routes/legal/terms/+page.svelte`
- Create: `src/routes/legal/privacy/+page.svelte`

**Interfaces:**
- Consumes: Layout.

- [ ] **Step 1: Create Contact Page**

```svelte
<!-- src/routes/contact/+page.svelte -->
<svelte:head>
  <title>Contact | ClassRoots Edu</title>
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
  <div class="text-center mb-12">
    <h1 class="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h1>
    <p class="text-xl text-slate-600">Have questions about our platform or grant programs? We're here to help.</p>
  </div>
  
  <div class="bg-white shadow-sm border border-slate-200 rounded-xl p-8">
    <div class="text-center">
      <h2 class="text-2xl font-bold text-slate-900 mb-2">Email Us directly</h2>
      <a href="mailto:devs@classrootsedu.com" class="text-3xl font-bold text-blue-600 hover:text-blue-800 transition-colors">devs@classrootsedu.com</a>
      <p class="text-slate-500 mt-6 text-sm">We aim to respond to all inquiries within 24-48 business hours.</p>
    </div>
  </div>
</div>
```

- [ ] **Step 2: Create Legal Pages**

```svelte
<!-- src/routes/legal/terms/+page.svelte -->
<svelte:head>
  <title>Terms of Service | ClassRoots Edu</title>
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 prose prose-slate">
  <h1>Terms of Service</h1>
  <p class="text-sm text-slate-500">Last Updated: July 2026</p>
  <p>Welcome to ClassRoots Edu. By accessing our website, you agree to be bound by these Terms of Service.</p>
  <h2>1. Platform Usage</h2>
  <p>Our educational tools, APIs, and infrastructure are provided "as is". Misuse of our APIs or attempting to breach our security infrastructure will result in immediate termination of access.</p>
  <h2>2. Data Privacy</h2>
  <p>We handle educational data with the highest security standards. Please refer to our Privacy Policy for details.</p>
  <h2>3. Contact</h2>
  <p>For legal inquiries, contact devs@classrootsedu.com.</p>
</div>
```

```svelte
<!-- src/routes/legal/privacy/+page.svelte -->
<svelte:head>
  <title>Privacy Policy | ClassRoots Edu</title>
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 prose prose-slate">
  <h1>Privacy Policy</h1>
  <p class="text-sm text-slate-500">Last Updated: July 2026</p>
  <p>At ClassRoots Edu, we take the privacy of students, teachers, and administrators seriously.</p>
  <h2>Data Collection</h2>
  <p>We collect only the necessary data required to provide our EdTech services, including AI tutoring analytics and school management metrics.</p>
  <h2>Data Protection</h2>
  <p>All data is encrypted in transit and at rest. We do not sell personal data to third parties.</p>
  <h2>Contact</h2>
  <p>If you have questions about your data, email devs@classrootsedu.com.</p>
</div>
```

- [ ] **Step 3: Run Build to verify static generation**

Run: `npm run build`
Expected: Successfully generates HTML files in `build/` directory.

- [ ] **Step 4: Commit**

```bash
git add src/routes/
git commit -m "feat: add contact and legal pages"
```

---

### Task 5: GitHub Repository & AWS Amplify Setup

**Files:**
- N/A (Terminal / CLI operations)

**Interfaces:**
- Consumes: The committed Git repository.
- Produces: Live website at `classrootsedu.com`.

- [ ] **Step 1: Create GitHub Repo and Push**

```bash
gh repo create classrootsedu/root-website --public --source=. --remote=origin --push
```

- [ ] **Step 2: Initialize AWS Amplify App**

Run this using the `class` profile to connect Amplify directly to the GitHub repo. We will configure it to use the `main` branch.

```bash
aws --profile class amplify create-app \
  --name "classrootsedu-root-website" \
  --repository "https://github.com/classrootsedu/root-website" \
  --platform "WEB" \
  --build-spec "version: 1\nfrontend:\n  phases:\n    preBuild:\n      commands:\n        - npm ci\n    build:\n      commands:\n        - npm run build\n  artifacts:\n    baseDirectory: build\n    files:\n      - '**/*'\n  cache:\n    paths:\n      - node_modules/**/*"
```
*Note: This command will output an `appId`. Copy it for the next steps.*

- [ ] **Step 3: Connect the Branch to Amplify**

Replace `<APP_ID>` with the ID from Step 2.
```bash
aws --profile class amplify create-branch \
  --app-id <APP_ID> \
  --branch-name main \
  --enable-auto-build
```

- [ ] **Step 4: Start Initial Deployment Job**

Replace `<APP_ID>` with the ID from Step 2.
```bash
aws --profile class amplify start-job \
  --app-id <APP_ID> \
  --branch-name main \
  --job-type RELEASE
```

- [ ] **Step 5: Map Custom Domain (classrootsedu.com)**

Replace `<APP_ID>` with the ID from Step 2. This links `classrootsedu.com` and `www.classrootsedu.com` to the Amplify app. Amplify automatically provisions the SSL cert and adds the Alias records to your Route53 zone without disturbing existing MX/TXT records.

```bash
aws --profile class amplify create-domain-association \
  --app-id <APP_ID> \
  --domain-name "classrootsedu.com" \
  --sub-domain-settings "[{\"prefix\":\"\",\"branchName\":\"main\"},{\"prefix\":\"www\",\"branchName\":\"main\"}]"
```

- [ ] **Step 6: Wait & Verify**

Wait 5-10 minutes for AWS to provision the SSL cert and update Route53. 
Verify by visiting `https://classrootsedu.com` in a browser.
