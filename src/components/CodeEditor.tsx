import React, { useState } from 'react';
import { ProgrammingLanguage, ProjectTemplate } from '../types';
import { SAMPLE_PROJECTS } from '../data/sampleProjects';
import { Play, Upload, Code2, Sparkles, Layers, FileCode, CheckCircle2 } from 'lucide-react';

interface CodeEditorProps {
  code: string;
  setCode: (code: string) => void;
  language: ProgrammingLanguage;
  setLanguage: (lang: ProgrammingLanguage) => void;
  projectName: string;
  setProjectName: (name: string) => void;
  onRunAudit: () => void;
  isLoading: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  setCode,
  language,
  setLanguage,
  projectName,
  setProjectName,
  onRunAudit,
  isLoading
}) => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');
  const [fileLoadSuccess, setFileLoadSuccess] = useState<string | null>(null);

  const handleSelectTemplate = (template: ProjectTemplate) => {
    setSelectedTemplateId(template.id);
    setProjectName(template.name);
    setLanguage(template.language);
    setCode(template.code);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setCode(content);
      setProjectName(file.name.replace(/\.[^/.]+$/, ""));
      
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (ext === 'py') setLanguage('python');
      else if (ext === 'java') setLanguage('java');
      else if (ext === 'cpp' || ext === 'c') setLanguage('cpp');
      else if (ext === 'sql') setLanguage('sql');
      else if (ext === 'js') setLanguage('javascript');
      else setLanguage('typescript');

      setFileLoadSuccess(`Loaded ${file.name} successfully!`);
      setTimeout(() => setFileLoadSuccess(null), 3000);
    };
    reader.readAsText(file);
  };

  const lineCount = code.split('\n').length;

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Control Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -z-0 pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Step 1: Input Source Code or Select CSE Project</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Source Code & CSE Project Inspector
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Paste your engineering project code, upload project files, or select from 5 pre-built CSE final year project templates to run real-time security scanning and architecture diagram extraction.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <label className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 transition-all cursor-pointer">
              <Upload className="w-4 h-4 text-indigo-400" />
              <span>Upload Project File</span>
              <input type="file" onChange={handleFileUpload} accept=".ts,.js,.py,.java,.cpp,.sql,.json" className="hidden" />
            </label>

            <button
              id="btn-run-audit"
              onClick={onRunAudit}
              disabled={isLoading || !code.trim()}
              className="flex items-center space-x-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Auditing Code...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Run Audit & Generate UML</span>
                </>
              )}
            </button>
          </div>
        </div>

        {fileLoadSuccess && (
          <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{fileLoadSuccess}</span>
          </div>
        )}
      </div>

      {/* Preset CSE Templates Selector */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center space-x-2 mb-3">
          <Layers className="w-4 h-4 text-indigo-400" />
          <h2 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Quick Load CSE Final Year Sample Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {SAMPLE_PROJECTS.map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => handleSelectTemplate(tpl)}
              className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between ${
                selectedTemplateId === tpl.id
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md'
                  : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-800/60 text-slate-300'
              }`}
            >
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-indigo-300 border border-slate-700 inline-block mb-1">
                  {tpl.language}
                </span>
                <h3 className="text-xs font-bold line-clamp-1">{tpl.name}</h3>
              </div>
              <p className="text-[11px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                {tpl.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Code Editor Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        
        {/* Editor Toolbar */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4 flex-1 min-w-[280px]">
            <div className="flex items-center space-x-2">
              <FileCode className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Project Title:</span>
            </div>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g., Distributed Microservice Gateway & JWT Auth System"
              className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 flex-1 font-medium"
            />
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-slate-400">Language:</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as ProgrammingLanguage)}
                className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg px-3 py-1.5 font-mono focus:outline-none focus:border-indigo-500"
              >
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
                <option value="sql">SQL</option>
                <option value="javascript">JavaScript</option>
              </select>
            </div>

            <div className="text-xs text-slate-500 font-mono px-2 py-1 bg-slate-900 rounded border border-slate-800">
              {lineCount} lines | {code.length} chars
            </div>
          </div>
        </div>

        {/* Text Area Code Editor */}
        <div className="relative font-mono text-xs flex bg-slate-950 text-slate-200 min-h-[420px]">
          
          {/* Line Numbers Column */}
          <div className="select-none py-4 px-3 text-right text-slate-600 bg-slate-950/80 border-r border-slate-800/80 w-12 flex-shrink-0">
            {Array.from({ length: lineCount }).map((_, i) => (
              <div key={i} className="leading-6">{i + 1}</div>
            ))}
          </div>

          {/* Code Input */}
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`// Paste your source code here or select a template above...\n\nfunction main() {\n  console.log("Hello, CSE Final Year Project!");\n}`}
            spellCheck={false}
            className="w-full p-4 bg-transparent text-slate-100 font-mono text-xs leading-6 resize-y focus:outline-none min-h-[420px] whitespace-pre overflow-x-auto"
          />
        </div>

        {/* Bottom Bar Action */}
        <div className="bg-slate-950/80 px-6 py-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <Code2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>Ready for OWASP Top 10 Security Audit & Complexity Analysis</span>
          </div>

          <button
            onClick={onRunAudit}
            disabled={isLoading || !code.trim()}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center space-x-1 cursor-pointer"
          >
            <span>Run Inspector</span>
            <span>&rarr;</span>
          </button>
        </div>

      </div>

    </div>
  );
};
