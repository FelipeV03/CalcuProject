'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FolderOpen, Plus, Calculator } from 'lucide-react';
import { obtenerProyectos, eliminarProyecto } from '@/lib/storage';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const [proyectos, setProyectos] = useState([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    setProyectos(obtenerProyectos());
    setCargado(true);
  }, []);

  const handleEliminar = (id) => {
    eliminarProyecto(id);
    setProyectos(obtenerProyectos());
  };

  if (!cargado) return null;

  if (proyectos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-center">
        <div className="w-12 h-12 bg-bg-card border border-border rounded-xl flex items-center justify-center mb-6">
          <Calculator size={24} className="text-accent" />
        </div>
        <h1 className="text-2xl font-bold text-text mb-2 tracking-tight">
          Calculadora de Presupuestos
        </h1>
        <p className="text-sm text-text-secondary mb-8 max-w-sm leading-relaxed">
          Calcula el precio de tus proyectos de software basado en funcionalidades, complejidad y horas estimadas.
        </p>
        <Link
          href="/proyecto/nuevo"
          className="flex items-center gap-2 px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-hover transition-colors"
        >
          <Plus size={16} />
          Crear primer proyecto
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <FolderOpen size={20} className="text-text-muted" />
          <div>
            <h1 className="text-lg font-semibold text-text tracking-tight">Proyectos</h1>
            <p className="text-xs text-text-muted">{proyectos.length} {proyectos.length === 1 ? 'proyecto' : 'proyectos'}</p>
          </div>
        </div>
        <Link
          href="/proyecto/nuevo"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-accent text-white text-xs font-medium rounded-md hover:bg-accent-hover transition-colors"
        >
          <Plus size={14} />
          Nuevo
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {proyectos.map((proyecto) => (
          <ProjectCard
            key={proyecto.id}
            proyecto={proyecto}
            onEliminar={handleEliminar}
          />
        ))}
      </div>
    </div>
  );
}
