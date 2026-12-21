# AegisScope – Vulnerability Assessment and Penetration Testing (VAPT)

A static educational web application dedicated to **Vulnerability Assessment and Penetration Testing (VAPT)**. Designed for cybersecurity students, ethical hackers, security engineers, and organizations seeking structured guidance on security assessment workflows, essential tooling, common vulnerabilities, authorized lab practice, ethical disclosure, and regulatory compliance.

## Key Sections & Features

- **Home & Overview**: Introduces VAPT and how discovery and controlled validation work together.
- **About VAPT**: Explains Vulnerability Assessment vs. Penetration Testing with a side-by-side comparison table.
- **VAPT Tools**: Searchable, category-filterable, expandable cards covering **Kali Linux**, **Nmap**, **Burp Suite**, **Tenable Nessus**, and **Metasploit Framework** with authorized lab examples.
- **7-Step VAPT Methodology**: Interactive phase explorer covering Planning & Authorization, Information Gathering, Vulnerability Identification, Controlled Security Testing, Risk Assessment, Reporting & Remediation, and Retesting & Verification.
- **Common Vulnerabilities**: Searchable and filterable guide covering SQL Injection, Cross-Site Scripting (XSS), Broken Authentication, Security Misconfiguration, Insecure Access Control, and Outdated Software with vulnerable vs. recommended code patterns.
- **Practical Learning & Ethical Hacking**: Safe sandboxed lab walkthroughs, applied case studies, legal authorization principles, and responsible disclosure guidelines.
- **Compliance & FAQ**: Explains VAPT alignment with **ISO/IEC 27001**, **PCI DSS v4.0**, **GDPR**, and **NIST SP 800-115 / CSF**, plus an interactive FAQ accordion.
- **Contact Form**: Client-side validated inquiry form with authorization confirmation and zero backend dependencies.

## Tech Stack

- **React 19 + TypeScript**
- **Vite** (configured with `base: './'` for static hosting and GitHub Pages compatibility)
- **Tailwind CSS v4**
- **Lucide React** icons & **Motion** animations

## Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

   The compiled static site is generated in the `dist/` directory.

## Deploying to GitHub Pages

This project requires no backend servers, databases, or paid APIs. You can publish the static build directly to GitHub Pages:

### Option A: Automated GitHub Actions Deployment

1. Push this repository to GitHub (`main` branch).
2. In your GitHub repository, open **Settings → Pages** and under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Create `.github/workflows/deploy.yml` with the following workflow:

   ```yaml
   name: Deploy VAPT Site to GitHub Pages

   on:
     push:
       branches: [main]

   permissions:
     contents: read
     pages: write
     id-token: write

   jobs:
     build-and-deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - name: Checkout
           uses: actions/checkout@v4
         - name: Setup Node.js
           uses: actions/setup-node@v4
           with:
             node-version: 20
             cache: npm
         - name: Install dependencies
           run: npm ci
         - name: Build static site
           run: npm run build
         - name: Upload artifact
           uses: actions/upload-pages-artifact@v3
           with:
             path: ./dist
         - name: Deploy to GitHub Pages
           id: deployment
           uses: actions/deploy-pages@v4
   ```

### Option B: Manual `gh-pages` Branch Deployment

1. Run `npm run build` to generate `dist/`.
2. Publish the `dist/` directory to a `gh-pages` branch using `npx gh-pages -d dist`.

## Ethical Testing Disclaimer

All commands, workflows, and examples provided on this platform are strictly for educational use in isolated virtual laboratories or on systems where explicit written authorization has been granted by the asset owner.
