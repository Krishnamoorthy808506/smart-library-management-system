import React from 'react';
import { AuditReport, SecurityVulnerability, CodeSmell } from '../types';
import { ShieldCheck, ShieldAlert, Bug, Gauge, Code, Cpu, AlertTriangle, CheckCircle2, ArrowUpRight, Copy } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

interface AuditDashboardProps {
  report: AuditReport | null;
  onNavigateToArchitecture: () => void;
  onNavigateToReadme: () => void;
}

export const AuditDashboard: React.FC<AuditDashboardProps> = ({
  report,
  onNavigateToArchitecture,
  onNavigateToReadme
}) => {
  if (!report) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center my-8">
        <ShieldAlert className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-200">No Audit Data Generated Yet</h3>
        <p className="text-slate-400 text-sm mt-1 max-w-md mx-auto">
          Please go to the "Source Code" tab, paste or upload your CSE project code, and click "Run Audit & Generate UML".
        </p>
      </div>
    );
  }

  const { metrics, vulnerabilities, codeSmells, executiveSummary } = report;

  // Radar Data
  const radarData = [
    { subject: 'Security', score: metrics.securityScore },
    { subject: 'Maintainability', score: metrics.maintainabilityIndex },
    { subject: 'Performance', score: metrics.performanceScore },
    { subject: 'Testability', score: metrics.testCoverageEstimate || 70 },
    { subject: 'Low Complexity', score: Math.max(20, 100 - metrics.cyclomaticComplexity * 5) },
  ];

  // Severity Bar Data
  const severityCounts = {
    Critical: vulnerabilities.filter(v => v.severity === 'Critical').length,
    High: vulnerabilities.filter(v => v.severity === 'High').length,
    Medium: vulnerabilities.filter(v => v.severity === 'Medium').length,
    Low: vulnerabilities.filter(v => v.severity === 'Low').length,
  };

  const severityBarData = [
    { name: 'Critical', count: severityCounts.Critical, color: '#ef4444' },
    { name: 'High', count: severityCounts.High, color: '#f97316' },
    { name: 'Medium', count: severityCounts.Medium, color: '#eab308' },
    { name: 'Low', count: severityCounts.Low, color: '#3b82f6' },
  ];

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'High':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Quick Action */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            Project: {report.projectName}
          </span>
          <h1 className="text-xl font-bold text-white mt-2">
            Software Security & Static Code Analysis
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Audit timestamp: {new Date(report.timestamp).toLocaleString()} | Language: <span className="font-mono text-slate-200">{report.language}</span>
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onNavigateToArchitecture}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-indigo-300 border border-slate-700 hover:bg-slate-700 transition-all cursor-pointer"
          >
            <Cpu className="w-4 h-4" />
            <span>View Architecture UML</span>
          </button>

          <button
            onClick={onNavigateToReadme}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg transition-all cursor-pointer"
          >
            <span>Generate Academic README</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Security Score */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Security Score</span>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white mt-3">{metrics.securityScore}<span className="text-sm font-normal text-slate-500">/100</span></div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${metrics.securityScore}%` }}></div>
          </div>
        </div>

        {/* Maintainability Index */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Maintainability</span>
            <Gauge className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white mt-3">{metrics.maintainabilityIndex}<span className="text-sm font-normal text-slate-500">/100</span></div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${metrics.maintainabilityIndex}%` }}></div>
          </div>
        </div>

        {/* Cyclomatic Complexity */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Cyclomatic Complexity</span>
            <Cpu className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white mt-3">{metrics.cyclomaticComplexity}</div>
          <span className="text-[11px] text-slate-500 mt-2 block">
            {metrics.cyclomaticComplexity <= 5 ? 'Low risk' : metrics.cyclomaticComplexity <= 10 ? 'Moderate risk' : 'High complexity'}
          </span>
        </div>

        {/* Lines of Code */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Lines of Code</span>
            <Code className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-white mt-3">{metrics.linesOfCode}</div>
          <span className="text-[11px] text-slate-500 mt-2 block">Halstead Vol: {metrics.halsteadVolume || 'N/A'}</span>
        </div>

        {/* Test Coverage Estimate */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Estimated Coverage</span>
            <Bug className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-white mt-3">{metrics.testCoverageEstimate}%</div>
          <span className="text-[11px] text-slate-500 mt-2 block">Unit & Integration Tests</span>
        </div>

      </div>

      {/* Visual Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Quality Radar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <h3 className="text-sm font-bold text-slate-200">Software Quality Profile Radar</h3>
          <p className="text-xs text-slate-400 mt-1">Multi-dimensional engineering evaluation</p>
          
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar name="Project Quality" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vulnerability Severity Distribution */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <h3 className="text-sm font-bold text-slate-200">Vulnerabilities by Severity</h3>
          <p className="text-xs text-slate-400 mt-1">OWASP Top 10 Threat Categorization</p>
          
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={severityBarData}>
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis allowDecimals={false} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {severityBarData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Executive Summary */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2">Executive Engineering Summary</h3>
        <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono">
          {executiveSummary}
        </p>
      </div>

      {/* Vulnerabilities List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">Security Vulnerabilities ({vulnerabilities.length})</h3>
          </div>
          <span className="text-xs text-slate-400">OWASP & CWE Standard</span>
        </div>

        <div className="space-y-3">
          {vulnerabilities.map((vuln) => (
            <div key={vuln.id} className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded border ${getSeverityBadge(vuln.severity)}`}>
                      {vuln.severity}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{vuln.cwe}</span>
                    {vuln.line && <span className="text-xs text-slate-500">Line {vuln.line}</span>}
                  </div>
                  <h4 className="text-sm font-bold text-slate-100 mt-2">{vuln.title}</h4>
                  <p className="text-xs text-slate-300 mt-1">{vuln.description}</p>
                </div>
              </div>

              <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 text-xs text-emerald-300">
                <span className="font-semibold block text-slate-400 mb-1">Recommended Fix:</span>
                <p className="mb-2">{vuln.recommendation}</p>
                {vuln.fixedCode && (
                  <pre className="p-3 bg-slate-950 rounded border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
                    {vuln.fixedCode}
                  </pre>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Code Smells */}
      {codeSmells && codeSmells.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white">Code Smells & Refactoring Opportunities ({codeSmells.length})</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {codeSmells.map((smell) => (
              <div key={smell.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-indigo-300">{smell.type}</span>
                  {smell.line && <span className="text-[10px] font-mono text-slate-500">Line {smell.line}</span>}
                </div>
                <p className="text-xs text-slate-200 font-medium">{smell.message}</p>
                <p className="text-xs text-slate-400">Impact: {smell.impact}</p>
                {smell.refactoredCode && (
                  <pre className="p-2.5 bg-slate-900 rounded border border-slate-800 font-mono text-[11px] text-indigo-300 overflow-x-auto">
                    {smell.refactoredCode}
                  </pre>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
