import React from 'react';
import { BookOpen, Users, Bookmark, LayoutDashboard, GraduationCap, HelpCircle, Library } from 'lucide-react';

export type TabType = 'dashboard' | 'catalog' | 'members' | 'circulation' | 'academic';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenGuide
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Library className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-base sm:text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">
                  Smart Library System
                </span>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Full-Stack Ready
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                B.E CSE Final Year Library Software & GitHub Suite
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-950/60 p-1.5 rounded-xl border border-slate-800">
            
            <button
              id="tab-dashboard"
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              id="tab-catalog"
              onClick={() => setActiveTab('catalog')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'catalog'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Book Catalog</span>
            </button>

            <button
              id="tab-members"
              onClick={() => setActiveTab('members')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'members'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Student Members</span>
            </button>

            <button
              id="tab-circulation"
              onClick={() => setActiveTab('circulation')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'circulation'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Circulation Desk</span>
            </button>

            <button
              id="tab-academic"
              onClick={() => setActiveTab('academic')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'academic'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Academic & GitHub Suite</span>
            </button>

          </nav>

          {/* English Help Guide Button */}
          <div className="flex items-center space-x-3">
            <button
              id="btn-guide"
              onClick={onOpenGuide}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-all cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Project Execution Guide</span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Bar */}
      <div className="md:hidden flex items-center overflow-x-auto px-4 py-2 bg-slate-950 border-t border-slate-800 space-x-2 text-xs">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`px-3 py-1.5 rounded-md whitespace-nowrap ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('catalog')}
          className={`px-3 py-1.5 rounded-md whitespace-nowrap ${activeTab === 'catalog' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          Book Catalog
        </button>
        <button
          onClick={() => setActiveTab('members')}
          className={`px-3 py-1.5 rounded-md whitespace-nowrap ${activeTab === 'members' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          Students
        </button>
        <button
          onClick={() => setActiveTab('circulation')}
          className={`px-3 py-1.5 rounded-md whitespace-nowrap ${activeTab === 'circulation' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          Circulation
        </button>
        <button
          onClick={() => setActiveTab('academic')}
          className={`px-3 py-1.5 rounded-md whitespace-nowrap ${activeTab === 'academic' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
        >
          GitHub Suite
        </button>
      </div>

    </header>
  );
};
