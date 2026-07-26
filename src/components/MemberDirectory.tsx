import React, { useState } from 'react';
import { Member } from '../types';
import {
  UserPlus,
  Search,
  User,
  GraduationCap,
  Mail,
  Phone,
  ShieldCheck,
  ShieldAlert,
  X,
  Edit2,
  Trash2,
  CreditCard,
  Printer,
  Sparkles,
  BookOpen,
  Calendar,
  Layers,
  Filter,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface MemberDirectoryProps {
  members: Member[];
  onAddMember: (memberData: Partial<Member>) => Promise<void>;
  onUpdateMember?: (id: string, memberData: Partial<Member>) => Promise<void>;
  onDeleteMember?: (id: string) => Promise<void>;
}

export const MemberDirectory: React.FC<MemberDirectoryProps> = ({
  members,
  onAddMember,
  onUpdateMember,
  onDeleteMember
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'SUSPENDED'>('ALL');

  // Registration / Edit Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [registerNo, setRegisterNo] = useState('');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [yearOfStudy, setYearOfStudy] = useState('IV Year CSE');
  const [batchSection, setBatchSection] = useState('2022-2026 / Sec-A');
  const [cardNo, setCardNo] = useState('');
  const [maxBorrowLimit, setMaxBorrowLimit] = useState<number>(3);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');

  // Digital ID Card Modal State
  const [selectedIdCardMember, setSelectedIdCardMember] = useState<Member | null>(null);

  const openAddModal = () => {
    setEditingMember(null);
    setName('');
    setRegisterNo('');
    setDepartment('Computer Science & Engineering');
    setYearOfStudy('IV Year CSE');
    setBatchSection('2022-2026 / Sec-A');
    setCardNo(`LIB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
    setMaxBorrowLimit(3);
    setEmail('');
    setPhone('');
    setEmergencyContact('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (member: Member) => {
    setEditingMember(member);
    setName(member.name);
    setRegisterNo(member.registerNo);
    setDepartment(member.department);
    setYearOfStudy(member.yearOfStudy || 'IV Year CSE');
    setBatchSection(member.batchSection || '2022-2026 / Sec-A');
    setCardNo(member.cardNo || `LIB-${new Date().getFullYear()}-0001`);
    setMaxBorrowLimit(member.maxBorrowLimit || 3);
    setEmail(member.email);
    setPhone(member.phone);
    setEmergencyContact(member.emergencyContact || '');
    setIsAddModalOpen(true);
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !registerNo) return;

    const payload: Partial<Member> = {
      name,
      registerNo,
      department,
      yearOfStudy,
      batchSection,
      cardNo: cardNo || `LIB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      maxBorrowLimit: Number(maxBorrowLimit) || 3,
      email: email || `${registerNo.toLowerCase()}@student.edu`,
      phone: phone || '+91 98765 00000',
      emergencyContact
    };

    if (editingMember && onUpdateMember) {
      await onUpdateMember(editingMember.id, payload);
    } else {
      await onAddMember(payload);
    }

    setIsAddModalOpen(false);
  };

  const handleToggleStatus = async (member: Member) => {
    if (!onUpdateMember) return;
    const newStatus = member.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    await onUpdateMember(member.id, { status: newStatus });
  };

  const handleDelete = async (id: string, memberName: string) => {
    if (!onDeleteMember) return;
    if (confirm(`Are you sure you want to remove student member "${memberName}"?`)) {
      await onDeleteMember(id);
    }
  };

  const filteredMembers = members.filter(m => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      m.name.toLowerCase().includes(q) ||
      m.registerNo.toLowerCase().includes(q) ||
      m.department.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      (m.cardNo && m.cardNo.toLowerCase().includes(q));

    const matchesDepartment = departmentFilter === 'ALL' || m.department === departmentFilter;
    const matchesStatus = statusFilter === 'ALL' || m.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-1">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Student Membership Registry</span>
          </div>
          <h2 className="text-xl font-bold text-white">Student Directory & RFID Library Card Management</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Register new students, update borrowing privileges, issue digital ID passes, and track department profiles.
          </p>
        </div>

        <button
          id="btn-register-student"
          onClick={openAddModal}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center space-x-2 whitespace-nowrap cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Register New Student Member</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Name, Register No, Library Card No, or Email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="ALL">All Departments</option>
            <option value="Computer Science & Engineering">CSE</option>
            <option value="Information Technology">IT</option>
            <option value="Electronics & Communication">ECE</option>
            <option value="Electrical & Electronics">EEE</option>
            <option value="Mechanical Engineering">Mech</option>
            <option value="Civil Engineering">Civil</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active Only</option>
            <option value="SUSPENDED">Suspended Only</option>
          </select>
        </div>
      </div>

      {/* Student Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-lg transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-base shadow-inner">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{member.name}</h3>
                    <p className="text-[11px] font-mono text-emerald-400 font-semibold">{member.registerNo}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleToggleStatus(member)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center space-x-1 cursor-pointer transition-all ${
                    member.status === 'ACTIVE'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                      : 'bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20'
                  }`}
                  title="Click to toggle Active / Suspended status"
                >
                  {member.status === 'ACTIVE' ? <ShieldCheck className="w-3 h-3 mr-1 inline" /> : <ShieldAlert className="w-3 h-3 mr-1 inline" />}
                  <span>{member.status}</span>
                </button>
              </div>

              {/* Student Metadata */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2 text-xs text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 text-[11px]">Department:</span>
                  <span className="font-medium text-slate-200 truncate max-w-[170px]">{member.department}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500 text-[11px]">Academic Year:</span>
                  <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] text-indigo-300 font-semibold">
                    {member.yearOfStudy || 'IV Year CSE'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500 text-[11px]">Library Pass No:</span>
                  <span className="font-mono text-amber-400 text-[11px]">{member.cardNo || 'LIB-2024-8801'}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500 text-[11px]">Email & Contact:</span>
                  <span className="font-mono text-slate-400 text-[11px]">{member.phone}</span>
                </div>
              </div>

              {/* Borrowing Limit Bar */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Borrowing Capacity:</span>
                  <span className="font-bold text-indigo-400 font-mono">
                    {member.booksBorrowedCount} / {member.maxBorrowLimit || 3} Books
                  </span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="bg-indigo-500 h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, (member.booksBorrowedCount / (member.maxBorrowLimit || 3)) * 100)}%`
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <button
                onClick={() => setSelectedIdCardMember(member)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center space-x-1 transition-colors cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5 text-amber-400" />
                <span>Library Pass</span>
              </button>

              <div className="flex items-center space-x-1">
                <button
                  onClick={() => openEditModal(member)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Edit Student Info"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                {onDeleteMember && (
                  <button
                    onClick={() => handleDelete(member.id, member.name)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Remove Student Record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Registration / Edit Student Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-2 text-indigo-400">
              <UserPlus className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">
                {editingMember ? 'Edit Student Member Profile' : 'Register New Student Member'}
              </h3>
            </div>

            <form onSubmit={handleSaveMember} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Student Full Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. K. Krishnamoorthy"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Register / Roll Number *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. 712320104001"
                    value={registerNo}
                    onChange={(e) => setRegisterNo(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Electronics & Communication">Electronics & Communication</option>
                    <option value="Electrical & Electronics">Electrical & Electronics</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                    <option value="Civil Engineering">Civil Engineering</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Year of Study</label>
                  <select
                    value={yearOfStudy}
                    onChange={(e) => setYearOfStudy(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="I Year CSE">I Year</option>
                    <option value="II Year CSE">II Year</option>
                    <option value="III Year CSE">III Year</option>
                    <option value="IV Year CSE">IV Year (Final Year)</option>
                    <option value="PG - M.E / M.Tech">PG - M.E / M.Tech</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Batch / Section</label>
                  <input
                    type="text"
                    placeholder="2022-2026 / Sec-A"
                    value={batchSection}
                    onChange={(e) => setBatchSection(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Library Pass No</label>
                  <input
                    type="text"
                    placeholder="LIB-2024-8801"
                    value={cardNo}
                    onChange={(e) => setCardNo(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Max Borrow Limit</label>
                  <select
                    value={maxBorrowLimit}
                    onChange={(e) => setMaxBorrowLimit(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value={3}>3 Books Limit</option>
                    <option value={5}>5 Books Limit (Rank Holder)</option>
                    <option value={7}>7 Books Limit (PG / Research)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Student Email</label>
                  <input
                    type="email"
                    placeholder="student@college.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Mobile Phone Number</label>
                  <input
                    type="text"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Parent / Emergency Phone</label>
                <input
                  type="text"
                  placeholder="+91 94433 11220"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-slate-400 hover:text-white rounded-xl bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl cursor-pointer"
                >
                  {editingMember ? 'Save Changes' : 'Register Student Member'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Digital Library ID Pass Modal */}
      {selectedIdCardMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 relative">
            <button
              onClick={() => setSelectedIdCardMember(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold mb-2">
                <CreditCard className="w-3.5 h-3.5" />
                <span>Official Digital Library Pass</span>
              </div>
              <h3 className="text-lg font-bold text-white">Student Library Card</h3>
            </div>

            {/* Visual Smart ID Card Frame */}
            <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border-2 border-indigo-500/40 rounded-2xl p-5 shadow-2xl relative overflow-hidden space-y-4">
              
              <div className="flex items-center justify-between border-b border-indigo-500/30 pb-3">
                <div>
                  <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                    SMART LIBRARY PASS
                  </div>
                  <div className="text-xs font-black text-white">B.E CSE COLLEGE LIBRARY</div>
                </div>
                <div className="px-2 py-1 bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold rounded border border-emerald-500/30">
                  {selectedIdCardMember.cardNo || 'LIB-2024-8801'}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white font-black text-2xl flex items-center justify-center shadow-lg border border-indigo-400/40 shrink-0">
                  {selectedIdCardMember.name.charAt(0)}
                </div>
                <div className="space-y-1 text-xs">
                  <div className="font-bold text-white text-sm">{selectedIdCardMember.name}</div>
                  <div className="font-mono text-emerald-400 font-semibold">{selectedIdCardMember.registerNo}</div>
                  <div className="text-slate-300 text-[11px]">{selectedIdCardMember.department}</div>
                  <div className="text-indigo-300 text-[10px] font-medium">{selectedIdCardMember.yearOfStudy || 'IV Year CSE'}</div>
                </div>
              </div>

              {/* Barcode / RFID Simulator */}
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center space-y-1">
                <div className="font-mono text-[9px] text-slate-500 tracking-widest">||||| |||| ||||||| |||| ||||| ||||||</div>
                <div className="font-mono text-[10px] text-indigo-400">
                  {selectedIdCardMember.registerNo} - {selectedIdCardMember.cardNo || 'LIB-2024-8801'}
                </div>
              </div>

            </div>

            <div className="flex justify-between items-center text-xs text-slate-400 pt-2">
              <span>Status: <strong className="text-emerald-400">AUTHORIZED MEMBER</strong></span>
              <button
                onClick={() => window.print()}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl flex items-center space-x-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Pass</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
