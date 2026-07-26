import React, { useState, useEffect } from 'react';
import { Navbar, TabType } from './components/Navbar';
import { LibraryDashboard } from './components/LibraryDashboard';
import { BookCatalog } from './components/BookCatalog';
import { MemberDirectory } from './components/MemberDirectory';
import { CirculationManager } from './components/CirculationManager';
import { AcademicSuite } from './components/AcademicSuite';
import { TamilGuideModal } from './components/TamilGuideModal';
import { Book, Member, Transaction, LibraryStats, AuditReport } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  
  // Application Data States
  const [books, setBooks] = useState<Book[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<LibraryStats | null>(null);
  const [report, setReport] = useState<AuditReport | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isTamilGuideOpen, setIsTamilGuideOpen] = useState(false);
  const [preselectedBook, setPreselectedBook] = useState<Book | null>(null);

  const projectName = "Smart Library Management System";

  // Fetch initial data from Express REST API
  useEffect(() => {
    fetchAllData();
    runInitialAudit();
  }, []);

  const fetchAllData = async () => {
    try {
      const [booksRes, membersRes, txRes, statsRes] = await Promise.all([
        fetch('/api/books'),
        fetch('/api/members'),
        fetch('/api/transactions'),
        fetch('/api/stats')
      ]);

      if (booksRes.ok) setBooks(await booksRes.json());
      if (membersRes.ok) setMembers(await membersRes.json());
      if (txRes.ok) setTransactions(await txRes.json());
      if (statsRes.ok) setStats(await statsRes.json());
    } catch (error) {
      console.error('[Library API Fetch Error]', error);
    }
  };

  const runInitialAudit = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: `// Smart Library Management System\n// Express.js REST API with circulation rules and fine calculations\napp.get('/api/books', ...);`,
          language: 'typescript',
          projectName
        })
      });
      if (res.ok) {
        setReport(await res.json());
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  // API Handler: Add Book
  const handleAddBook = async (bookData: Partial<Book>) => {
    try {
      const res = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
      });
      if (res.ok) {
        await fetchAllData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // API Handler: Delete Book
  const handleDeleteBook = async (id: string) => {
    try {
      const res = await fetch(`/api/books/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchAllData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // API Handler: Add Student Member
  const handleAddMember = async (memberData: Partial<Member>) => {
    try {
      const res = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(memberData)
      });
      if (res.ok) {
        await fetchAllData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // API Handler: Update Student Member
  const handleUpdateMember = async (id: string, memberData: Partial<Member>) => {
    try {
      const res = await fetch(`/api/members/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(memberData)
      });
      if (res.ok) {
        await fetchAllData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // API Handler: Delete Student Member
  const handleDeleteMember = async (id: string) => {
    try {
      const res = await fetch(`/api/members/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchAllData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // API Handler: Issue Book to Student
  const handleIssueBook = async (bookId: string, memberId: string) => {
    try {
      const res = await fetch('/api/transactions/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId, memberId })
      });
      if (res.ok) {
        await fetchAllData();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to issue book');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // API Handler: Return Book
  const handleReturnBook = async (transactionId: string) => {
    try {
      const res = await fetch(`/api/transactions/return/${transactionId}`, { method: 'POST' });
      if (res.ok) {
        await fetchAllData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Quick Action: Open Issue Modal for a specific book
  const handleOpenIssueModalForBook = (book: Book) => {
    setPreselectedBook(book);
    setActiveTab('circulation');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white antialiased">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenGuide={() => setIsTamilGuideOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'dashboard' && (
          <LibraryDashboard
            stats={stats}
            onNavigateToCatalog={() => setActiveTab('catalog')}
            onNavigateToCirculation={() => setActiveTab('circulation')}
            onNavigateToMembers={() => setActiveTab('members')}
          />
        )}

        {activeTab === 'catalog' && (
          <BookCatalog
            books={books}
            onAddBook={handleAddBook}
            onDeleteBook={handleDeleteBook}
            onOpenIssueModal={handleOpenIssueModalForBook}
            isLoading={isLoading}
          />
        )}

        {activeTab === 'members' && (
          <MemberDirectory
            members={members}
            onAddMember={handleAddMember}
            onUpdateMember={handleUpdateMember}
            onDeleteMember={handleDeleteMember}
          />
        )}

        {activeTab === 'circulation' && (
          <CirculationManager
            books={books}
            members={members}
            transactions={transactions}
            onIssueBook={handleIssueBook}
            onReturnBook={handleReturnBook}
            preselectedBook={preselectedBook}
          />
        )}

        {activeTab === 'academic' && (
          <AcademicSuite
            report={report}
            projectName={projectName}
            onRunAudit={runInitialAudit}
            isLoading={isLoading}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Smart Library Management System - B.E CSE Final Year Project</span>
          <span>Full-Stack REST API & Express Backend Application</span>
        </div>
      </footer>

      {/* Tamil Guide Modal */}
      <TamilGuideModal
        isOpen={isTamilGuideOpen}
        onClose={() => setIsTamilGuideOpen(false)}
        onSelectSampleAndAudit={() => setActiveTab('academic')}
      />

    </div>
  );
}
