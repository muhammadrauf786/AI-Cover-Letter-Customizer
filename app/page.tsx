"use client";
import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import JobDescriptionInput from '@/components/JobDescriptionInput';
import LetterEditor from '@/components/LetterEditor';
import { PenLine, Loader2, Sparkles, Download, Copy, Check } from 'lucide-react';

export default function Home() {
    const [file, setFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState("");
    const [letterContent, setLetterContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        if (!file || !jobDescription.trim()) {
            alert("Please provide both a Resume PDF and a Job Description.");
            return;
        }

        setLoading(true);
        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jobDescription', jobDescription);

        try {
            const res = await fetch("/api/generate-letter", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            
            if (data.html) {
                setLetterContent(data.html);
            } else {
                alert(data.error || "Failed to generate cover letter.");
            }
        } catch (error) {
            console.error(error);
            alert("Error communicating with AI.");
        }
        setLoading(false);
    };

    const handleCopy = () => {
        // Create a temporary element to extract clean text from HTML
        const temp = document.createElement('div');
        temp.innerHTML = letterContent;
        navigator.clipboard.writeText(temp.innerText || temp.textContent || "");
        
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <main className="min-h-screen bg-[#f8fafc] py-12 px-4 md:px-8 font-sans flex flex-col h-screen overflow-hidden">
            <div className="max-w-[1600px] w-full mx-auto flex flex-col h-full gap-8">
                
                <header className="flex justify-between items-end shrink-0">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
                                <PenLine className="w-6 h-6" />
                            </div>
                            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Cover Letter AI</h1>
                        </div>
                        <p className="text-slate-500 font-medium">Align your achievements with their requirements.</p>
                    </div>

                    <button 
                        onClick={handleGenerate}
                        disabled={loading || !file || !jobDescription.trim()}
                        className="px-8 py-3.5 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-xl disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                        {loading ? 'Analyzing & Writing...' : 'Generate Cover Letter'}
                    </button>
                </header>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
                    
                    {/* Left Column: Inputs */}
                    <div className="lg:col-span-4 flex flex-col gap-6 h-full overflow-y-auto custom-scrollbar pr-2">
                        <FileUpload file={file} setFile={setFile} />
                        <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
                    </div>

                    {/* Right Column: Editor */}
                    <div className="lg:col-span-8 h-full flex flex-col">
                        <div className="flex justify-end mb-3 gap-4 shrink-0">
                            <button 
                                onClick={handleCopy}
                                disabled={!letterContent}
                                className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors disabled:opacity-30"
                            >
                                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                                {copied ? 'Copied Text!' : 'Copy Text'}
                            </button>
                            <button 
                                onClick={() => window.print()}
                                disabled={!letterContent}
                                className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors disabled:opacity-30 print:hidden"
                            >
                                <Download className="w-4 h-4" /> Print / Save PDF
                            </button>
                        </div>
                        <div className="flex-1 min-h-0 print-container">
                            <LetterEditor value={letterContent} onChange={setLetterContent} />
                        </div>
                    </div>

                </div>

            </div>

            {/* Print Styles */}
            <style jsx global>{\`
                @media print {
                    body * { visibility: hidden; }
                    .print-container, .print-container * { visibility: visible; }
                    .print-container { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
                    .ql-toolbar { display: none !important; }
                    .ql-container { border: none !important; }
                }
            \`}</style>
        </main>
    );
}
