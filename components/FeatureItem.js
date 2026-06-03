'use client';

import { X } from 'lucide-react';
import { COMPLEJIDADES, obtenerHorasDefault, obtenerRangoHoras } from '@/lib/pricing';

export default function FeatureItem({ funcionalidad, tarifaPorHora, onActualizar, onEliminar }) {
  const rango = obtenerRangoHoras(funcionalidad.categoriaId, funcionalidad.complejidad);
  const subtotal = funcionalidad.horas * tarifaPorHora;

  const handleComplejidadChange = (complejidad) => {
    const updates = { complejidad };
    if (!funcionalidad.horasPersonalizadas) {
      updates.horas = obtenerHorasDefault(funcionalidad.categoriaId, complejidad);
    }
    onActualizar(funcionalidad.id, updates);
  };

  const handleHorasChange = (horas) => {
    const valor = Math.max(1, parseInt(horas) || 0);
    onActualizar(funcionalidad.id, { horas: valor, horasPersonalizadas: true });
  };

  const handleNombreChange = (nombre) => {
    onActualizar(funcionalidad.id, { nombre });
  };

  const compColors = {
    baja: {
      active: 'bg-success/15 text-success border-success/30',
      inactive: 'bg-transparent text-text-muted border-border hover:border-success/30 hover:text-success',
    },
    media: {
      active: 'bg-warning/15 text-warning border-warning/30',
      inactive: 'bg-transparent text-text-muted border-border hover:border-warning/30 hover:text-warning',
    },
    alta: {
      active: 'bg-danger/15 text-danger border-danger/30',
      inactive: 'bg-transparent text-text-muted border-border hover:border-danger/30 hover:text-danger',
    },
  };

  return (
    <div className="bg-bg-input border border-border rounded-md px-4 py-3 hover:border-border-focus/30 transition-colors group">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {/* Nombre */}
        <div className="flex-1 min-w-0">
          {funcionalidad.categoriaId ? (
            <div>
              <p className="text-sm font-medium text-text">{funcionalidad.nombre}</p>
              <p className="text-[11px] text-text-muted font-mono mt-0.5">
                {rango.min}–{rango.max}h sugerido
              </p>
            </div>
          ) : (
            <input
              type="text"
              value={funcionalidad.nombre}
              onChange={(e) => handleNombreChange(e.target.value)}
              placeholder="Nombre..."
              className="w-full text-sm font-medium text-text bg-transparent border-b border-dashed border-border pb-0.5 focus:border-accent focus:outline-none placeholder:text-text-muted/40 transition-colors"
            />
          )}
        </div>

        {/* Complejidad */}
        <div className="flex gap-1">
          {Object.entries(COMPLEJIDADES).map(([key, { label }]) => {
            const isActive = funcionalidad.complejidad === key;
            return (
              <button
                key={key}
                onClick={() => handleComplejidadChange(key)}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded border transition-colors ${
                  isActive ? compColors[key].active : compColors[key].inactive
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Horas + Subtotal + Delete */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <input
              type="number"
              value={funcionalidad.horas}
              onChange={(e) => handleHorasChange(e.target.value)}
              min="1"
              className="w-14 text-center bg-bg border border-border rounded py-1 text-xs font-mono text-text focus:border-accent focus:outline-none transition-colors"
            />
            <span className="text-[11px] text-text-muted">h</span>
          </div>

          <span className="text-sm font-semibold text-accent font-[var(--font-geist-mono)] w-20 text-right">
            ${subtotal.toLocaleString()}
          </span>

          <button
            onClick={() => onEliminar(funcionalidad.id)}
            className="p-1 rounded text-text-muted hover:text-danger hover:bg-danger/10 transition-colors opacity-0 group-hover:opacity-100"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
