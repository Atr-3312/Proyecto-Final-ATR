export const maintenanceTypes = ['Preventivo', 'Correctivo', 'Instalación']
export function getMaintenanceTypes() {
  try {
    const stored = window.localStorage.getItem('atr-categorias-servicio-v1')
    if (!stored) return maintenanceTypes
    const categorias = JSON.parse(stored)
    if (!Array.isArray(categorias)) return maintenanceTypes
    const categoryNames = categorias
      .map((categoria) => categoria.nombre)
      .filter((nombre, index, names) => nombre && names.indexOf(nombre) === index)
    return categoryNames.length ? categoryNames : maintenanceTypes
  } catch {
    return maintenanceTypes
  }
}
export const availabilityStatuses = ['Disponible', 'No disponible']

export const maintenanceTypeColors = {
  Preventivo: 'servicios-badge--preventivo',
  Correctivo: 'servicios-badge--correctivo',
  Instalación: 'servicios-badge--instalacion',
}

const STORAGE_KEY = 'atr-servicios-catalogo-v4'
const LEGACY_STORAGE_KEY = 'atr-servicios-catalogo-v2'

const initialServices = [
  {
    id: 'SRV-1001',
    nombre: 'Mantenimiento Preventivo Cava',
    tipo: 'Preventivo',
    disponibilidad: 'Disponible',
    precioBase: 180000,
    horas: 2,
    minutos: 30,
  },
  {
    id: 'SRV-1002',
    nombre: 'Diagnóstico Fallo de Compresor',
    tipo: 'Correctivo',
    disponibilidad: 'Disponible',
    precioBase: 250000,
    horas: 3,
    minutos: 0,
  },
  {
    id: 'SRV-1003',
    nombre: 'Recarga de Refrigerante',
    tipo: 'Correctivo',
    disponibilidad: 'Disponible',
    precioBase: 120000,
    horas: 1,
    minutos: 30,
  },
  {
    id: 'SRV-1004',
    nombre: 'Instalación de Cámara Frigorífica',
    tipo: 'Instalación',
    disponibilidad: 'Disponible',
    precioBase: 950000,
    horas: 8,
    minutos: 0,
  },
  {
    id: 'SRV-1005',
    nombre: 'Mantenimiento Preventivo Evaporador',
    tipo: 'Preventivo',
    disponibilidad: 'Disponible',
    precioBase: 140000,
    horas: 2,
    minutos: 0,
  },
  {
    id: 'SRV-1006',
    nombre: 'Limpieza de Condensador',
    tipo: 'Preventivo',
    disponibilidad: 'Disponible',
    precioBase: 90000,
    horas: 1,
    minutos: 30,
  },
  {
    id: 'SRV-1007',
    nombre: 'Cambio de Válvula de Expansión',
    tipo: 'Correctivo',
    disponibilidad: 'Disponible',
    precioBase: 320000,
    horas: 4,
    minutos: 0,
  },
  {
    id: 'SRV-1008',
    nombre: 'Instalación de Cuarto Frío Modular',
    tipo: 'Instalación',
    disponibilidad: 'Disponible',
    precioBase: 2400000,
    horas: 16,
    minutos: 0,
  },
  {
    id: 'SRV-1009',
    nombre: 'Mantenimiento Preventivo de Chiller',
    tipo: 'Preventivo',
    disponibilidad: 'Disponible',
    precioBase: 420000,
    horas: 4,
    minutos: 0,
  },
  {
    id: 'SRV-1010',
    nombre: 'Reparación de Tablero Eléctrico',
    tipo: 'Correctivo',
    disponibilidad: 'No disponible',
    precioBase: 380000,
    horas: 3,
    minutos: 30,
  },

]

const previousSeedNames = {
  'SRV-1005': 'Mantenimiento Preventivo Unidad Condensadora',
  'SRV-1006': 'Limpieza Técnica de Evaporador',
  'SRV-1007': 'Reparación de Fuga de Refrigerante',
  'SRV-1008': 'Instalación de Unidad Condensadora',
}
const defaultServicesById = new Map(initialServices.map((servicio) => [servicio.id, servicio]))

function addServiceDefaults(servicio) {
  const disponibilidad = availabilityStatuses.includes(servicio.disponibilidad)
    ? servicio.disponibilidad
    : availabilityStatuses[0]
  const descripcion = typeof servicio.descripcion === 'string' ? servicio.descripcion : ''
  const pasosProtocolo = getStoredTextList(servicio.pasosProtocolo, 'protocolo')
  const herramientasRecomendadas = getStoredTextList(
    servicio.herramientasRecomendadas,
    'herramientas',
  )

  if (
    servicio.disponibilidad === disponibilidad
    && servicio.descripcion === descripcion
    && servicio.pasosProtocolo === pasosProtocolo
    && servicio.herramientasRecomendadas === herramientasRecomendadas
  ) {
    return servicio
  }

  return {
    ...servicio,
    disponibilidad,
    descripcion,
    pasosProtocolo,
    herramientasRecomendadas,
  }
}

