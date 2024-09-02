"use client";
import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText, CheckCircle2 } from 'lucide-react';

interface FileUploadProps {
    file: File | null;
    setFile: (file: File | null) => void;
}

export default function FileUpload({ file, setFile }: FileUploadProps) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile && droppedFile.type === "application/pdf") {
            setFile(droppedFile);
        } else {
            alert("Please upload a PDF file.");
        }
    }, [setFile]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) setFile(selectedFile);
    };

    return (
        <div 
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={\`w-full p-6 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center transition-all \${
                isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'
            }\`}
        >
            {file ? (
                <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    </div>
                    <p className="text-sm font-bold text-slate-700 truncate max-w-[200px]">{file.name}</p>
                    <button 
                        onClick={() => setFile(null)}
                        className="text-xs text-rose-500 font-medium hover:underline"
                    >
                        Remove
                    </button>
                </div>
            ) : (
                <>
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center mb-3">
                        <UploadCloud className="w-6 h-6 text-indigo-500" />
                    </div>
                    <p className="text-sm font-bold text-slate-700 mb-1">Master Resume (PDF)</p>
                    <p className="text-xs text-slate-500 mb-4 max-w-[250px]">Drag & drop your resume PDF here to let AI extract your achievements.</p>
                    
                    <label className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-bold rounded-lg cursor-pointer hover:bg-slate-50 transition-colors shadow-sm">
                        Browse PDF
                        <input 
                            type="file" 
                            accept=".pdf" 
                            className="hidden" 
                            onChange={handleChange}
                        />
                    </label>
                </>
            )}
        </div>
    );
}
