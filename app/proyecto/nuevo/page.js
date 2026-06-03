'use client';

import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import { guardarProyecto } from '@/lib/storage';
import ProjectForm from '@/components/ProjectForm';

export default function NuevoProyecto() {
  const router = useRouter();

  const handleGuardar = (datos) => {
    const proyecto = {
      id: crypto.randomUUID(),
      ...datos,
    };
    guardarProyecto(proyecto);
    router.push(`/proyecto/${proyecto.id}`);
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Plus size={18} className="text-text-muted" />
        <h1 className="text-lg font-semibold text-text tracking-tight">Nuevo Proyecto</h1>
      </div>
      <ProjectForm onGuardar={handleGuardar} />
    </div>
  );
}