function getStoredTextList(value, fieldName) {
  if (value === undefined) return []
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
    throw new Error(`La lista de ${fieldName} guardada no tiene un formato válido.`)
  }
  return value
}

function parseTextList(value) {
  return String(value ?? '')
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean)
}

function readServices() {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored !== null) {
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) {
      throw new Error('Los servicios guardados no tienen un formato válido.')
    }
    const migratedServices = parsed.map(addServiceDefaults)
    if (migratedServices.some((servicio, index) => servicio !== parsed[index])) {
      writeServices(migratedServices)
    }
    return migratedServices
  }

  const legacyStored = window.localStorage.getItem(LEGACY_STORAGE_KEY)
  if (legacyStored === null) {
    const servicesWithDefaults = initialServices.map(addServiceDefaults)
    writeServices(servicesWithDefaults)
    return servicesWithDefaults
  }

  const parsed = JSON.parse(legacyStored)
  if (!Array.isArray(parsed)) {
    throw new Error('Los servicios guardados no tienen un formato válido.')
  }

  const migratedExisting = parsed.map((servicio) => {
    if (previousSeedNames[servicio.id] !== servicio.nombre) return servicio
    return defaultServicesById.get(servicio.id)
  })

  const savedIds = new Set(migratedExisting.map((servicio) => servicio.id))
  const missingDefaults = initialServices.filter((servicio) => !savedIds.has(servicio.id))

  const migratedServices = [...migratedExisting, ...missingDefaults].map(addServiceDefaults)
  writeServices(migratedServices)
  return migratedServices
}

function writeServices(servicios) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(servicios))
}

function normalizeService(values) {
  return {
    nombre: values.nombre.trim(),
    descripcion: String(values.descripcion ?? '').trim(),
    pasosProtocolo: parseTextList(values.pasosProtocolo),
    herramientasRecomendadas: parseTextList(values.herramientasRecomendadas),
    tipo: values.tipo,
    disponibilidad: values.disponibilidad || availabilityStatuses[0],
    precioBase: Number(values.precioBase),
    horas: Number(values.horas),
    minutos: Number(values.minutos),
  }
}

function validateService(servicio, values) {
  if (!servicio.nombre) throw new Error('Ingresa el nombre del servicio.')
  if (servicio.nombre.length > 100) throw new Error('El nombre no puede superar 100 caracteres.')
  if (servicio.descripcion.length > 2000) {
    throw new Error('La descripción del procedimiento no puede superar 2000 caracteres.')
  }
  if (servicio.pasosProtocolo.join('\n').length > 4000) {
    throw new Error('El protocolo no puede superar 4000 caracteres.')
  }
  if (servicio.herramientasRecomendadas.join('\n').length > 2000) {
    throw new Error('La lista de herramientas no puede superar 2000 caracteres.')
  }
  if (!getMaintenanceTypes().includes(servicio.tipo)) throw new Error('Selecciona un tipo de mantenimiento válido.')
  if (!availabilityStatuses.includes(servicio.disponibilidad)) {
    throw new Error('Selecciona un estado de disponibilidad válido.')
  }
  if (values.precioBase === '' || values.horas === '' || values.minutos === '') {
    throw new Error('Ingresa el precio y el tiempo estimado del servicio.')
  }
  if (!Number.isFinite(servicio.precioBase) || servicio.precioBase < 0) {
    throw new Error('Ingresa un precio base válido.')
  }
  if (!Number.isInteger(servicio.horas) || servicio.horas < 0) {
    throw new Error('Ingresa una cantidad válida de horas.')
  }
  if (!Number.isInteger(servicio.minutos) || servicio.minutos < 0 || servicio.minutos > 59) {
    throw new Error('Los minutos deben estar entre 0 y 59.')
  }
}

export function getServicios() {
  return readServices()
}

export function createServicioRecord(values) {
  const servicios = readServices()
  const normalized = normalizeService(values)
  validateService(normalized, values)
  const created = {
    id: `SRV-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ...normalized,
  }
  writeServices([created, ...servicios])
  return created
}

export function updateServicioRecord(id, values) {
  const servicios = readServices()
  if (!servicios.some((servicio) => servicio.id === id)) {
    throw new Error('No se encontró el servicio que intentas actualizar.')
  }

  const normalized = normalizeService(values)
  validateService(normalized, values)
  const updated = { id, ...normalized }
  writeServices(servicios.map((servicio) => (
    servicio.id === id ? updated : servicio
  )))
  return updated
}

export function deleteServicioRecord(id) {
  const servicios = readServices()
  const deleted = servicios.find((servicio) => servicio.id === id)
  if (!deleted) {
    throw new Error('No se encontró el servicio que intentas eliminar.')
  }

  writeServices(servicios.filter((servicio) => servicio.id !== id))
  return deleted
}
