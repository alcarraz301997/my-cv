# Harvard CV Builder

Build an ATS-friendly Harvard-format CV PDF in your browser and append your certificates (PDF, PNG, JPG) right after the CV pages — 100% client-side with zero backend uploads.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, edit any CV section, optionally upload certificates, and click **Download Full PDF**.

## Features

| Capability | Details |
| :--- | :--- |
| **Selectable Harvard PDF** | Built with `@react-pdf/renderer` using standard PDF fonts (`Times-Roman` / `Helvetica`) so text remains 100% selectable and ATS-readable. |
| **Full section editor** | Edit Contact, optional Summary, Education, Experience, Projects & Leadership, Certifications, and Skills & Languages; add, reorder, or hide sections. |
| **Certificate merger** | Upload `.pdf`, `.png`, or `.jpg`/`.jpeg` certificates via `pdf-lib`, reorder them, and append them after the last CV page (with automatic landscape sizing for wide images). |
| **Bilingual (EN / ES)** | Switch both UI labels and Harvard CV section headings between English and Spanish in one click. |
| **Local persistence** | Auto-saves CV text fields in `localStorage` and supports JSON backup export/import. Uploaded certificate binaries stay strictly in browser memory. |

## Project structure

```text
src/
├── App.tsx                     # Workspace layout, JSON export/import, download triggers
├── components/
│   ├── BulletListEditor.tsx    # Reusable action-bullet list editor
│   ├── CertificateUploader.tsx # Drag-and-drop PDF/PNG/JPG uploader & reorder list
│   ├── CvFormEditor.tsx        # Collapsible Harvard CV section editors
│   ├── EntryControls.tsx       # Move up/down and delete item controls
│   ├── PdfPreviewPane.tsx      # Debounced live merged PDF preview + page counts
│   └── SectionCard.tsx         # Collapsible card with section visibility toggle
├── constants/
│   ├── i18n.ts                 # English and Spanish UI & PDF section labels
│   └── sampleCv.ts             # Empty template and sample Harvard CVs
├── pdf/
│   ├── HarvardCvDocument.tsx   # Classic Harvard CV document layout
│   └── pdfService.ts           # PDF rendering, file validation, and pdf-lib merging
├── types/cv.ts                 # TypeScript models for CV data and attachments
└── utils/
    ├── cvFormatting.ts         # Contact formatting, date ranges, ordering, filenames
    └── storage.ts              # Safe localStorage and JSON backup normalization
```

## Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build production bundle |
| `npm test` | Run Vitest unit and component suite (`15` tests) |

## Deploy on Dokploy (Docker Compose)

1. In Dokploy, go to your project and create a **Compose** service connected to `alcarraz301997/my-cv` on branch `main`.
2. Set **Compose Path** to `./docker-compose.yml`.
3. Deploy the service (the multi-stage `Dockerfile` builds the Vite bundle and serves it via Nginx on port `80` attached to `dokploy-network`).
4. In the **Domains** tab, attach your domain and set target port **`80`**.
