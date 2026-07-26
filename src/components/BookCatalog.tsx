import React, { useState } from 'react';
import { Book, BookCategory } from '../types';
import { Search, Plus, BookOpen, Layers, Hash, Bookmark, CheckCircle2, AlertCircle, Trash2, Edit3, X, Filter } from 'lucide-react';

interface BookCatalogProps {
  books: Book[];
  onAddBook: (bookData: Partial<Book>) => Promise<void>;
  onDeleteBook: (id: string) => Promise<void>;
  onOpenIssueModal: (book: Book) => void;
  isLoading: boolean;
}

const CATEGORIES: (BookCategory | 'ALL')[] = [
  'ALL',
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mathematics',
  'General Science',
  'Fiction',
  'Management'
];

export const BookCatalog: React.FC<BookCatalogProps> = ({
  books,
  onAddBook,
  onDeleteBook,
  onOpenIssueModal,
  isLoading
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BookCategory | 'ALL'>('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Book Form State
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [category, setCategory] = useState<BookCategory>('Computer Science');
  const [totalCopies, setTotalCopies] = useState(5);
  const [rackNumber, setRackNumber] = useState('CS-101');
  const [publishedYear, setPublishedYear] = useState(2023);
  const [description, setDescription] = useState('');

  const filteredBooks = books.filter(b => {
    const matchesCat = selectedCategory === 'ALL' || b.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.isbn.toLowerCase().includes(q) ||
      b.rackNumber.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleCreateBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author || !isbn) return;

    await onAddBook({
      title,
      author,
      isbn,
      category,
      totalCopies: Number(totalCopies),
      rackNumber,
      publishedYear: Number(publishedYear),
      description
    });

    // Reset Form
    setTitle('');
    setAuthor('');
    setIsbn('');
    setDescription('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Search and Action Header */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 backdrop-blur-md">
        
        {/* Search input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search books by Title, Author, ISBN, or Rack No..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center space-x-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400 hidden sm:block" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as BookCategory | 'ALL')}
            className="px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer w-full md:w-auto"
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'ALL' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          {/* Add Book Button */}
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center space-x-2 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Book</span>
          </button>
        </div>
      </div>

      {/* Book Grid */}
      {filteredBooks.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
          <BookOpen className="w-12 h-12 mx-auto text-slate-600" />
          <h3 className="text-base font-semibold text-slate-200">No books found matching criteria</h3>
          <p className="text-xs text-slate-500">Try searching with a different keyword or add a new book to the catalog.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBooks.map((book) => {
            const isAvailable = book.availableCopies > 0;

            return (
              <div
                key={book.id}
                className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-5 shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between mb-3 text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-indigo-400 font-medium">
                      {book.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-semibold text-[11px] flex items-center space-x-1 ${
                        isAvailable
                          ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                          : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                      }`}
                    >
                      {isAvailable ? <CheckCircle2 className="w-3 h-3 inline mr-1" /> : <AlertCircle className="w-3 h-3 inline mr-1" />}
                      <span>{book.availableCopies} / {book.totalCopies} Available</span>
                    </span>
                  </div>

                  {/* Title & Author */}
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium mt-1">
                    by {book.author}
                  </p>

                  {/* Details */}
                  <div className="mt-4 pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-[11px] text-slate-400 font-mono">
                    <div>
                      <span className="text-slate-500 block">ISBN</span>
                      <span className="text-slate-300">{book.isbn}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Rack No</span>
                      <span className="text-emerald-400 font-bold">{book.rackNumber}</span>
                    </div>
                  </div>

                  {book.description && (
                    <p className="mt-3 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {book.description}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => onDeleteBook(book.id)}
                    className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all cursor-pointer"
                    title="Delete Book"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <button
                    disabled={!isAvailable}
                    onClick={() => onOpenIssueModal(book)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                      isAvailable
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>Issue Book</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Add Book Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 relative">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Plus className="w-5 h-5 text-indigo-400" />
              <span>Add Book to Library Catalog</span>
            </h3>

            <form onSubmit={handleCreateBook} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Book Title *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Distributed Operating Systems"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Author Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Andrew S. Tanenbaum"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">ISBN Number *</label>
                  <input
                    required
                    type="text"
                    placeholder="978-0131485211"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BookCategory)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    {CATEGORIES.filter(c => c !== 'ALL').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Rack Location Number</label>
                  <input
                    type="text"
                    placeholder="e.g. CS-302"
                    value={rackNumber}
                    onChange={(e) => setRackNumber(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500 uppercase font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Total Copies</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={totalCopies}
                    onChange={(e) => setTotalCopies(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Published Year</label>
                  <input
                    type="number"
                    value={publishedYear}
                    onChange={(e) => setPublishedYear(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Description / Notes</label>
                <textarea
                  rows={2}
                  placeholder="Brief description of textbook contents..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500"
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
                  Save Book
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
