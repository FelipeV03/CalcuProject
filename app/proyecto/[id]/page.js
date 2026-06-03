'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, AlertCircle } from 'lucide-react';
import { obtenerProyecto, guardarProyecto } from '@/lib/storage';
import ProjectForm from '@/components/ProjectForm';

export default function EditarProyecto() {
  const params = useParams();
  const [proyecto, setProyecto] = useState(null);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    const p = obtenerProyecto(params.id);
    setProyecto(p);
    setCargado(true);
  }, [params.id]);

  const handleGuardar = (datos) => {
    const actualizado = {
      ...proyecto,
      ...datos,
    };
    guardarProyecto(actualizado);
    setProyecto(actualizado);
  };

  if (!cargado) return null;

  if (!proyecto) {
    return (
      <div className="text-center py-20">
        <AlertCircle size={24} className="mx-auto text-text-muted mb-3" />
        <p className="text-sm text-text-secondary mb-4">Proyecto no encontrado</p>
        <Link
          href="/"
          className="px-3 py-1.5 bg-accent text-white text-xs font-medium rounded-md hover:bg-accent-hover transition-colors"
        >
          Volver
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Link href="/" className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-text transition-colors">
          <ChevronLeft size={18} />
        </Link>
        <h1 className="text-lg font-semibold text-text tracking-tight">{proyecto.nombre}</h1>
      </div>
      <ProjectForm proyectoInicial={proyecto} onGuardar={handleGuardar} />
    </div>
  );
}
