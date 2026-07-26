import React, { useState } from 'react';
import { ArchitectureDiagram } from '../types';
import { Cpu, Server, Database, Globe, Bot, ArrowRight, Copy, Check, Download, Layers } from 'lucide-react';

interface ArchitectureVisualizerProps {
  architecture?: ArchitectureDiagram;
  projectName: string;
}

export const ArchitectureVisualizer: React.FC<ArchitectureVisualizerProps> = ({
  architecture,
  projectName
}) => {
  const [copiedMermaid, setCopiedMermaid] = useState(false);
  const [viewMode, setViewMode] = useState<'nodes' | 'mermaid'>('nodes');

  if (!architecture || !architecture.nodes) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center my-8">
        <Cpu className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-200">No Architecture Diagram Available</h3>
        <p className="text-slate-400 text-sm mt-1 max-w-md mx-auto">
          Run an AI Audit first to automatically extract and generate system architecture diagrams.
        </p>
      </div>
    );
  }

  const handleCopyMermaid = () => {
    navigator.clipboard.writeText(architecture.mermaidCode);
    setCopiedMermaid(true);
    setTimeout(() => setCopiedMermaid(false), 2000);
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'client':
        return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'gateway':
        return <Server className="w-5 h-5 text-indigo-400" />;
      case 'database':
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 'ai':
        return <Bot className="w-5 h-5 text-amber-400" />;
      default:
        return <Cpu className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>CSE High-Level Architecture Diagram</span>
          </div>
          <h1 className="text-xl font-bold text-white">
            System Component & Data Flow Architecture
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Project: <span className="text-slate-200 font-semibold">{projectName}</span>
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('nodes')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'nodes' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Visual Components
          </button>
          <button
            onClick={() => setViewMode('mermaid')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'mermaid' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Mermaid Code
          </button>
        </div>
      </div>

      {/* Architecture Summary */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 text-xs text-slate-300 leading-relaxed">
        <span className="font-bold text-indigo-400 block mb-1">Architectural Pattern Overview:</span>
        {architecture.summary}
      </div>

      {/* Visual Component Nodes View */}
      {viewMode === 'nodes' ? (
        <div className="space-y-6">
          
          {/* Interactive Component Flow Grid */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 relative overflow-x-auto">
            <div className="min-w-[700px] flex flex-col space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {architecture.nodes.map((node) => (
                  <div key={node.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-indigo-500/50 transition-all space-y-3 relative group">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                        {getNodeIcon(node.type)}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                          {node.type}
                        </span>
                        <h3 className="text-sm font-bold text-white mt-1">{node.label}</h3>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">{node.description}</p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {node.technologies.map((tech, idx) => (
                        <span key={idx} className="text-[10px] font-mono bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Protocol Edges */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Inter-Service Data Communication Protocols</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {architecture.edges.map((edge, idx) => (
                    <div key={idx} className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs">
                      <div className="flex items-center space-x-1.5 text-indigo-400 font-mono font-semibold text-[11px]">
                        <span>{edge.from}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                        <span>{edge.to}</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-mono uppercase block mt-1">{edge.protocol}</span>
                      <p className="text-[11px] text-slate-400 mt-1">{edge.description}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      ) : (
        /* Mermaid Code & Export View */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">Mermaid.js Diagram Syntax (IEEE / GitHub Compatible)</span>
            <button
              onClick={handleCopyMermaid}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-all cursor-pointer"
            >
              {copiedMermaid ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedMermaid ? 'Copied!' : 'Copy Mermaid Code'}</span>
            </button>
          </div>

          <pre className="p-5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-indigo-300 overflow-x-auto leading-relaxed">
            {architecture.mermaidCode}
          </pre>
        </div>
      )}

    </div>
  );
};
