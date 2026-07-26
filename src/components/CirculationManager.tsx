import React, { useState } from 'react';
import { Book, Member, Transaction } from '../types';
import { RefreshCw, Bookmark, CheckCircle2, Clock, AlertTriangle, UserCheck, BookCheck, DollarSign, Calendar, Calculator } from 'lucide-react';
import { FineCalculator } from './FineCalculator';

interface CirculationManagerProps {
  books: Book[];
  members: Member[];
  transactions: Transaction[];
  onIssueBook: (bookId: string, memberId: string) => Promise<void>;
  onReturnBook: (transactionId: string) => Promise<void>;
  preselectedBook?: Book | null;
}

export const CirculationManager: React.FC<CirculationManagerProps> = ({
  books,
  members,
  transactions,
  onIssueBook,
  onReturnBook,
  preselectedBook
}) => {
  const [selectedBookId, setSelectedBookId] = useState<string>(preselectedBook?.id || (books[0]?.id || ''));
  const [selectedMemberId, setSelectedMemberId] = useState<string>(members[0]?.id || '');
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'BORROWED' | 'OVERDUE' | 'RETURNED'>('ALL');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showFineCalculator, setShowFineCalculator] = useState(true);

  const filteredTransactions = transactions.filter(t => {
    if (filterStatus === 'ALL') return true;
    return t.status === filterStatus;
  });

  const handleIssueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookId || !selectedMemberId) return;

    setIsSubmitting(true);
    try {
      await onIssueBook(selectedBookId, selectedMemberId);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Quick Issue Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
            <Bookmark className="w-5 h-5" />
            <span>Issue Book Circulation Desk</span>
          </div>

          <button
            onClick={() => setShowFineCalculator(!showFineCalculator)}
            className="px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-semibold flex items-center space-x-1.5 hover:bg-amber-500/20 transition-all cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>{showFineCalculator ? 'Hide Fine Calculator' : 'Show Fine Calculator'}</span>
          </button>
        </div>

        <form onSubmit={handleIssueSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end text-xs">
          <div>
            <label className="block text-slate-400 font-medium mb-1">Select Book from Catalog *</label>
            <select
              value={selectedBookId}
              onChange={(e) => setSelectedBookId(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              {books.map(b => (
                <option key={b.id} value={b.id} disabled={b.availableCopies <= 0}>
                  {b.title} ({b.availableCopies} available)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1">Select Student Member *</label>
            <select
              value={selectedMemberId}
              onChange={(e) => setSelectedMemberId(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              {members.map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.registerNo})
                </option>
              ))}
            </select>
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting || !selectedBookId || !selectedMemberId}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:bg-slate-800 disabled:text-slate-500"
            >
              <UserCheck className="w-4 h-4" />
              <span>{isSubmitting ? 'Issuing...' : 'Issue Book (14 Days Loan)'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Interactive Overdue Fine Calculator */}
      {showFineCalculator && (
        <FineCalculator
          transactions={transactions}
          onPayFine={onReturnBook}
        />
      )}

      {/* Transactions History Header & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <BookCheck className="w-5 h-5 text-indigo-400" />
            <span>Circulation & Loan History Records</span>
          </h2>
          <p className="text-xs text-slate-400">
            Real-time track of borrowed books, due dates, return statuses, and calculated fines.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center space-x-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs">
          {(['ALL', 'BORROWED', 'OVERDUE', 'RETURNED'] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                filterStatus === status
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Book Title & ISBN</th>
                <th className="py-3.5 px-4">Student & Reg No</th>
                <th className="py-3.5 px-4">Issue Date</th>
                <th className="py-3.5 px-4">Due Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Overdue Fine</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 font-sans">
                    No circulation records found for filter state.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map(tx => {
                  const isOverdue = tx.status === 'OVERDUE';
                  const isReturned = tx.status === 'RETURNED';

                  return (
                    <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 font-sans font-medium text-slate-100">
                        <div className="font-bold text-slate-200">{tx.bookTitle}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{tx.isbn}</div>
                      </td>

                      <td className="py-3.5 px-4 font-sans">
                        <div className="text-slate-200">{tx.memberName}</div>
                        <div className="text-[10px] text-indigo-400 font-mono">{tx.registerNo}</div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-400">{tx.issueDate}</td>
                      <td className="py-3.5 px-4 text-slate-400">{tx.dueDate}</td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold font-sans inline-flex items-center space-x-1 ${
                            isReturned
                              ? 'bg-slate-800 text-slate-400 border border-slate-700'
                              : isOverdue
                              ? 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                              : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                          }`}
                        >
                          {isReturned ? (
                            <CheckCircle2 className="w-3 h-3 mr-1 inline" />
                          ) : isOverdue ? (
                            <AlertTriangle className="w-3 h-3 mr-1 inline text-rose-400" />
                          ) : (
                            <Clock className="w-3 h-3 mr-1 inline" />
                          )}
                          <span>{tx.status}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-bold">
                        {tx.fineAmount > 0 ? (
                          <span className="text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                            ₹{tx.fineAmount} Fine
                          </span>
                        ) : (
                          <span className="text-slate-500">₹0</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right font-sans">
                        {!isReturned ? (
                          <button
                            onClick={() => onReturnBook(tx.id)}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-[11px] transition-all shadow cursor-pointer inline-flex items-center space-x-1"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Return Book</span>
                          </button>
                        ) : (
                          <span className="text-slate-500 text-[11px]">Returned {tx.returnDate}</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
