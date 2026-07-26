import React, { useState } from 'react';
import { AuditReport } from '../types';
import { Sparkles, HelpCircle, Code2, Send, CheckCircle2, ChevronRight, Zap } from 'lucide-react';

interface VivaAssistantProps {
  report: AuditReport | null;
  code: string;
  language: string;
}

export const VivaAssistant: React.FC<VivaAssistantProps> = ({ report, code, language }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [userPrompt, setUserPrompt] = useState('');
  const [refactoredCode, setRefactoredCode] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const vivaQuestions = report?.vivaQuestions || [
    {
      question: "What is the core architectural model of this CSE project?",
      answer: "The project uses a microservice API Gateway pattern separating authentication, rate limiting, and core domain business services.",
      category: "Architecture"
    },
    {
      question: "How are OWASP security vulnerabilities mitigated in your implementation?",
      answer: "Security vulnerabilities are handled via strict environment parameterization, prepared statements, and JWT signature verification.",
      category: "Security"
    },
    {
      question: "How do you measure software maintainability and complexity?",
      answer: "Maintainability Index is computed using Halstead volume, Cyclomatic complexity, and lines of code using IEEE standards.",
      category: "Performance"
    },
    {
      question: "What is the time and space complexity of your core processing logic?",
      answer: "The processing logic runs in O(N) time complexity with O(1) auxiliary memory space overhead.",
      category: "Algorithms"
    }
  ];

  const categories = ['All', 'Architecture', 'Security', 'Performance', 'Algorithms'];

  const filteredQuestions = activeCategory === 'All'
    ? vivaQuestions
    : vivaQuestions.filter(q => q.category === activeCategory);

  const handleRefactorPrompt = async () => {
    if (!userPrompt.trim()) return;
    setIsLoading(true);

    try {
      const res = await fetch('/api/refactor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          instruction: userPrompt,
          language
        })
      });

      const data = await res.json();
      if (data.refactoredCode) {
        setRefactoredCode(data.refactoredCode);
        setExplanation(data.explanation || 'Refactoring completed based on your instruction.');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold mb-2">
          <Sparkles className="w-4 h-4" />
          <span>CSE Final Year Viva-Voce & Oral Exam Prep</span>
        </div>
        <h1 className="text-xl font-bold text-white">
          Interactive Viva Defense Flashcards & Refactoring Studio
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Prepare for external examiner viva questions with model answers and test code refactoring live.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Questions Flashcards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredQuestions.map((vq, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                {vq.category}
              </span>
              <span className="text-xs text-slate-500">Examiner Q{idx + 1}</span>
            </div>

            <h3 className="text-sm font-bold text-white leading-snug">
              {vq.question}
            </h3>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans">
              <span className="text-emerald-400 font-semibold block mb-1">Recommended Viva Defense Answer:</span>
              {vq.answer}
            </div>
          </div>
        ))}
      </div>

      {/* Refactoring Assistant */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-white">Live Code Refactoring & Optimization Assistant</h3>
        </div>

        <p className="text-xs text-slate-400">
          Ask AI to refactor your code for specific optimizations (e.g. "Optimize memory usage", "Convert loops to async stream", "Add inline JSDoc comments").
        </p>

        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            placeholder="e.g., Optimize algorithm complexity and add error boundaries..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={handleRefactorPrompt}
            disabled={isLoading || !userPrompt.trim()}
            className="flex items-center space-x-2 px-5 py-3 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-all disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? <span>Processing...</span> : <Send className="w-4 h-4" />}
          </button>
        </div>

        {refactoredCode && (
          <div className="space-y-3 pt-2">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-indigo-300 font-mono">
              <span className="font-semibold block text-slate-400 mb-1">AI Refactoring Rationale:</span>
              {explanation}
            </div>

            <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto leading-relaxed max-h-96">
              {refactoredCode}
            </pre>
          </div>
        )}
      </div>

    </div>
  );
};
