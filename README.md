# BetterButuan

An independent, community-maintained digital transparency and public services portal for **Butuan City** (Agusan del Norte, Caraga — Region XIII), built following the [BetterGov.ph Better LGU Portal Guide](https://lgu.bettergov.ph/guide) and the [Better Local Gov](https://github.com/iyanski/betterlocalgov) starter kit (`@bettergov/kapwa`).

> **Disclaimer:** BetterButuan is a volunteer-driven civic transparency portal independent of the official City Government of Butuan website ([butuan.gov.ph](https://www.butuan.gov.ph)). All original content is public domain.

## What’s Included

- **Officials & Departments (`/officials`)** — 2025–2028 City Mayor, Vice Mayor, Lone District Representative, 17th Sangguniang Panlungsod councilors, ex-officio members, and searchable City Hall departments.
- **Budget & Fiscal Transparency (`/budget`)** — FY 2026 annual budget overview (₱10.27B), mandatory 20% Development Fund & 5% LDRRMF rules, and direct links to Butuan City financial reports, COA Annual Audit Reports, DBM Open Data, DILG Full Disclosure Policy, PhilGEPS, and BetterGov.ph Budget Explorer.
- **Public Projects (`/projects`)** — Filterable tracker of local & DPWH Region XIII / Butuan City DEO convergence projects (Lower Agusan flood control, urban drainage, road concreting, Butuan Medical Center expansion, heritage school restorations).
- **Ordinances & Local Codes (`/ordinances`)** — Filterable index of 17th SP ordinances and codified city laws linked directly to [sp.butuan.gov.ph](https://sp.butuan.gov.ph).
- **86 Barangays Directory (`/barangays`)** — Complete searchable list of all 86 Butuan City barangays (27 Poblacion Brgys. 1–27 + 59 Non-Poblacion barangays).
- **Emergency Hotlines & City Contacts (`/contacts`)** — Verified 24/7 CDRRMD, BFP Fire (`160`), PNP BCPO Stations 1–5, and City Hall contacts.
- **Citizen Services (`/services`)** — Localized Butuan City guides for business permits (BPLD & BIR RDO No. 103), Langihan Public Market stalls, healthcare (CHO & Butuan Medical Center), education, and solid waste management (CENRD).
- **Multilingual Support** — English, Bisaya (Cebuano), and Filipino/Tagalog navigation.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploying & Registering on BetterLGU Directory

1. **Create a public GitHub repo** named `betterbutuan` and push this codebase:
   ```bash
   git remote set-url origin https://github.com/<your-username>/betterbutuan.git
   git push -u origin main
   ```
2. **Deploy for free** on **Vercel** (recommended — `vercel.json` is preconfigured), **Netlify**, or **GitHub Pages**.
3. **Adopt Butuan City in the BetterLGU Directory:**
   Butuan City is currently listed in [jmacj/better-lgu-directory](https://github.com/jmacj/better-lgu-directory) as `🔵 Planned` (`⚠️ Stale`, `🤝 Open for Adoption`). Open a Pull Request updating the existing Butuan City row (do not add a duplicate row!) with your live URL, GitHub repository, status (`🟡 Work in Progress` or `🟢 Active`), and your GitHub handle.
