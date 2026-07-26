import React, { useState } from 'react';
import { AuditReport } from '../types';
import { ArchitectureVisualizer } from './ArchitectureVisualizer';
import { AuditDashboard } from './AuditDashboard';
import { ReadmeGenerator } from './ReadmeGenerator';
import { GithubPushGuide } from './GithubPushGuide';
import { VivaAssistant } from './VivaAssistant';
import { Cpu, ShieldAlert, FileText, FolderGit2, Sparkles, Code2 } from 'lucide-react';

interface AcademicSuiteProps {
  report: AuditReport | null;
  projectName: string;
  onRunAudit: () => Promise<void>;
  isLoading: boolean;
}

export const AcademicSuite: React.FC<AcademicSuiteProps> = ({
  report,
  projectName,
  onRunAudit,
  isLoading
}) => {
  const [subTab, setSubTab] = useState<'audit' | 'architecture' | 'readme' | 'github' | 'viva'>('architecture');

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CSE Final Year Project Submission Tools</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            Library Management System - Academic Suite & GitHub Tools
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Generates System Architecture UML Diagrams, OWASP Security Audits, Academic IEEE README.md, GitHub Push Commands, and Viva Voce Q&A.
          </p>
        </div>

        <button
          onClick={onRunAudit}
          disabled={isLoading}
          className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center space-x-2 cursor-pointer whitespace-nowrap"
        >
          <Code2 className="w-4 h-4" />
          <span>{isLoading ? 'Running Audit...' : 'Re-Run System Architecture Audit'}</span>
        </button>
      </div>

      {/* Sub Tab Navigation */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-800 text-xs">
        <button
          onClick={() => setSubTab('architecture')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 cursor-pointer ${
            subTab === 'architecture'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Architecture UML</span>
        </button>

        <button
          onClick={() => setSubTab('audit')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 cursor-pointer ${
            subTab === 'audit'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Quality & Security Audit</span>
        </button>

        <button
          onClick={() => setSubTab('readme')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 cursor-pointer ${
            subTab === 'readme'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Academic README.md</span>
        </button>

        <button
          onClick={() => setSubTab('github')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 cursor-pointer ${
            subTab === 'github'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <FolderGit2 className="w-4 h-4" />
          <span>GitHub Push Guide</span>
        </button>

        <button
          onClick={() => setSubTab('viva')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 cursor-pointer ${
            subTab === 'viva'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Viva Voce Assistant</span>
        </button>
      </div>

      {/* Sub Tab Views */}
      {subTab === 'architecture' && (
        <ArchitectureVisualizer
          architecture={report?.architecture}
          projectName={projectName}
        />
      )}

      {subTab === 'audit' && (
        <AuditDashboard
          report={report}
          onNavigateToArchitecture={() => setSubTab('architecture')}
          onNavigateToReadme={() => setSubTab('readme')}
        />
      )}

      {subTab === 'readme' && (
        <ReadmeGenerator
          report={report}
          projectName={projectName}
        />
      )}

      {subTab === 'github' && (
        <GithubPushGuide
          projectName={projectName}
        />
      )}

      {subTab === 'viva' && (
        <VivaAssistant
          report={report}
          code={`// Smart Library Management System Backend Code\n// Express.js REST API for Books, Members, and Circulation\napp.get('/api/books', ...);\napp.post('/api/transactions/issue', ...);`}
          language="typescript"
        />
      )}

    </div>
  );
};
