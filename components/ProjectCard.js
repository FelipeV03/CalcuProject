'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Trash2, Clock, Layers } from 'lucide-react';
import { calcularPresupuesto, formatearMoneda } from '@/lib/pricing';
import ConfirmDialog from './ConfirmDialog';

export default function ProjectCard({ proyecto, onEliminar }) {
  const [confirmar, setConfirmar] = useState(false);

  const presupuesto = calcularPresupuesto(
    proyecto.funcionalidades || [],
    proyecto.tarifaPorHora || 35,
    proyecto.margenPorcentaje || 15
  );

  const fecha = proyecto.fechaModificacion
    ? new Date(proyecto.fechaModificacion).toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'short',
      })
    : '';

  return (
    <>
      <div className="bg-bg-card border border-border rounded-lg p-5 hover:border-accent/40 transition-all flex flex-col group">
        <div className="flex items-start justify-between mb-4">
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-sm text-text truncate">{proyecto.nombre || 'Sin nombre'}</h3>
            {proyecto.cliente && (
              <p className="text-xs text-text-muted mt-0.5">{proyecto.cliente}</p>
            )}
          </div>
          {proyecto.tipoProyecto && (
            <span className="text-[10px] bg-bg-hover text-text-secondary px-2 py-0.5 rounded font-mono ml-2 shrink-0">
              {proyecto.tipoProyecto}
            </span>
          )}
        </div>

        <div className="flex gap-3 mb-5 text-xs text-text-muted">
          <span className="flex items-center gap-1">
            <Layers size={12} /> {(proyecto.funcionalidades || []).length}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {presupuesto.totalHoras}h
          </span>
        </div>

        <div className="mt-auto">
          <p className="text-xl font-bold text-accent font-[var(--font-geist-mono)] mb-4">
            {formatearMoneda(presupuesto.total)}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-text-muted">{fecha}</span>
            <div className="flex gap-1">
              <Link
                href={`/proyecto/${proyecto.id}`}
                className="flex items-center gap-1 px-2.5 py-1 bg-bg-hover text-text text-xs font-medium rounded hover:bg-accent hover:text-white transition-colors"
              >
                Editar <ArrowRight size={12} />
              </Link>
              <button
                onClick={() => setConfirmar(true)}
                className="p-1 text-text-muted rounded hover:bg-danger/10 hover:text-danger transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {confirmar && (
        <ConfirmDialog
          mensaje={`Se eliminara el proyecto "${proyecto.nombre}". Esta accion no se puede deshacer.`}
          onConfirmar={() => {
            onEliminar(proyecto.id);
            setConfirmar(false);
          }}
          onCancelar={() => setConfirmar(false)}
        />
      )}
    </>
  );
}
