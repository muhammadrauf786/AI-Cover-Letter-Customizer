"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill'), { 
    ssr: false,
    loading: () => <div className="h-full flex items-center justify-center text-slate-400">Loading Editor...</div>
});

interface LetterEditorProps {
    value: string;
    onChange: (val: string) => void;
}

export default function LetterEditor({ value, onChange }: LetterEditorProps) {
    const modules = {
        toolbar: [
            ['bold', 'italic', 'underline'],
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            ['clean']
        ],
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden h-full flex flex-col">
            <div className="flex-1 overflow-hidden editor-container">
                <ReactQuill 
                    theme="snow" 
                    value={value} 
                    onChange={onChange}
                    modules={modules}
                    className="h-full flex flex-col"
                />
            </div>
            <style jsx global>{\`
                .editor-container .quill {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }
                .editor-container .ql-toolbar {
                    border: none !important;
                    border-bottom: 1px solid #e2e8f0 !important;
                    background: #f8fafc;
                }
                .editor-container .ql-container {
                    border: none !important;
                    flex: 1;
                    overflow-y: auto;
                    font-size: 15px;
                    font-family: inherit;
                    line-height: 1.6;
                }
                .editor-container .ql-editor {
                    padding: 2.5rem;
                }
            \`}</style>
        </div>
    );
}
