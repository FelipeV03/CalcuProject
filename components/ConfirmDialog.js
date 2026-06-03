'use client';

import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ mensaje, onConfirmar, onCancelar }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancelar} />
      <div className="relative bg-bg-card border border-border rounded-lg shadow-2xl w-full max-w-sm mx-4 p-6">
        <div className="flex items-start gap-3 mb-5">
          <div className="w-9 h-9 rounded-md bg-danger/10 flex items-center justify-center shrink-0">
            <AlertTriangle size={18} className="text-danger" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text">Confirmar accion</p>
            <p className="text-xs text-text-secondary mt-1 leading-relaxed">{mensaje}</p>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button
            onClick={onCancelar}
            className="px-3 py-1.5 text-xs font-medium text-text-secondary bg-bg-hover border border-border rounded-md hover:text-text hover:border-text-muted transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirmar}
            className="px-3 py-1.5 text-xs font-medium text-white bg-danger rounded-md hover:bg-red-600 transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
