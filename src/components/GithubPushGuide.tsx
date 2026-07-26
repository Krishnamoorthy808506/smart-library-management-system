import React, { useState } from 'react';
import { FolderGit2, Terminal, Check, Copy, Download, Sparkles, ExternalLink, ShieldCheck, GitPullRequest } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GithubPushGuideProps {
  projectName: string;
}

export const GithubPushGuide: React.FC<GithubPushGuideProps> = ({ projectName }) => {
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  const safeRepoName = (projectName || 'cse-final-year-project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const gitSteps = [
    {
      step: 1,
      title: "Initialize Local Git Repository",
      cmd: `git init`,
      description: "Initialize git version control inside your downloaded project folder."
    },
    {
      step: 2,
      title: "Stage All Project Source Files",
      cmd: `git add .`,
      description: "Stage all source code, dependencies, package.json, and configuration files."
    },
    {
      step: 3,
      title: "Create Initial Commit",
      cmd: `git commit -m "feat: Initial commit for CSE Final Year Project - DevPulse AI"`,
      description: "Save initial project snapshot."
    },
    {
      step: 4,
      title: "Set Default Branch to main",
      cmd: `git branch -M main`,
      description: "Ensure main branch naming matches standard GitHub conventions."
    },
    {
      step: 5,
      title: "Link GitHub Remote Repository",
      cmd: `git remote add origin https://github.com/YOUR_GITHUB_USERNAME/${safeRepoName}.git`,
      description: "Replace YOUR_GITHUB_USERNAME with your GitHub profile username."
    },
    {
      step: 6,
      title: "Push Code to GitHub",
      cmd: `git push -u origin main`,
      description: "Upload code to GitHub. You are now live on GitHub!"
    }
  ];

  const handleCopy = (text: string, stepNum: number) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(stepNum);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  const handleTriggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const githubCiYaml = `name: CSE Project Build & Audit Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Set up Node.js 20.x
      uses: actions/setup-node@v3
      with:
        node-version: 20.x
    - name: Install Dependencies
      run: npm ci
    - name: Run TypeScript Verification & Build
      run: npm run build
`;

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Complete GitHub Push Workflow (1-2 Hours Target)</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              GitHub Repository Creation & Push Guide
            </h1>
            <p className="text-slate-300 text-xs mt-1 max-w-2xl leading-relaxed">
              Follow this step-by-step guide to export your code, create a new GitHub repository, and push your CSE final year project to GitHub within minutes!
            </p>
          </div>

          <button
            onClick={handleTriggerConfetti}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ready to Push to GitHub!</span>
          </button>
        </div>
      </div>

      {/* English Instructions Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-bold text-white">
            Quick GitHub Deployment Guide (10 Minutes)
          </h3>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans space-y-2">
          <p className="font-semibold text-emerald-400">
            Your B.E CSE Final Year Project is ready! Push to GitHub in 5 simple steps:
          </p>
          <ol className="list-decimal list-inside space-y-1.5 text-slate-300 pl-2">
            <li>Go to <strong className="text-white">github.com</strong> and create a new repository (e.g. <code className="text-indigo-300 bg-slate-900 px-1 py-0.5 rounded">{safeRepoName}</code>).</li>
            <li>In AI Studio, click the top-right export menu and choose <strong className="text-white">Export to ZIP / Export to GitHub</strong> to download the full project source.</li>
            <li>Extract the ZIP archive and open your Terminal or Command Prompt inside the project directory.</li>
            <li>Copy and execute the 6 standard Git commands listed below.</li>
            <li>Your CSE Final Year Project will be live and ready for academic submission on GitHub!</li>
          </ol>
        </div>
      </div>

      {/* Interactive Git Terminal Commands */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white">Sequential Terminal Commands</h3>
          </div>
          <span className="text-xs text-slate-400">Copy & Run in Terminal</span>
        </div>

        <div className="space-y-3">
          {gitSteps.map((s) => (
            <div key={s.step} className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-700 transition-all">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center text-[10px] font-bold">
                    {s.step}
                  </span>
                  <span className="text-xs font-bold text-white">{s.title}</span>
                </div>
                <p className="text-[11px] text-slate-400 pl-7">{s.description}</p>
                <code className="text-xs font-mono text-emerald-400 block pl-7 pt-1">
                  {s.cmd}
                </code>
              </div>

              <button
                onClick={() => handleCopy(s.cmd, s.step)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-all cursor-pointer self-start sm:self-center"
              >
                {copiedStep === s.step ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
                <span>{copiedStep === s.step ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* GitHub Actions CI/CD Workflow Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <GitPullRequest className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white">Bonus: GitHub Actions CI/CD Workflow</h3>
              <p className="text-xs text-slate-400">Save as <code className="text-indigo-300">.github/workflows/deploy.yml</code> in your repository</p>
            </div>
          </div>

          <button
            onClick={() => handleCopy(githubCiYaml, 99)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-all cursor-pointer"
          >
            {copiedStep === 99 ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedStep === 99 ? 'Copied Workflow' : 'Copy YAML'}</span>
          </button>
        </div>

        <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
          {githubCiYaml}
        </pre>
      </div>

    </div>
  );
};
