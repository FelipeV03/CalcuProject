'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Plus } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-bg-card border-b border-border sticky top-0 z-50">
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-text hover:text-accent transition-colors">
          <LayoutDashboard size={20} strokeWidth={2.5} />
          <span className="text-sm font-semibold tracking-tight">CalcuProject</span>
        </Link>
        <div className="flex items-center gap-1">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              pathname === '/'
                ? 'bg-bg-hover text-text'
                : 'text-text-secondary hover:text-text hover:bg-bg-hover'
            }`}
          >
            Proyectos
          </Link>
          <Link
            href="/proyecto/nuevo"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-accent text-white text-xs font-medium rounded-md hover:bg-accent-hover transition-colors"
          >
            <Plus size={14} />
            Nuevo
          </Link>
        </div>
      </nav>
    </header>
  );
}
