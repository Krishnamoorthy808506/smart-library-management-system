import React, { useState } from 'react';
import { Transaction } from '../types';
import {
  Calculator,
  Calendar,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  Receipt,
  FileCheck,
  Printer,
  Download,
  Copy,
  X,
  User,
  BookOpen,
  Award,
  CreditCard
} from 'lucide-react';

interface FineCalculatorProps {
  transactions?: Transaction[];
  onPayFine?: (transactionId: string) => void;
}

export interface SettlementReceiptData {
  receiptNo: string;
  studentName: string;
  registerNo: string;
  bookTitle: string;
  isbn: string;
  issueDate: string;
  dueDate: string;
  returnDate: string;
  totalDays: number;
  allowedDays: number;
  overdueDays: number;
  graceDays: number;
  dailyFineRate: number;
  fineAmount: number;
  paymentMethod: string;
  paymentDate: string;
}

export const FineCalculator: React.FC<FineCalculatorProps> = ({
  transactions = [],
  onPayFine
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const twentyFiveDaysAgo = new Date(Date.now() - 25 * 24 * 3600 * 1000).toISOString().split('T')[0];

  const [selectedTxId, setSelectedTxId] = useState<string>('');
  const [studentName, setStudentName] = useState<string>('K. Aravind');
  const [registerNo, setRegisterNo] = useState<string>('910021104012');
  const [bookTitle, setBookTitle] = useState<string>('Design and Analysis of Algorithms');
  const [isbn, setIsbn] = useState<string>('978-0262033848');

  const [issueDate, setIssueDate] = useState<string>(twentyFiveDaysAgo);
  const [allowedDays, setAllowedDays] = useState<number>(14);
  const [returnDate, setReturnDate] = useState<string>(todayStr);
  const [dailyFineRate, setDailyFineRate] = useState<number>(5); // ₹5/day
  const [gracePeriodDays, setGracePeriodDays] = useState<number>(0);
  const [maxCap, setMaxCap] = useState<number>(500);
  const [paymentMethod, setPaymentMethod] = useState<string>('UPI / QR Code');

  // Generated receipt modal state
  const [activeReceipt, setActiveReceipt] = useState<SettlementReceiptData | null>(null);
  const [copiedNotification, setCopiedNotification] = useState(false);

  // When user selects an existing transaction from the dropdown
  const handleSelectTx = (txId: string) => {
    setSelectedTxId(txId);
    const tx = transactions.find(t => t.id === txId);
    if (tx) {
      setStudentName(tx.memberName);
      setRegisterNo(tx.registerNo || '910021104012');
      setBookTitle(tx.bookTitle);
      setIsbn(tx.isbn || '978-0262033848');
      setIssueDate(tx.issueDate);
      setReturnDate(tx.returnDate || todayStr);
    }
  };

  // Perform Due Calculation
  const startD = new Date(issueDate);
  const endD = new Date(returnDate);

  const diffMs = endD.getTime() - startD.getTime();
  const totalDays = Math.max(0, Math.ceil(diffMs / (1000 * 3600 * 24)));

  const rawOverdueDays = Math.max(0, totalDays - allowedDays);
  const billableOverdueDays = Math.max(0, rawOverdueDays - gracePeriodDays);

  const calculatedFine = Math.min(maxCap, billableOverdueDays * dailyFineRate);

  const dueDateObj = new Date(startD.getTime() + allowedDays * 24 * 3600 * 1000);
  const dueDateStr = dueDateObj.toISOString().split('T')[0];

  const handleGenerateReceipt = () => {
    const selectedTx = transactions.find(t => t.id === selectedTxId);
    if (selectedTx && onPayFine) {
      onPayFine(selectedTx.id);
    }

    const receiptData: SettlementReceiptData = {
      receiptNo: `RCP-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
      studentName: studentName.trim() || 'Walk-in Student',
      registerNo: registerNo.trim() || '910021104000',
      bookTitle: bookTitle.trim() || 'General Library Book',
      isbn: isbn.trim() || '978-0000000000',
      issueDate,
      dueDate: dueDateStr,
      returnDate,
      totalDays,
      allowedDays,
      overdueDays: rawOverdueDays,
      graceDays: gracePeriodDays,
      dailyFineRate,
      fineAmount: calculatedFine,
      paymentMethod,
      paymentDate: new Date().toLocaleString()
    };

    setActiveReceipt(receiptData);
  };

  const handleCopyText = () => {
    if (!activeReceipt) return;
    const text = `
==================================================
  SMART LIBRARY MANAGEMENT SYSTEM - FINE RECEIPT
==================================================
Receipt No   : ${activeReceipt.receiptNo}
Date & Time  : ${activeReceipt.paymentDate}
Student Name : ${activeReceipt.studentName}
Reg Number   : ${activeReceipt.registerNo}
Book Title   : ${activeReceipt.bookTitle}
ISBN         : ${activeReceipt.isbn}
--------------------------------------------------
Issue Date   : ${activeReceipt.issueDate}
Due Date     : ${activeReceipt.dueDate}
Return Date  : ${activeReceipt.returnDate}
Overdue Days : ${activeReceipt.overdueDays} Days
Fine Rate    : ₹${activeReceipt.dailyFineRate} / Day
--------------------------------------------------
TOTAL FINE PAID : ₹${activeReceipt.fineAmount}
PAYMENT METHOD  : ${activeReceipt.paymentMethod}
PAYMENT STATUS  : SETTLED & CLEARED
==================================================
        Thank you for returning the book!
`;
    navigator.clipboard.writeText(text);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  const handleDownloadTxt = () => {
    if (!activeReceipt) return;
    const text = `SMART LIBRARY MANAGEMENT SYSTEM
---------------------------------------
OFFICIAL SETTLEMENT RECEIPT
---------------------------------------
Receipt No: ${activeReceipt.receiptNo}
Date: ${activeReceipt.paymentDate}
Student Name: ${activeReceipt.studentName}
Register No: ${activeReceipt.registerNo}
Book Title: ${activeReceipt.bookTitle}
Issue Date: ${activeReceipt.issueDate}
Due Date: ${activeReceipt.dueDate}
Return Date: ${activeReceipt.returnDate}
Overdue Days: ${activeReceipt.overdueDays}
Fine Rate: ₹${activeReceipt.dailyFineRate}/day
---------------------------------------
TOTAL FINE PAID: ₹${activeReceipt.fineAmount}
PAYMENT METHOD: ${activeReceipt.paymentMethod}
STATUS: SETTLED & CLEARED
---------------------------------------
Authorized Signature: Library Department
`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receipt_${activeReceipt.receiptNo}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-1">
            <Calculator className="w-3.5 h-3.5" />
            <span>Automated Due & Fine Engine</span>
          </div>
          <h3 className="text-lg font-bold text-white">
            Library Book Overdue Fine Calculator
          </h3>
          <p className="text-xs text-slate-400">
            Calculates overdue days, applies daily rates, and generates official settlement receipts.
          </p>
        </div>

        {/* Pre-fill selector */}
        {transactions.length > 0 && (
          <div className="w-full sm:w-auto">
            <label className="block text-[11px] text-slate-400 mb-1">Select Active Student Loan:</label>
            <select
              value={selectedTxId}
              onChange={(e) => handleSelectTx(e.target.value)}
              className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-indigo-300 font-medium focus:outline-none focus:border-indigo-500 cursor-pointer w-full"
            >
              <option value="">-- Custom Manual Input Mode --</option>
              {transactions.filter(t => t.status !== 'RETURNED').map(t => (
                <option key={t.id} value={t.id}>
                  {t.memberName} - {t.bookTitle.slice(0, 22)}...
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Primary Details Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div>
          <label className="block text-slate-400 font-medium mb-1">Student Name</label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="e.g. K. Aravind"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-slate-400 font-medium mb-1">Register Number</label>
          <input
            type="text"
            value={registerNo}
            onChange={(e) => setRegisterNo(e.target.value)}
            placeholder="e.g. 910021104012"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-slate-400 font-medium mb-1">Book Title</label>
          <input
            type="text"
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
            placeholder="Book Title"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-slate-400 font-medium mb-1">Payment Method</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="UPI / QR Code">UPI / GPay / PhonePe</option>
            <option value="Cash Payment">Cash Payment at Counter</option>
            <option value="Student Smart Card">Student Smart Card Deduction</option>
            <option value="Net Banking">Net Banking</option>
          </select>
        </div>
      </div>

      {/* Date & Fine Parameters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 text-xs pt-2 border-t border-slate-800/60">
        <div>
          <label className="block text-slate-400 font-medium mb-1">Issue Date</label>
          <input
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-slate-400 font-medium mb-1">Allowed Loan Days</label>
          <input
            type="number"
            min="1"
            max="60"
            value={allowedDays}
            onChange={(e) => setAllowedDays(Number(e.target.value))}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-slate-400 font-medium mb-1">Return / Today Date</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-slate-400 font-medium mb-1">Fine Rate (₹ / Day)</label>
          <select
            value={dailyFineRate}
            onChange={(e) => setDailyFineRate(Number(e.target.value))}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value={2}>₹2 / day (Standard)</option>
            <option value={5}>₹5 / day (Default Engineering)</option>
            <option value={10}>₹10 / day (Reference Books)</option>
            <option value={20}>₹20 / day (Rare Journals)</option>
          </select>
        </div>

        <div>
          <label className="block text-slate-400 font-medium mb-1">Grace Period (Days)</label>
          <input
            type="number"
            min="0"
            max="7"
            value={gracePeriodDays}
            onChange={(e) => setGracePeriodDays(Number(e.target.value))}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Calculation Results Card */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
        <div className="border-r border-slate-800/80 pr-4">
          <span className="text-slate-500 text-[11px] block">Total Days Held</span>
          <span className="text-lg font-bold text-white font-mono">{totalDays} Days</span>
          <span className="text-[10px] text-slate-400 block mt-0.5">({allowedDays} allowed loan days)</span>
        </div>

        <div className="border-r border-slate-800/80 pr-4">
          <span className="text-slate-500 text-[11px] block">Overdue Duration</span>
          <span className={`text-lg font-bold font-mono ${rawOverdueDays > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {rawOverdueDays} Days Late
          </span>
          <span className="text-[10px] text-slate-400 block mt-0.5">
            {gracePeriodDays > 0 ? `(${gracePeriodDays} grace days applied)` : 'No grace period'}
          </span>
        </div>

        <div className="border-r border-slate-800/80 pr-4">
          <span className="text-slate-500 text-[11px] block">Calculated Total Fine</span>
          <div className="text-2xl font-black text-amber-400 font-mono flex items-center">
            <span>₹{calculatedFine}</span>
            {calculatedFine > 0 && (
              <span className="text-[10px] font-sans font-normal text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 ml-2">
                OVERDUE
              </span>
            )}
          </div>
          <span className="text-[10px] text-slate-400 block mt-0.5">
            ({billableOverdueDays} billable days × ₹{dailyFineRate}/day)
          </span>
        </div>

        <div className="flex flex-col space-y-2">
          <button
            id="btn-generate-settlement-receipt"
            onClick={handleGenerateReceipt}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Receipt className="w-4 h-4" />
            <span>Generate Settlement Receipt</span>
          </button>
        </div>
      </div>

      {/* Generated Receipt Modal Popup */}
      {activeReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2.5 text-emerald-400">
                <FileCheck className="w-5 h-5" />
                <span className="font-bold text-sm text-white">Official Library Fine Receipt</span>
              </div>
              <button
                onClick={() => setActiveReceipt(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Receipt Printable Card Area */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300 font-sans print:p-0 print:text-black" id="printable-receipt">
              
              {/* Receipt Header Banner */}
              <div className="text-center border-b border-slate-800 pb-4 space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                  Smart Library Management System
                </div>
                <h2 className="text-lg font-black text-white">OVERDUE FINE SETTLEMENT RECEIPT</h2>
                <div className="flex items-center justify-center space-x-4 text-[11px] text-slate-400 font-mono pt-1">
                  <span>Receipt No: <strong className="text-emerald-400">{activeReceipt.receiptNo}</strong></span>
                  <span>•</span>
                  <span>Date: {activeReceipt.paymentDate}</span>
                </div>
              </div>

              {/* Student & Book Details Table */}
              <div className="grid grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Student Details</span>
                  <div className="font-bold text-white text-sm">{activeReceipt.studentName}</div>
                  <div className="font-mono text-indigo-400 text-xs">Reg No: {activeReceipt.registerNo}</div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Book Details</span>
                  <div className="font-bold text-slate-200">{activeReceipt.bookTitle}</div>
                  <div className="font-mono text-slate-400 text-xs">ISBN: {activeReceipt.isbn}</div>
                </div>
              </div>

              {/* Loan Calculation Breakdown */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Loan & Overdue Breakdown</span>
                <div className="bg-slate-950/60 rounded-xl border border-slate-800/60 divide-y divide-slate-800/60 font-mono text-xs">
                  <div className="flex justify-between py-2 px-3">
                    <span className="text-slate-400">Issue Date</span>
                    <span className="text-slate-200">{activeReceipt.issueDate}</span>
                  </div>
                  <div className="flex justify-between py-2 px-3">
                    <span className="text-slate-400">Scheduled Due Date</span>
                    <span className="text-slate-200">{activeReceipt.dueDate}</span>
                  </div>
                  <div className="flex justify-between py-2 px-3">
                    <span className="text-slate-400">Actual Return Date</span>
                    <span className="text-slate-200">{activeReceipt.returnDate}</span>
                  </div>
                  <div className="flex justify-between py-2 px-3">
                    <span className="text-slate-400">Overdue Days</span>
                    <span className="text-rose-400 font-bold">{activeReceipt.overdueDays} Days Late</span>
                  </div>
                  <div className="flex justify-between py-2 px-3">
                    <span className="text-slate-400">Daily Fine Penalty</span>
                    <span className="text-amber-400">₹{activeReceipt.dailyFineRate} / day</span>
                  </div>
                </div>
              </div>

              {/* Payment Summary Box */}
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block">Total Fine Amount Settled</span>
                  <div className="text-2xl font-black text-emerald-400 font-mono">₹{activeReceipt.fineAmount}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Paid via {activeReceipt.paymentMethod}</div>
                </div>

                <div className="text-right">
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>SETTLED & CLEARED</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block mt-1">Authorized Library Department</span>
                </div>
              </div>

              {copiedNotification && (
                <div className="bg-indigo-600 text-white text-center py-2 rounded-xl text-xs font-bold animate-fade-in">
                  Receipt plain text copied to clipboard!
                </div>
              )}

            </div>

            {/* Modal Actions Footer */}
            <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <button
                  onClick={handlePrint}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-indigo-400" />
                  <span>Print Receipt</span>
                </button>

                <button
                  onClick={handleDownloadTxt}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>Download .TXT</span>
                </button>

                <button
                  onClick={handleCopyText}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-amber-400" />
                  <span>Copy Details</span>
                </button>
              </div>

              <button
                onClick={() => setActiveReceipt(null)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
