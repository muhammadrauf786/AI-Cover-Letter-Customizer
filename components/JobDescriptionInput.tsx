"use client";
import React from 'react';
import { Briefcase } from 'lucide-react';

interface JobDescriptionInputProps {
    value: string;
    onChange: (val: string) => void;
}

export default function JobDescriptionInput({ value, onChange }: JobDescriptionInputProps) {
    return (
        <div className="w-full flex flex-col h-[300px] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm font-bold text-slate-700">Target Job Description</h3>
            </div>
            <textarea
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder="Paste the full job description here... Our AI will identify the key requirements and align them with your resume."
                className="flex-1 w-full p-4 resize-none focus:outline-none text-sm text-slate-600 leading-relaxed custom-scrollbar"
                spellCheck={false}
            />
        </div>
    );
}
