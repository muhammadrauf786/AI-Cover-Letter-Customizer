import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import pdfParse from 'pdf-parse';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const resumeFile = formData.get('resume') as File | null;
        const jobDescription = formData.get('jobDescription') as string;

        if (!resumeFile || !jobDescription) {
            return NextResponse.json({ error: 'Resume PDF and Job Description are required.' }, { status: 400 });
        }

        // Parse PDF
        const arrayBuffer = await resumeFile.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        
        let resumeText = '';
        try {
            const pdfData = await pdfParse(buffer);
            resumeText = pdfData.text;
        } catch (err) {
            return NextResponse.json({ error: 'Failed to parse PDF. Please ensure it is a valid text-based PDF.' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return NextResponse.json({
                html: "<p>Dear Hiring Manager,</p><p>I am writing to express my interest in the position described in your job posting. As you can see from my resume, I have extensive experience that aligns with this role.</p><p>Specifically, your requirement for <strong>[Keyword 1]</strong> matches my experience doing <strong>[Achievement 1]</strong>. Furthermore, I noticed you are looking for someone skilled in <strong>[Keyword 2]</strong>, which I utilized heavily when I accomplished <strong>[Achievement 2]</strong>.</p><p>I would love to bring my expertise in <strong>[Keyword 3]</strong> to your team.</p><p>Sincerely,<br/>[Your Name]</p>"
            });
        }

        const systemPrompt = \`You are an expert career coach and executive resume writer.
        You will receive a candidate's RESUME and a TARGET JOB DESCRIPTION.
        
        Write a highly professional, concise, and compelling cover letter.
        
        CRITICAL INSTRUCTIONS:
        1. Identify exactly 3 key requirements/keywords from the Job Description.
        2. Explicitly tie those 3 keywords to 3 specific achievements found in the candidate's Resume.
        3. Do not invent experience or lie. If there is no exact match, focus on transferable skills.
        4. Format the output as clean HTML suitable for a WYSIWYG editor (use <p>, <strong>, <br/>). Do not use markdown blocks (\`\`\`).
        5. Keep it under 350 words.\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-16k', // Using 16k to ensure large resumes fit
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: \`RESUME:\\n\${resumeText}\\n\\n---\\n\\nJOB DESCRIPTION:\\n\${jobDescription}\` }
            ],
            temperature: 0.7,
        });

        let html = response.choices[0].message.content || '';
        if (html.startsWith('\`\`\`')) {
            html = html.replace(/\`\`\`[a-z]*\\n/g, '').replace(/\\n\`\`\`/g, '');
        }

        return NextResponse.json({ html });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
