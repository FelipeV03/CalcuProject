'use client';

import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { Download, Loader2 } from 'lucide-react';

export default function PDFExport({ proyecto, presupuesto }) {
  const [generando, setGenerando] = useState(false);

  const handleDescargar = useCallback(async () => {
    setGenerando(true);
    try {
      const { pdf } = await import('@react-pdf/renderer');
      const { CotizacionPDF } = await import('@/lib/pdf');
      const blob = await pdf(
        CotizacionPDF({ proyecto, presupuesto })
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cotizacion-${(proyecto.nombre || 'proyecto').toLowerCase().replace(/\s+/g, '-')}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success('PDF descargado');
    } catch (err) {
      console.error('Error generando PDF:', err);
      toast.error('Error al generar el PDF');
    } finally {
      setGenerando(false);
    }
  }, [proyecto, presupuesto]);

  return (
    <button
      onClick={handleDescargar}
      disabled={generando || presupuesto.totalHoras === 0}
      className="flex items-center gap-2 px-4 py-2 bg-bg-hover text-text-secondary text-sm font-medium rounded-md border border-border hover:text-text hover:border-text-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
    >
      {generando ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
      {generando ? 'Generando...' : 'Exportar PDF'}
    </button>
  );
}
