import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Menu, Landmark } from 'lucide-react';

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Header Móvil */}
      <header className="md:hidden fixed top-0 left-0 right-0 bg-white p-4 flex items-center justify-between border-b border-slate-200 z-30 h-16">
        <div className="font-bold text-blue-700 flex items-center gap-2">
          <Landmark size={20} /> FinanzasPRO
        </div>
        <button onClick={() => setSidebarOpen(true)} className="p-2 bg-slate-100 rounded-lg">
          <Menu size={20} />
        </button>
      </header>

      {/* Estructura Sidebar + Contenido */}
      <div className="pt-16 md:pt-0 flex w-full h-full">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        
        <main className="flex-1 overflow-y-auto w-full p-4 md:p-8 relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
}