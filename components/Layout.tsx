
import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-amber-500 p-2 rounded-lg">
              <i className="fas fa-gavel text-xl text-slate-900"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">GuardRights US</h1>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Driver Legal Shield</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <span className="text-amber-400">Search Rights</span>
            <span className="text-slate-400 hover:text-white cursor-pointer transition">Resources</span>
            <span className="text-slate-400 hover:text-white cursor-pointer transition">About</span>
          </nav>
        </div>
      </header>
      
      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm mb-2">&copy; 2024 GuardRights US. Not a substitute for legal counsel.</p>
          <p className="text-xs text-slate-600">Information provided is for educational purposes only. Always consult with a licensed attorney for specific legal advice.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
