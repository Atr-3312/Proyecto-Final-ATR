export const ESTADOS_CATEGORIA_SERVICIO = ['Activo', 'Inactivo']

const STORAGE_KEY = 'atr-categorias-servicio-v2'

const categoriasIniciales = [
  { id: 'CS-1', nombre: 'Preventivo', descripcion: 'Servicios destinados a prevenir fallas y conservar los equipos.', estado: 'Activo' },
  { id: 'CS-2', nombre: 'Correctivo', descripcion: 'Servicios orientados al diagnóstico y reparación de fallas.', estado: 'Activo' },
  { id: 'CS-3', nombre: 'Instalación', descripcion: 'Servicios de montaje, puesta en marcha e instalación.', estado: 'Activo' },
  { id: 'CS-4', nombre: 'Mantenimiento eléctrico', descripcion: 'Revisión de tableros, protecciones y circuitos eléctricos.', estado: 'Activo' },
  { id: 'CS-5', nombre: 'Automatización', descripcion: 'Configuración de controles, sensores y sistemas automáticos.', estado: 'Activo' },
  { id: 'CS-6', nombre: 'Refrigeración industrial', descripcion: 'Intervenciones en sistemas de refrigeración de alta capacidad.', estado: 'Activo' },
  { id: 'CS-7', nombre: 'Aire acondicionado', descripcion: 'Mantenimiento y reparación de equipos de climatización.', estado: 'Activo' },
  { id: 'CS-8', nombre: 'Cámaras frigoríficas', descripcion: 'Servicios especializados en cámaras de conservación y congelación.', estado: 'Inactivo' },
  { id: 'CS-9', nombre: 'Soldadura', descripcion: 'Trabajos de unión y reparación de componentes metálicos.', estado: 'Activo' },
  { id: 'CS-10', nombre: 'Diagnóstico', descripcion: 'Evaluación técnica y detección de fallas en equipos.', estado: 'Activo' },
]

function readCategorias() {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === null) {
    writeCategorias(categoriasIniciales)
    return categoriasIniciales.map((categoria) => ({ ...categoria }))
  }
  const parsed = JSON.parse(stored)
  if (!Array.isArray(parsed)) throw new Error('Las categorías de servicios guardadas no tienen un formato válido.')
  return parsed
}

function writeCategorias(categorias) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(categorias))
}

export function getCategoriasServicio() {
  return readCategorias()
}

export function createCategoriaServicio(values) {
  const categorias = readCategorias()
  const categoria = normalizeCategoria(values)
  validateCategoria(categoria)
  if (categorias.some((item) => item.nombre.toLocaleLowerCase('es') === categoria.nombre.toLocaleLowerCase('es'))) {
    throw new Error(`La categoría "${categoria.nombre}" ya existe.`)
  }
  const created = { id: `CS-${Date.now()}`, ...categoria }
  writeCategorias([created, ...categorias])
  return created
}

export function updateCategoriaServicio(id, values) {
  const categorias = readCategorias()
  const categoria = normalizeCategoria(values)
  validateCategoria(categoria)
  const current = categorias.find((item) => item.id === id)
  if (!current) throw new Error('No se encontró la categoría que intentas actualizar.')
  if (categorias.some((item) => item.id !== id && item.nombre.toLocaleLowerCase('es') === categoria.nombre.toLocaleLowerCase('es'))) {
    throw new Error(`La categoría "${categoria.nombre}" ya existe.`)
  }
  writeCategorias(categorias.map((item) => (item.id === id ? { id, ...categoria } : item)))
  return { updated: { id, ...categoria }, previousName: current.nombre }
}

export function deleteCategoriaServicio(id) {
  const categorias = readCategorias()
  const deleted = categorias.find((item) => item.id === id)
  if (!deleted) throw new Error('No se encontró la categoría que intentas eliminar.')
  writeCategorias(categorias.filter((item) => item.id !== id))
  return deleted
}

function normalizeCategoria(values) {
  return {
    nombre: String(values.nombre ?? '').trim(),
    descripcion: String(values.descripcion ?? '').trim(),
    estado: ESTADOS_CATEGORIA_SERVICIO.includes(values.estado) ? values.estado : ESTADOS_CATEGORIA_SERVICIO[0],
  }
}

function validateCategoria(categoria) {
  if (!categoria.nombre) throw new Error('Ingresa el nombre de la categoría.')
  if (categoria.nombre.length > 100) throw new Error('El nombre no puede superar 100 caracteres.')
  if (categoria.descripcion.length > 500) throw new Error('La descripción no puede superar 500 caracteres.')
}