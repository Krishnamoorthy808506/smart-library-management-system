import React, { useState } from 'react';
import { AuditReport, ReadmeGenRequest } from '../types';
import { FileText, Copy, Check, Download, Sparkles, UserCheck, School, BookOpen } from 'lucide-react';

interface ReadmeGeneratorProps {
  report: AuditReport | null;
  projectName: string;
}

export const ReadmeGenerator: React.FC<ReadmeGeneratorProps> = ({ report, projectName }) => {
  const [studentName, setStudentName] = useState('K. Krishnamoorthy');
  const [rollNo, setRollNo] = useState('712320104001');
  const [department, setDepartment] = useState('Computer Science & Engineering (CSE)');
  const [guideName, setGuideName] = useState('Dr. A. Rajesh, M.E., Ph.D.');
  const [collegeName, setCollegeName] = useState('Government College of Engineering / Anna University Campus');
  const [description, setDescription] = useState(
    'A high-performance software auditing and security inspection system powered by AI static analysis, cyclomatic complexity profiling, and automated UML architecture extraction for CSE engineering projects.'
  );

  const [techStackInput, setTechStackInput] = useState('React, TypeScript, Express.js, Node.js, Gemini 3.6 Flash, Tailwind CSS, Recharts');
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [viewTab, setViewTab] = useState<'preview' | 'raw'>('preview');

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const techStack = techStackInput.split(',').map(s => s.trim()).filter(Boolean);
      const res = await fetch('/api/readme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectName: projectName || 'DevPulse AI Code Audit Platform',
          studentName,
          rollNo,
          department,
          guideName,
          collegeName,
          description,
          techStack,
          report
        })
      });

      const data = await res.json();
      if (data.markdown) {
        setGeneratedMarkdown(data.markdown);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>IEEE Academic Format Generator</span>
            </div>
            <h1 className="text-xl font-bold text-white">
              Academic Thesis README.md Documentation Generator
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Generate a complete, submission-ready GitHub README file structured for CSE final year university evaluation.
            </p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg transition-all disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <span>Generating README...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate README.md</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Details Input Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
          Academic & Student Metadata
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-slate-400 mb-1 font-medium">Student Name</label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-medium">Roll / Register Number</label>
            <input
              type="text"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-medium">Department</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-medium">Project Guide Name</label>
            <input
              type="text"
              value={guideName}
              onChange={(e) => setGuideName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-slate-400 mb-1 font-medium">College / Institution Name</label>
            <input
              type="text"
              value={collegeName}
              onChange={(e) => setCollegeName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="text-xs">
          <label className="block text-slate-400 mb-1 font-medium">Tech Stack (comma-separated)</label>
          <input
            type="text"
            value={techStackInput}
            onChange={(e) => setTechStackInput(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 font-mono focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="text-xs">
          <label className="block text-slate-400 mb-1 font-medium">Project Abstract & Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Generated Markdown Output */}
      {generatedMarkdown && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewTab('preview')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  viewTab === 'preview' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                Formatted Markdown
              </button>
              <button
                onClick={() => setViewTab('raw')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  viewTab === 'raw' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                Raw Source
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
                <span>{copied ? 'Copied!' : 'Copy Markdown'}</span>
              </button>

              <button
                onClick={handleDownload}
                className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download README.md</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 overflow-x-auto">
            {viewTab === 'raw' ? (
              <pre className="font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                {generatedMarkdown}
              </pre>
            ) : (
              <div className="prose prose-invert max-w-none text-xs leading-relaxed font-sans text-slate-200 whitespace-pre-wrap">
                {generatedMarkdown}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
