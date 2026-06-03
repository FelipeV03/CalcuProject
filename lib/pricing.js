export const CATEGORIAS_PREDEFINIDAS = [
  {
    id: 'autenticacion',
    nombre: 'Autenticacion',
    descripcion: 'Login, registro, OAuth, recuperar contrasena',
    horasEstimadas: {
      baja: { min: 8, max: 16, default: 12 },
      media: { min: 24, max: 40, default: 32 },
      alta: { min: 60, max: 100, default: 80 },
    },
  },
  {
    id: 'crud',
    nombre: 'CRUD Basico',
    descripcion: 'Crear, leer, actualizar, eliminar registros',
    horasEstimadas: {
      baja: { min: 6, max: 12, default: 8 },
      media: { min: 16, max: 30, default: 24 },
      alta: { min: 40, max: 80, default: 60 },
    },
  },
  {
    id: 'dashboard',
    nombre: 'Dashboard / Panel Admin',
    descripcion: 'Panel de administracion con graficas y metricas',
    horasEstimadas: {
      baja: { min: 12, max: 20, default: 16 },
      media: { min: 30, max: 50, default: 40 },
      alta: { min: 60, max: 120, default: 90 },
    },
  },
  {
    id: 'pagos',
    nombre: 'Pagos / E-commerce',
    descripcion: 'Integracion de pagos, carrito, checkout',
    horasEstimadas: {
      baja: { min: 16, max: 24, default: 20 },
      media: { min: 40, max: 60, default: 50 },
      alta: { min: 80, max: 140, default: 100 },
    },
  },
  {
    id: 'chat',
    nombre: 'Chat / Mensajeria',
    descripcion: 'Chat en tiempo real, mensajes directos, grupos',
    horasEstimadas: {
      baja: { min: 16, max: 24, default: 20 },
      media: { min: 40, max: 60, default: 50 },
      alta: { min: 80, max: 120, default: 100 },
    },
  },
  {
    id: 'notificaciones',
    nombre: 'Notificaciones',
    descripcion: 'Push notifications, email, SMS, in-app',
    horasEstimadas: {
      baja: { min: 8, max: 16, default: 12 },
      media: { min: 20, max: 36, default: 28 },
      alta: { min: 50, max: 80, default: 60 },
    },
  },
  {
    id: 'api',
    nombre: 'API REST / GraphQL',
    descripcion: 'Endpoints, documentacion, versionado',
    horasEstimadas: {
      baja: { min: 10, max: 20, default: 16 },
      media: { min: 30, max: 50, default: 40 },
      alta: { min: 60, max: 100, default: 80 },
    },
  },
  {
    id: 'upload',
    nombre: 'Upload de Archivos',
    descripcion: 'Subida de archivos, imagenes, procesamiento',
    horasEstimadas: {
      baja: { min: 6, max: 12, default: 8 },
      media: { min: 16, max: 28, default: 20 },
      alta: { min: 40, max: 60, default: 50 },
    },
  },
  {
    id: 'reportes',
    nombre: 'Reportes y Analytics',
    descripcion: 'Generacion de reportes, exportacion, graficas',
    horasEstimadas: {
      baja: { min: 10, max: 20, default: 16 },
      media: { min: 30, max: 50, default: 40 },
      alta: { min: 60, max: 100, default: 80 },
    },
  },
  {
    id: 'integraciones',
    nombre: 'Integracion con Terceros',
    descripcion: 'APIs externas, webhooks, OAuth de terceros',
    horasEstimadas: {
      baja: { min: 8, max: 16, default: 12 },
      media: { min: 24, max: 40, default: 32 },
      alta: { min: 50, max: 80, default: 60 },
    },
  },
  {
    id: 'ui-ux',
    nombre: 'Diseno UI/UX Responsive',
    descripcion: 'Diseno responsive, componentes UI, temas',
    horasEstimadas: {
      baja: { min: 10, max: 20, default: 16 },
      media: { min: 30, max: 50, default: 40 },
      alta: { min: 60, max: 100, default: 80 },
    },
  },
  {
    id: 'testing',
    nombre: 'Testing',
    descripcion: 'Unit tests, integracion, E2E, QA',
    horasEstimadas: {
      baja: { min: 8, max: 16, default: 12 },
      media: { min: 20, max: 40, default: 30 },
      alta: { min: 50, max: 80, default: 60 },
    },
  },
  {
    id: 'deploy',
    nombre: 'Deploy / DevOps',
    descripcion: 'CI/CD, hosting, Docker, monitoreo',
    horasEstimadas: {
      baja: { min: 6, max: 12, default: 8 },
      media: { min: 16, max: 30, default: 24 },
      alta: { min: 40, max: 70, default: 50 },
    },
  },
];

export const COMPLEJIDADES = {
  baja: { label: 'Baja', color: 'green' },
  media: { label: 'Media', color: 'yellow' },
  alta: { label: 'Alta', color: 'red' },
};

export const TIPOS_PROYECTO = [
  'Aplicacion Web',
  'Aplicacion Movil',
  'Aplicacion Desktop',
  'API / Backend',
  'E-commerce',
  'Landing Page',
  'SaaS',
  'Plugin / Extension',
  'Otro',
];

export const TARIFA_DEFAULT = 35;
export const MARGEN_DEFAULT = 15;

export function obtenerHorasDefault(categoriaId, complejidad) {
  const categoria = CATEGORIAS_PREDEFINIDAS.find((c) => c.id === categoriaId);
  if (!categoria) return 16;
  return categoria.horasEstimadas[complejidad]?.default ?? 16;
}

export function obtenerRangoHoras(categoriaId, complejidad) {
  const categoria = CATEGORIAS_PREDEFINIDAS.find((c) => c.id === categoriaId);
  if (!categoria) return { min: 4, max: 200 };
  const rango = categoria.horasEstimadas[complejidad];
  return rango ? { min: rango.min, max: rango.max } : { min: 4, max: 200 };
}

export function crearFuncionalidad({ nombre, categoriaId = null, complejidad = 'media', horasPersonalizadas = null }) {
  const horas = horasPersonalizadas ?? (categoriaId ? obtenerHorasDefault(categoriaId, complejidad) : 16);
  return {
    id: crypto.randomUUID(),
    nombre,
    categoriaId,
    complejidad,
    horas,
    horasPersonalizadas: horasPersonalizadas !== null,
  };
}

export function calcularPresupuesto(funcionalidades, tarifaPorHora, margenPorcentaje) {
  const desglose = funcionalidades.map((f) => ({
    nombre: f.nombre,
    complejidad: f.complejidad,
    horas: f.horas,
    subtotal: f.horas * tarifaPorHora,
  }));

  const totalHoras = desglose.reduce((sum, f) => sum + f.horas, 0);
  const subtotal = totalHoras * tarifaPorHora;
  const montoMargen = subtotal * (margenPorcentaje / 100);
  const total = subtotal + montoMargen;

  return {
    desglose,
    totalHoras,
    subtotal,
    margenPorcentaje,
    montoMargen,
    total,
  };
}

export function formatearMoneda(valor) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(valor);
}

export function estimarSemanas(totalHoras, horasPorSemana = 35) {
  const semanas = Math.ceil(totalHoras / horasPorSemana);
  return semanas;
}
