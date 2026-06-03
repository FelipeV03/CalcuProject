const STORAGE_KEY = 'calculadora_proyectos';
const CONFIG_KEY = 'calculadora_config';

function safeGet(key) {
  if (typeof window === 'undefined') return null;
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage full or unavailable
  }
}

export function obtenerProyectos() {
  return safeGet(STORAGE_KEY) ?? [];
}

export function obtenerProyecto(id) {
  const proyectos = obtenerProyectos();
  return proyectos.find((p) => p.id === id) ?? null;
}

export function guardarProyecto(proyecto) {
  const proyectos = obtenerProyectos();
  const index = proyectos.findIndex((p) => p.id === proyecto.id);
  if (index >= 0) {
    proyectos[index] = { ...proyecto, fechaModificacion: new Date().toISOString() };
  } else {
    proyectos.push({
      ...proyecto,
      fechaCreacion: new Date().toISOString(),
      fechaModificacion: new Date().toISOString(),
    });
  }
  safeSet(STORAGE_KEY, proyectos);
}

export function eliminarProyecto(id) {
  const proyectos = obtenerProyectos().filter((p) => p.id !== id);
  safeSet(STORAGE_KEY, proyectos);
}

export function obtenerConfiguracion() {
  return safeGet(CONFIG_KEY) ?? { tarifaPorHora: 35, margenPorcentaje: 15 };
}

export function guardarConfiguracion(config) {
  safeSet(CONFIG_KEY, config);
}
