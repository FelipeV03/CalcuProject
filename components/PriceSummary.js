'use client';

import { Receipt, Clock, TrendingUp } from 'lucide-react';
import { calcularPresupuesto, formatearMoneda, estimarSemanas } from '@/lib/pricing';

export default function PriceSummary({ funcionalidades, tarifaPorHora, margenPorcentaje }) {
  if (funcionalidades.length === 0) return null;

  const presupuesto = calcularPresupuesto(funcionalidades, tarifaPorHora, margenPorcentaje);
  const semanas = estimarSemanas(presupuesto.totalHoras);
  const complejidadLabels = { baja: 'Baja', media: 'Media', alta: 'Alta' };
  const complejidadStyles = {
    baja: 'text-success',
    media: 'text-warning',
    alta: 'text-danger',
  };

  return (
    <section className="bg-bg-card border border-border rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
        <Receipt size={15} className="text-text-muted" />
        <h2 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Resumen</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border text-text-muted">
              <th className="text-left px-5 py-2.5 font-medium">Funcionalidad</th>
              <th className="text-center px-3 py-2.5 font-medium">Complejidad</th>
              <th className="text-center px-3 py-2.5 font-medium">Horas</th>
              <th className="text-right px-5 py-2.5 font-medium">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {presupuesto.desglose.map((item, i) => (
              <tr key={i} className="border-b border-border/50 hover:bg-bg-hover/50 transition-colors">
                <td className="px-5 py-2.5 text-text font-medium">{item.nombre}</td>
                <td className={`px-3 py-2.5 text-center font-semibold ${complejidadStyles[item.complejidad] || 'text-text-secondary'}`}>
                  {complejidadLabels[item.complejidad] || item.complejidad}
                </td>
                <td className="px-3 py-2.5 text-center text-text-secondary font-mono">{item.horas}h</td>
                <td className="px-5 py-2.5 text-right text-text font-mono font-medium">{formatearMoneda(item.subtotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-4 border-t border-border space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-text-muted flex items-center gap-1.5"><Clock size={12} /> Horas totales</span>
          <span className="text-text font-mono font-medium">{presupuesto.totalHoras}h</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-text-muted">Subtotal</span>
          <span className="text-text font-mono">{formatearMoneda(presupuesto.subtotal)}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-text-muted flex items-center gap-1.5"><TrendingUp size={12} /> Margen ({presupuesto.margenPorcentaje}%)</span>
          <span className="text-warning font-mono">+{formatearMoneda(presupuesto.montoMargen)}</span>
        </div>
        <div className="flex justify-between items-end pt-3 mt-1 border-t border-border">
          <div>
            <p className="text-sm font-semibold text-text">Total</p>
            <p className="text-[11px] text-text-muted mt-0.5">~{semanas} {semanas === 1 ? 'semana' : 'semanas'}</p>
          </div>
          <p className="text-2xl font-bold text-accent font-[var(--font-geist-mono)]">
            {formatearMoneda(presupuesto.total)}
          </p>
        </div>
      </div>
    </section>
  );
}
