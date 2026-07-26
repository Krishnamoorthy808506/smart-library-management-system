import React from 'react';
import { X, CheckCircle2, FolderGit2, Terminal, Sparkles, BookOpen } from 'lucide-react';

interface TamilGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSampleAndAudit: () => void;
}

export const TamilGuideModal: React.FC<TamilGuideModalProps> = ({
  isOpen,
  onClose,
  onSelectSampleAndAudit
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CSE Final Year Project Execution Guide</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            Complete GitHub Push & Execution Instructions (English)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            B.E CSE Final Year Project - Step-by-Step Walkthrough
          </p>
        </div>

        {/* Instructions Body */}
        <div className="space-y-4 text-xs text-slate-300">
          
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <h3 className="font-bold text-emerald-400 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Step 1: Prepare Project in AI Studio (15 Mins)</span>
            </h3>
            <p className="leading-relaxed text-slate-300 pl-6">
              1. In the <strong>"Source Code"</strong> tab, select your preferred project template or review the active Smart Library codebase.<br />
              2. Click <strong>"Run Audit & Generate UML"</strong>. The system will calculate Security Metrics, Radar Charts, OWASP Scans, and Architecture UML Diagrams automatically.
            </p>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <h3 className="font-bold text-emerald-400 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Step 2: Generate Academic README.md & Viva Docs (15 Mins)</span>
            </h3>
            <p className="leading-relaxed text-slate-300 pl-6">
              1. Go to the <strong>"Academic README"</strong> tab and fill in your Name, Register Number, Department, Guide Name, and College Name.<br />
              2. Click <strong>"Generate README.md"</strong> and then click <strong>"Download README.md"</strong>.
            </p>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <h3 className="font-bold text-emerald-400 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Step 3: Push Project to GitHub (20 Mins)</span>
            </h3>
            <p className="leading-relaxed text-slate-300 pl-6">
              1. Go to <strong className="text-white">github.com</strong> and create a new public or private repository.<br />
              2. Export the project from AI Studio as a <strong>ZIP archive</strong>.<br />
              3. Open your terminal in the unzipped folder and run these standard Git commands:
            </p>
            <pre className="p-3 bg-slate-900 rounded border border-slate-800 font-mono text-[11px] text-emerald-400 mt-2">
git init{"\n"}
git add .{"\n"}
git commit -m "feat: Initial commit CSE Final Year Smart Library System"{"\n"}
git branch -M main{"\n"}
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git{"\n"}
git push -u origin main
            </pre>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex items-center justify-between border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              onSelectSampleAndAudit();
            }}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg transition-all cursor-pointer flex items-center space-x-2"
          >
            <span>Start Quick Audit Now</span>
            <span>&rarr;</span>
          </button>
        </div>

      </div>
    </div>
  );
};
