'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { FileText, DollarSign, Save, Check } from 'lucide-react';
import { TIPOS_PROYECTO, TARIFA_DEFAULT, MARGEN_DEFAULT, calcularPresupuesto } from '@/lib/pricing';
import { obtenerConfiguracion, guardarConfiguracion } from '@/lib/storage';
import FeatureList from './FeatureList';
import PriceSummary from './PriceSummary';
import PDFExport from './PDFExport';

export default function ProjectForm({ proyectoInicial, onGuardar }) {
  const [nombre, setNombre] = useState('');
  const [cliente, setCliente] = useState('');
  const [tipoProyecto, setTipoProyecto] = useState('');
  const [funcionalidades, setFuncionalidades] = useState([]);
  const [tarifaPorHora, setTarifaPorHora] = useState(TARIFA_DEFAULT);
  const [margenPorcentaje, setMargenPorcentaje] = useState(MARGEN_DEFAULT);
  const [guardado, setGuardado] = useState(false);

  useEffect(() => {
    if (proyectoInicial) {
      setNombre(proyectoInicial.nombre || '');
      setCliente(proyectoInicial.cliente || '');
      setTipoProyecto(proyectoInicial.tipoProyecto || '');
      setFuncionalidades(proyectoInicial.funcionalidades || []);
      setTarifaPorHora(proyectoInicial.tarifaPorHora || TARIFA_DEFAULT);
      setMargenPorcentaje(proyectoInicial.margenPorcentaje ?? MARGEN_DEFAULT);
    } else {
      const config = obtenerConfiguracion();
      setTarifaPorHora(config.tarifaPorHora);
      setMargenPorcentaje(config.margenPorcentaje);
    }
  }, [proyectoInicial]);

  const handleGuardar = () => {
    if (!nombre.trim()) {
      toast.error('Ingresa un nombre para el proyecto');
      return;
    }
    guardarConfiguracion({ tarifaPorHora, margenPorcentaje });
    onGuardar({
      nombre: nombre.trim(),
      cliente: cliente.trim(),
      tipoProyecto,
      funcionalidades,
      tarifaPorHora,
      margenPorcentaje,
    });
    setGuardado(true);
    toast.success('Proyecto guardado');
    setTimeout(() => setGuardado(false), 2000);
  };

  const handleAgregarFuncionalidad = (nueva) => {
    setFuncionalidades((prev) => [...prev, nueva]);
  };

  const handleActualizarFuncionalidad = (id, updates) => {
    setFuncionalidades((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...updates } : f))
    );
  };

  const handleEliminarFuncionalidad = (id) => {
    setFuncionalidades((prev) => prev.filter((f) => f.id !== id));
    toast('Funcionalidad eliminada');
  };

  const presupuesto = calcularPresupuesto(funcionalidades, tarifaPorHora, margenPorcentaje);

  const proyectoActual = {
    nombre,
    cliente,
    tipoProyecto,
    funcionalidades,
    tarifaPorHora,
    margenPorcentaje,
  };

  return (
    <div className="space-y-6">
      {/* Datos del Proyecto */}
      <section className="bg-bg-card border border-border rounded-lg overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <FileText size={15} className="text-text-muted" />
          <h2 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Proyecto</h2>
        </div>
        <div className="p-5 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Nombre <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="App de delivery"
              className="w-full px-3 py-2 bg-bg-input border border-border rounded-md text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Cliente
            </label>
            <input
              type="text"
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              placeholder="Empresa XYZ"
              className="w-full px-3 py-2 bg-bg-input border border-border rounded-md text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Tipo
            </label>
            <select
              value={tipoProyecto}
              onChange={(e) => setTipoProyecto(e.target.value)}
              className="w-full px-3 py-2 bg-bg-input border border-border rounded-md text-sm text-text focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors appearance-none cursor-pointer"
            >
              <option value="">Seleccionar...</option>
              {TIPOS_PROYECTO.map((tipo) => (
                <option key={tipo} value={tipo}>{tipo}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Tarifa */}
      <section className="bg-bg-card border border-border rounded-lg overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <DollarSign size={15} className="text-text-muted" />
          <h2 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Tarifa</h2>
        </div>
        <div className="p-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Tarifa por hora
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-sm">$</span>
                <input
                  type="number"
                  value={tarifaPorHora}
                  onChange={(e) => setTarifaPorHora(Math.max(1, parseInt(e.target.value) || 0))}
                  min="1"
                  className="w-full pl-7 pr-3 py-2 bg-bg-input border border-border rounded-md text-sm text-text font-[var(--font-geist-mono)] focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
                />
              </div>
              <span className="text-xs text-text-muted font-mono">USD/hr</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Margen / Buffer
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="number"
                  value={margenPorcentaje}
                  onChange={(e) => setMargenPorcentaje(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))}
                  min="0"
                  max="100"
                  className="w-full px-3 py-2 bg-bg-input border border-border rounded-md text-sm text-text font-[var(--font-geist-mono)] focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted text-sm">%</span>
              </div>
              <span className="text-xs text-text-muted">imprevistos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Funcionalidades */}
      <FeatureList
        funcionalidades={funcionalidades}
        tarifaPorHora={tarifaPorHora}
        onAgregar={handleAgregarFuncionalidad}
        onActualizar={handleActualizarFuncionalidad}
        onEliminar={handleEliminarFuncionalidad}
      />

      {/* Resumen */}
      <PriceSummary
        funcionalidades={funcionalidades}
        tarifaPorHora={tarifaPorHora}
        margenPorcentaje={margenPorcentaje}
      />

      {/* Acciones */}
      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={handleGuardar}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            guardado
              ? 'bg-success/10 text-success border border-success/20'
              : 'bg-accent text-white hover:bg-accent-hover'
          }`}
        >
          {guardado ? <><Check size={15} /> Guardado</> : <><Save size={15} /> Guardar</>}
        </button>
        <PDFExport proyecto={proyectoActual} presupuesto={presupuesto} />
      </div>
    </div>
  );
}
