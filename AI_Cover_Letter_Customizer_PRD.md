# Product Requirements Document (PRD)

**Project Title:** AI Cover Letter Customizer
**Category:** React/Next.js - Web Applications
**Target Audience:** Job Seekers.

## 1. Executive Summary & Objective
Sending the same generic cover letter is ineffective. The "AI Cover Letter Customizer" lets a user upload their "Master Resume" (PDF) and paste a specific Job Description. The Next.js app extracts the text, aligns the user's past experience with the specific job requirements, and generates a highly customized, ATS-friendly cover letter in a WYSIWYG editor.

## 2. Core Features & Capabilities
- **PDF Parsing:** Uses `pdf-parse` on the Next.js server side to extract text from the uploaded resume.
- **Contextual Alignment:** The LLM is prompted to explicitly mention 3 keywords from the Job Description and tie them to 3 achievements from the Resume.
- **Export to PDF/Word:** Allows the user to download the final edited cover letter natively from the browser.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Document Generation SaaS.
- **Dependencies:** `pdf-parse`, `openai`, `react-quill`.

### 3.1 Required Directory Structure
```text
AI_Cover_Letter_Customizer/
├── AI_Cover_Letter_Customizer_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/generate-letter/route.ts
├── components/
│   ├── FileUpload.tsx
│   ├── JobDescriptionInput.tsx
│   └── LetterEditor.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Career Productivity SaaS" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init AI Cover Letter Customizer`.
  - **Commit 2:** Message: `Add server-side PDF parsing and frontend WYSIWYG editor`.
  - **Commit 3:** Message: `Integrate LLM contextual alignment and generation`.

## 5. Security & Edge Cases
- **Vercel Serverless Limits:** The `pdf-parse` library relies on a compiled binary that can sometimes exceed the 50MB limit of Vercel Serverless Functions, or fail to execute on AWS Lambda. The developer must ensure the parsing logic is lightweight or use a dedicated third-party API (like PDF.co) if deploying to a strict serverless environment.
