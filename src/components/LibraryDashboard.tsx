import React from 'react';
import { LibraryStats } from '../types';
import { BookOpen, BookCopy, BookmarkCheck, AlertCircle, Users, IndianRupee, PieChart, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface LibraryDashboardProps {
  stats: LibraryStats | null;
  onNavigateToCatalog: () => void;
  onNavigateToCirculation: () => void;
  onNavigateToMembers: () => void;
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

export const LibraryDashboard: React.FC<LibraryDashboardProps> = ({
  stats,
  onNavigateToCatalog,
  onNavigateToCirculation,
  onNavigateToMembers
}) => {
  if (!stats) {
    return (
      <div className="p-12 bg-slate-900 border border-slate-800 rounded-2xl text-center text-slate-400">
        Loading Library System Metrics...
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-slate-900 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Full-Stack REST API & Express Backend Active</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Smart Library Management System
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Real-time book cataloging, student membership directory, 14-day circulation issuing engine, automated Rs. 5/day overdue fine tracking, and academic CSE project suite.
          </p>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div
          onClick={onNavigateToCatalog}
          className="bg-slate-900 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-4 shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Total Book Titles</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white mt-2 group-hover:text-indigo-400 transition-colors">
            {stats.totalBooks}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {stats.totalCopies} Total Physical Copies
          </div>
        </div>

        <div
          onClick={onNavigateToCirculation}
          className="bg-slate-900 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-4 shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Books Currently Issued</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <BookmarkCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white mt-2 group-hover:text-emerald-400 transition-colors">
            {stats.issuedCount}
          </div>
          <div className="text-[11px] text-emerald-400 mt-1">
            {stats.availableCopies} Copies Available in Rack
          </div>
        </div>

        <div
          onClick={onNavigateToCirculation}
          className="bg-slate-900 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-4 shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Overdue Loans</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-400 mt-2">
            {stats.overdueCount}
          </div>
          <div className="text-[11px] text-rose-400/80 mt-1">
            Requires Immediate Return
          </div>
        </div>

        <div
          onClick={onNavigateToMembers}
          className="bg-slate-900 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-4 shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Total Fine Amount</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-400 mt-2">
            ₹{stats.totalFineAmount}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Calculated at ₹5/day overdue
          </div>
        </div>

      </div>

      {/* Category Breakdown Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <PieChart className="w-4 h-4 text-indigo-400" />
            <span>Book Distribution by Academic Category</span>
          </h3>
          <span className="text-xs text-slate-500">Inventory breakdown</span>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.categoryBreakdown}>
              <XAxis dataKey="category" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#818cf8' }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {stats.categoryBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
