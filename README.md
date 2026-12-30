# FileSure – Company Story Dashboard

An interactive company intelligence dashboard that transforms fictional company filing records into a clear, easy-to-understand business story.

## Live Demo

Live Website: https://vercel.com/affan-bd17/filesure-company-story

## Project Overview

FileSure helps users understand a company's history and financial performance by presenting filing records through an interactive dashboard.

The application displays company information, financial trends, important business events, and potential data-quality issues.

## Features

- Company profile and key information.
- Year-by-year company filing timeline.
- Revenue and profit trend visualizations.
- Financial performance indicators.
- Automatic detection of unusual financial changes.
- Identification of duplicate records and inconsistent date formats.
- Detection of missing financial years.
- Responsive layout for desktop and mobile devices.

## Technology Stack

- React
- JavaScript
- Vite
- Recharts
- Lucide React
- CSS

## Data Processing and Quality Checks

The application processes the supplied fictional company filing dataset.

The following checks and transformations are implemented:

1. **Unit normalization:** Converts rupees, lakhs, and crores into a common lakh-based format.
2. **Duplicate detection:** Identifies duplicate filing IDs and excludes duplicate records from financial calculations.
3. **Date normalization:** Handles different date formats.
4. **Revised filings:** Uses revised financial statements for the relevant financial year while retaining filing history.
5. **Missing financial years:** Highlights years with no supplied accounts instead of treating missing values as zero.
6. **Revenue anomalies:** Flags unusually large revenue declines and increases for verification.
7. **Loan chronology:** Flags a potential mismatch when a repayment record appears earlier than the corresponding loan registration record.

Unusual values are flagged for review rather than automatically treated as incorrect.

## Run Locally

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone [YOUR_GITHUB_REPOSITORY_URL]
cd filesure-company-story
npm install
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

## AI Collaboration

AI tools were used during development for planning, implementation guidance, debugging, and iterative improvements.

**AI Conversation Export:** See the `ai-chats` folder in this repository.

Chat Share Link:https://chatgpt.com/share/6b34c9d6-31d4-83e8-b855-49ae7c520eba
https://chatgpt.com/share/6b34ca1a-d458-83ec-939a-ddeda98857cb

## Deployment

The project is deployed using Vercel and connected to the GitHub repository for deployment updates.

---

**Project:** FileSure – Company Story Dashboard  
**Built with:** React and JavaScript