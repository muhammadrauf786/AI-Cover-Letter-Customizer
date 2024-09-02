# AI Cover Letter Customizer

A career productivity SaaS application. Stop sending generic cover letters. Upload your master resume PDF, paste the job description, and our AI automatically analyzes both to generate a highly tailored cover letter. It specifically matches keywords from the JD with achievements from your resume to pass ATS screens.

## Features
- **Server-Side PDF Parsing:** Uses `pdf-parse` to extract text from your resume securely on the server.
- **Contextual AI Alignment:** The LLM prompt forces the AI to bridge the gap between what the employer wants and what you have done.
- **WYSIWYG Editing:** Polish the generated cover letter in a rich text editor (`react-quill`).
- **Export:** Save your customized letter to your clipboard or print it directly to PDF.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
