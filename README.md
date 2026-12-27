# AI Cover Letter Customizer: Resume Plus Job Description Sketch

Cover letter generator sketch for Next.js: upload a resume PDF, paste a job description, get a tailored letter draft in a rich text editor.

Full write-up: https://muhammadrauf.com/ai-cover-letter-generator-resume-job-description/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, the model, and PDF parsing were not run. There are no tests.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the path alias, lockfile, or tests, and the route and components contain escaped template literals. Treat this as component sketch material to copy into a real Next.js application.

When no model key is configured, the server returns a fixed placeholder letter with bracketed Keyword, Achievement, and Your Name fields, and the interface shows it with no sample label. Copy and print work on it. Do not send placeholder output.

The prompt asks for exactly three job keywords tied to three resume achievements under 350 words, with no invented experience. Nothing verifies the reply: keyword count, achievement truth, word count, placeholder scan, and HTML sanitisation are all absent, and there is no requirement to achievement map or gap flagging. ATS friendly is not checked anywhere.

Upload guards are thin: empty or scanned PDF text is never detected, no server side file type, size, or page limits, and the browse picker skips the type check that drag and drop performs. Resume and posting are sent whole to an external model with no truncation warning, token budget, privacy notice, or redaction. The generation route is open: no authentication, rate limit, or usage metering, and provider errors return their raw message to the client.

The editor is the strongest part: dynamically loaded rich text editing, sensible two column layout, disabled generate state, loading indicator. Export is thinner: copy shows Copied without waiting for clipboard success, print uses a visibility stylesheet, and the Word export from the requirements document does not exist. No tone or length controls, saved applications, or version history.

## What exists

- Resume PDF dropzone with drag and drop type check
- Job description textarea component
- Rich text letter editor wrapper with basic toolbar
- Page composition with generate, copy, and print actions
- Generation route: PDF text extraction, three keyword prompt, placeholder fallback

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Cover-Letter-Customizer.git
cd AI-Cover-Letter-Customizer
npm install
npm run dev
```

The documented start will fail as committed. Copy the components and route into a real Next.js application first, add the shell and styling pipeline, label sample output, and validate model replies before display.

## Build order

1. Runnable shell or honest sketch label: layout, styles, Tailwind and PostCSS config, TypeScript alias, lockfile, fixed template literals.
2. Label or block placeholder output, disable copy and print for samples.
3. Validate replies: sanitised HTML, placeholder scan, word count, three mappings checked against posting and resume.
4. Evidence map and gap flagging in the interface.
5. Upload guards: PDF type, size, pages, empty text detection.
6. Route and privacy protection: authentication, rate limits, token budget, privacy notice, generic client errors.
7. Export and history: confirmed copy, clean print, Word download, tone controls, saved applications.

## Testing

Needed coverage: scanned PDF, oversized file, posting with injected instructions, placeholder model reply, clipboard denial, missing model key.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- Unlabelled placeholder letter when no model key is set
- Keyword and achievement matching unverified, no gap flagging
- Open generation route, full resume to external model, no privacy notice
- Thin upload guards, empty PDF text undetected
- Copy confirmation unreliable, no Word export, no saved history

## Contributing

See CONTRIBUTING.md. Synthetic resumes only, never real candidate data.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
