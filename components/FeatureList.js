'use client';

import { useState } from 'react';
import { Boxes, Plus, PenLine, ChevronDown, ChevronUp } from 'lucide-react';
import { CATEGORIAS_PREDEFINIDAS, crearFuncionalidad } from '@/lib/pricing';
import FeatureItem from './FeatureItem';

export default function FeatureList({ funcionalidades, tarifaPorHora, onAgregar, onActualizar, onEliminar }) {
  const [mostrarCategorias, setMostrarCategorias] = useState(false);

  const handleAgregarPredefinida = (categoria) => {
    const nueva = crearFuncionalidad({
      nombre: categoria.nombre,
      categoriaId: categoria.id,
      complejidad: 'media',
    });
    onAgregar(nueva);
    setMostrarCategorias(false);
  };

  const handleAgregarCustom = () => {
    const nueva = crearFuncionalidad({
      nombre: '',
      categoriaId: null,
      complejidad: 'media',
      horasPersonalizadas: 16,
    });
    onAgregar(nueva);
  };

  return (
    <section className="bg-bg-card border border-border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Boxes size={15} className="text-text-muted" />
          <h2 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Funcionalidades</h2>
          {funcionalidades.length > 0 && (
            <span className="text-[10px] bg-bg-hover text-text-secondary px-1.5 py-0.5 rounded font-mono">
              {funcionalidades.length}
            </span>
          )}
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setMostrarCategorias(!mostrarCategorias)}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-accent text-white text-xs font-medium rounded hover:bg-accent-hover transition-colors"
          >
            <Plus size={13} /> Predefinida
            {mostrarCategorias ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
          <button
            onClick={handleAgregarCustom}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-bg-hover text-text-secondary text-xs font-medium rounded hover:text-text hover:bg-border transition-colors"
          >
            <PenLine size={13} /> Custom
          </button>
        </div>
      </div>

      {mostrarCategorias && (
        <div className="p-4 border-b border-border bg-bg/50">
          <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIAS_PREDEFINIDAS.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleAgregarPredefinida(cat)}
                className="text-left px-3 py-2.5 rounded-md hover:bg-bg-hover transition-colors border border-transparent hover:border-border group"
              >
                <p className="text-xs font-medium text-text group-hover:text-accent transition-colors">{cat.nombre}</p>
                <p className="text-[11px] text-text-muted mt-0.5 leading-snug">{cat.descripcion}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4">
        {funcionalidades.length === 0 ? (
          <div className="text-center py-12 rounded-md border border-dashed border-border">
            <Boxes size={24} className="mx-auto text-text-muted mb-2" />
            <p className="text-xs text-text-muted">Sin funcionalidades</p>
            <p className="text-[11px] text-text-muted/60 mt-0.5">Agrega desde los botones de arriba</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {funcionalidades.map((func) => (
              <FeatureItem
                key={func.id}
                funcionalidad={func}
                tarifaPorHora={tarifaPorHora}
                onActualizar={onActualizar}
                onEliminar={onEliminar}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
