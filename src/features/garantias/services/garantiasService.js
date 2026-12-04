const STORAGE_KEY = 'atr-reclamaciones-garantias-v2'
const CATEGORIES = ['Servicio', 'Repuesto']
const STATUSES = [
  'Recibida',
  'En Revisión Técnica',
  'Aprobada (Procedente)',
  'Rechazada (No procedente)',
  'Cerrada',
]
const OPEN_STATUSES = ['Recibida', 'En Revisión Técnica']

export const CATEGORIAS_GARANTIA = [...CATEGORIES]
export const ESTADOS_GARANTIA = [...STATUSES, 'Anulada']

const formatLocalDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const subtractBusinessDays = (days) => {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  let remaining = days

  while (remaining > 0) {
    date.setDate(date.getDate() - 1)
    if (date.getDay() !== 0 && date.getDay() !== 6) remaining -= 1
  }

  return formatLocalDate(date)
}

const subtractCalendarDays = (days) => {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() - days)
  return formatLocalDate(date)
}

const DEMO_RECLAMACIONES = [
  {
    id: 'demo-reclamacion-1',
    idCaso: 'GAR-2023-142',
    cliente: 'Planta Procesadora Sur',
    sitio: 'Línea de Congelación A',
    equipo: 'Unidad de refrigeración',
    serieEquipo: 'REF-SUR-00142',
    tecnicoAsignado: 'Carlos Mendoza',
    especialidadTecnico: 'Especialista Frío Industrial',
    referenciaPrevia: 'REP-2023-082',
    tipoReferencia: 'Servicio',
    facturaOriginal: 'FAC-2023-00824',
    tecnicoTrabajoPrevio: 'Carlos Mendoza',
    fechaTrabajoPrevio: '2023-10-18',
    detalleTrabajoPrevio: 'Cambio de compresor y prueba de funcionamiento',
    motivo: 'Falla repetida del repuesto',
    fecha: subtractBusinessDays(4),
    categoria: 'Repuesto',
    estado: 'En Revisión Técnica',
    descripcion: 'Revisión de repuesto reportado como defectuoso.',
    respuestaSoporte: 'Se informó al cliente que la garantía está en revisión técnica.',
    dictamenTecnico: 'Pendiente de verificar la causa de la falla repetida.',
    solucionAcordada: '',
    observaciones: 'Coordinar visita técnica antes de aprobar el cambio.',
    fotos: [],
  },
  {
    id: 'demo-reclamacion-2',
    idCaso: 'GAR-2023-141',
    cliente: 'Distribuidora Central',
    sitio: 'Cámara Frigorífica 3',
    equipo: 'Sistema de refrigeración',
    serieEquipo: 'SYS-CEN-00087',
    tecnicoAsignado: 'Laura Gómez',
    especialidadTecnico: 'Especialista Frío Industrial',
    fecha: subtractBusinessDays(3),
    categoria: 'Servicio',
    estado: 'Recibida',
    descripcion: 'Solicitud de revisión del servicio realizado.',
    respuestaSoporte: '',
    dictamenTecnico: '',
    solucionAcordada: '',
    observaciones: '',
  },
  {
    id: 'demo-reclamacion-3',
    idCaso: 'GAR-2023-140',
    cliente: 'Almacenes La 14',
    sitio: 'Cámara de Frutas',
    equipo: 'Cámara de refrigeración',
    serieEquipo: 'CAM-LA14-00312',
    tecnicoAsignado: 'Andrés Ruiz',
    especialidadTecnico: 'Especialista en Instalaciones',
    fecha: subtractBusinessDays(2),
    categoria: 'Repuesto',
    estado: 'Recibida',
    descripcion: 'Solicitud asociada a un repuesto.',
    respuestaSoporte: '',
    dictamenTecnico: '',
    solucionAcordada: '',
    observaciones: '',
  },
  {
    id: 'demo-reclamacion-4',
    idCaso: 'GAR-2023-138',
    cliente: 'Supermercados El Rey',
    sitio: 'Exhibidor Lácteos',
    equipo: 'Exhibidor refrigerado',
    serieEquipo: 'EXH-REY-00125',
    tecnicoAsignado: 'Carlos Mendoza',
    especialidadTecnico: 'Especialista Frío Industrial',
    fecha: subtractCalendarDays(9),
    categoria: 'Repuesto',
    estado: 'Aprobada (Procedente)',
    descripcion: 'Reclamación aprobada.',
    respuestaSoporte: 'Se aprobó el reclamo y se acordó la reposición del componente.',
    dictamenTecnico: 'La falla corresponde a un defecto cubierto por garantía.',
    solucionAcordada: 'Cambio de pieza',
    observaciones: 'Gestionar entrega del repuesto al sitio.',
  },
  {
    id: 'demo-reclamacion-5',
    idCaso: 'GAR-2023-135',
    cliente: 'Frigorífico Andino',
    sitio: 'Túnel de Congelación',
    equipo: 'Túnel de congelación',
    serieEquipo: 'TUN-AND-00401',
    tecnicoAsignado: 'Laura Gómez',
    especialidadTecnico: 'Especialista Frío Industrial',
    fecha: subtractCalendarDays(14),
    categoria: 'Servicio',
    estado: 'Rechazada (No procedente)',
    descripcion: 'Reclamación revisada y no procedente.',
    respuestaSoporte: 'Se notificó al cliente el resultado y la documentación requerida.',
    dictamenTecnico: 'El equipo presenta desgaste por uso, fuera de cobertura.',
    solucionAcordada: 'Otra solución',
    observaciones: 'Ofrecer cotización para mantenimiento correctivo.',
  },
  {
    id: 'demo-reclamacion-6',
    idCaso: 'GAR-2026-145',
    cliente: 'Comercializadora del Pacífico',
    sitio: 'Cámara de Producto Terminado',
    equipo: 'Unidad condensadora',
    serieEquipo: 'CON-PAC-00445',
    tecnicoAsignado: 'Carlos Mendoza',
    especialidadTecnico: 'Especialista Frío Industrial',
    referenciaPrevia: 'SRV-2026-041',
    tipoReferencia: 'Servicio',
    facturaOriginal: 'FAC-2026-00145',
    tecnicoTrabajoPrevio: 'Carlos Mendoza',
    fechaTrabajoPrevio: '2026-02-10',
    detalleTrabajoPrevio: 'Mantenimiento preventivo y ajuste de presiones',
    motivo: 'Ruido anormal después del mantenimiento',
    fecha: subtractCalendarDays(20),
    categoria: 'Repuesto',
    estado: 'Cerrada',
    descripcion: 'Caso atendido y cerrado con reposición del componente.',
    respuestaSoporte: 'Se realizó la visita y se verificó el funcionamiento del equipo.',
    dictamenTecnico: 'El ruido correspondía a un soporte desgastado.',
    solucionAcordada: 'Cambio de soporte',
    observaciones: 'Cliente confirma cierre satisfactorio.',
    fotos: [],
  },
  {
    id: 'demo-reclamacion-7',
    idCaso: 'GAR-2026-146',
    cliente: 'Centro Logístico Norte',
    sitio: 'Cámara de Congelación B',
    equipo: 'Sistema de refrigeración',
    serieEquipo: 'SYS-NOR-00891',
    tecnicoAsignado: 'Laura Gómez',
    especialidadTecnico: 'Especialista Frío Industrial',
    referenciaPrevia: 'SRV-2026-058',
    tipoReferencia: 'Servicio',
    facturaOriginal: 'FAC-2026-00146',
    tecnicoTrabajoPrevio: 'Laura Gómez',
    fechaTrabajoPrevio: '2026-03-04',
    detalleTrabajoPrevio: 'Reparación de fuga en línea de succión',
    motivo: 'Falla de presión después de la reparación',
    fecha: subtractBusinessDays(3),
    categoria: 'Servicio',
    estado: 'En Revisión Técnica',
    descripcion: 'Reclamación en revisión por comportamiento irregular del sistema.',
    respuestaSoporte: 'Se programó visita de verificación con el técnico asignado.',
    dictamenTecnico: 'Pendiente de medición de presiones y estanqueidad.',
    solucionAcordada: '',
    observaciones: 'Validar condiciones de operación del cuarto frío.',
    fotos: [],
  },

  {
    id: 'demo-reclamacion-8',
    idCaso: 'GAR-2026-147',
    cliente: 'Hotel Costa Azul',
    sitio: 'Cocina Central',
    equipo: 'Unidad de refrigeración',
    serieEquipo: 'UNI-AZU-00218',
    tecnicoAsignado: 'Andrés Ruiz',
    especialidadTecnico: 'Especialista en Instalaciones',
    referenciaPrevia: 'SRV-2026-069',
    tipoReferencia: 'Servicio',
    facturaOriginal: 'FAC-2026-00147',
    tecnicoTrabajoPrevio: 'Andrés Ruiz',
    fechaTrabajoPrevio: '2026-03-12',
    detalleTrabajoPrevio: 'Cambio de termostato y calibración',
    motivo: 'Equipo no alcanza la temperatura programada',
    fecha: subtractBusinessDays(1),
    categoria: 'Repuesto',
    estado: 'Recibida',
    descripcion: 'Reclamación recibida por incumplimiento de temperatura.',
    respuestaSoporte: 'Caso registrado; pendiente asignación de visita.',
    dictamenTecnico: '',
    solucionAcordada: '',
    observaciones: 'Contactar al jefe de cocina para confirmar horario.',
    fotos: [],
  },
  {
    id: 'demo-reclamacion-9',
    idCaso: 'GAR-2026-148',
    cliente: 'Clínica Santa María',
    sitio: 'Área de Farmacia',
    equipo: 'Cámara de medicamentos',
    serieEquipo: 'CAM-SAN-00377',
    tecnicoAsignado: 'Laura Gómez',
    especialidadTecnico: 'Especialista Frío Industrial',
    referenciaPrevia: 'SRV-2026-072',
    tipoReferencia: 'Venta',
    facturaOriginal: 'FAC-2026-00148',
    tecnicoTrabajoPrevio: 'Laura Gómez',
    fechaTrabajoPrevio: '2026-02-28',
    detalleTrabajoPrevio: 'Instalación y puesta en marcha',
    motivo: 'Alarma de temperatura alta',
    fecha: subtractCalendarDays(7),
    categoria: 'Servicio',
    estado: 'Aprobada (Procedente)',
    descripcion: 'Garantía aprobada para revisión del sistema de control.',
    respuestaSoporte: 'Se aprobó la visita correctiva sin costo para el cliente.',
    dictamenTecnico: 'La falla está cubierta por la garantía del servicio.',
    solucionAcordada: 'Revisión y ajuste del controlador',
    observaciones: 'Programar intervención en horario de baja ocupación.',
    fotos: [],
  },
  {
    id: 'demo-reclamacion-10',
    idCaso: 'GAR-2026-149',
    cliente: 'Distribuidora El Trigal',
    sitio: 'Cámara de Perecederos',
    equipo: 'Evaporador industrial',
    serieEquipo: 'EVA-TRI-00604',
    tecnicoAsignado: 'Carlos Mendoza',
    especialidadTecnico: 'Especialista Frío Industrial',
    referenciaPrevia: 'SRV-2026-081',
    tipoReferencia: 'Servicio',
    facturaOriginal: 'FAC-2026-00149',
    tecnicoTrabajoPrevio: 'Carlos Mendoza',
    fechaTrabajoPrevio: '2026-01-22',
    detalleTrabajoPrevio: 'Limpieza de evaporador y revisión de ventiladores',
    motivo: 'Reclamación duplicada',
    fecha: subtractCalendarDays(25),
    categoria: 'Repuesto',
    estado: 'Anulada',
    motivoCancelacion: 'El cliente ya tenía un caso abierto por el mismo motivo.',
    descripcion: 'Reclamación anulada por duplicidad.',
    respuestaSoporte: 'Se informó al cliente que el caso se gestiona en la reclamación original.',
    dictamenTecnico: 'No aplica.',
    solucionAcordada: 'Cierre por duplicidad',
    observaciones: 'Mantener trazabilidad con el caso original.',
    fotos: [],
  },

]

function readStoredReclamaciones() {
  const stored = window.localStorage.getItem(STORAGE_KEY)

  if (stored === null) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_RECLAMACIONES))
    return DEMO_RECLAMACIONES
  }

  const parsed = JSON.parse(stored)
  if (!Array.isArray(parsed)) {
    throw new Error('Los datos guardados de reclamaciones no tienen un formato válido.')
  }

  return parsed
}

function writeReclamaciones(reclamaciones) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reclamaciones))
}

function normalizeReclamacion(values) {
  return {
    cliente: values.cliente.trim(),
    sitio: values.sitio.trim(),
    equipo: values.equipo.trim(),
    serieEquipo: values.serieEquipo?.trim() || '',
    tecnicoAsignado: values.tecnicoAsignado?.trim() || '',
    especialidadTecnico: values.especialidadTecnico?.trim() || '',
    referenciaPrevia: values.referenciaPrevia.trim(),
    tipoReferencia: values.tipoReferencia,
    facturaOriginal: values.facturaOriginal?.trim() || '',
    tecnicoTrabajoPrevio: values.tecnicoTrabajoPrevio?.trim() || '',
    fechaTrabajoPrevio: values.fechaTrabajoPrevio || '',
    detalleTrabajoPrevio: values.detalleTrabajoPrevio?.trim() || '',
    motivo: values.motivo.trim(),
    fecha: values.fecha,
    categoria: values.categoria,
    estado: values.estado,
    descripcion: values.descripcion.trim(),
    respuestaSoporte: values.respuestaSoporte?.trim() || '',
    dictamenTecnico: values.dictamenTecnico?.trim() || '',
    solucionAcordada: values.solucionAcordada?.trim() || '',
    observaciones: values.observaciones?.trim() || '',
    fotos: Array.isArray(values.fotos) ? values.fotos.slice(0, 3) : [],
  }
}

function validateReclamacion(values) {
  if (!values.cliente) throw new Error('Ingresa el nombre del cliente.')
  if (!values.sitio) throw new Error('Ingresa el sitio o equipo donde ocurrió el caso.')
  if (!values.equipo) throw new Error('Ingresa el equipo implicado.')
  if (!values.serieEquipo) throw new Error('Ingresa la serie del equipo.')
  if (!values.referenciaPrevia) throw new Error('Ingresa el número de la venta o servicio previo.')
  if (!['Venta', 'Servicio'].includes(values.tipoReferencia)) throw new Error('Selecciona si la reclamación se vincula a una venta o servicio.')
  if (!values.motivo) throw new Error('Ingresa el motivo de la reclamación.')
  if (!values.fecha) throw new Error('Selecciona la fecha de la reclamación.')
  if (!CATEGORIES.includes(values.categoria)) throw new Error('Selecciona una categoría válida.')
  if (!STATUSES.includes(values.estado)) throw new Error('Selecciona un estado válido.')
}

export function calculateBusinessDaysSince(dateValue, now = new Date()) {
  const [year, month, day] = dateValue.split('-').map(Number)
  const start = new Date(year, month - 1, day, 12)
  const end = new Date(now)
  end.setHours(12, 0, 0, 0)

  if (Number.isNaN(start.getTime()) || start >= end) return 0

  let businessDays = 0
  start.setDate(start.getDate() + 1)

  while (start <= end) {
    if (start.getDay() !== 0 && start.getDay() !== 6) businessDays += 1
    start.setDate(start.getDate() + 1)
  }

  return businessDays
}

export function isReclamacionAbierta(reclamacion) {
  return OPEN_STATUSES.includes(reclamacion.estado)
}

export function getReclamaciones() {
  return readStoredReclamaciones()
}

export function createReclamacionRecord(values) {
  const reclamaciones = readStoredReclamaciones()
  const normalized = normalizeReclamacion(values)
  validateReclamacion(normalized)
  const currentYear = new Date().getFullYear()
  const nextNumber = reclamaciones.reduce((maximum, reclamacion) => {
    const number = Number(reclamacion.idCaso.match(/(\d+)$/)?.[1]) || 0
    return Math.max(maximum, number)
  }, 0) + 1
  const created = {
    id: `reclamacion-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    idCaso: `GAR-${currentYear}-${nextNumber}`,
    ...normalized,
  }

  writeReclamaciones([created, ...reclamaciones])
  return created
}

export function updateReclamacionRecord(id, values) {
  const reclamaciones = readStoredReclamaciones()
  const existing = reclamaciones.find((reclamacion) => reclamacion.id === id)
  if (!existing) throw new Error('No se encontró la reclamación que intentas actualizar.')

  const normalized = normalizeReclamacion(values)
  validateReclamacion(normalized)
  const historialEstados = Array.isArray(existing.historialEstados)
    ? existing.historialEstados.slice()
    : []
  if (existing.estado !== normalized.estado) {
    historialEstados.push({
      estadoAnterior: existing.estado,
      estadoNuevo: normalized.estado,
      fecha: formatLocalDate(new Date()),
    })
  }
  const updated = { ...existing, ...normalized, historialEstados }
  writeReclamaciones(reclamaciones.map((reclamacion) => (
    reclamacion.id === id ? updated : reclamacion
  )))
  return updated
}

export function deleteReclamacionRecord(id) {
  const reclamaciones = readStoredReclamaciones()
  const deleted = reclamaciones.find((reclamacion) => reclamacion.id === id)
  if (!deleted) throw new Error('No se encontró la reclamación que intentas eliminar.')

  writeReclamaciones(reclamaciones.filter((reclamacion) => reclamacion.id !== id))
  return deleted
}

export function anularReclamacionRecord(id, motivo) {
  const reclamaciones = readStoredReclamaciones()
  const existing = reclamaciones.find((reclamacion) => reclamacion.id === id)
  if (!existing) throw new Error('No se encontró la reclamación que intentas anular.')

  const motivoCancelacion = motivo?.trim()
  if (!motivoCancelacion) throw new Error('Ingresa el motivo de cancelación.')

  const anulada = {
    ...existing,
    estado: 'Anulada',
    motivoCancelacion,
  }
  writeReclamaciones(reclamaciones.map((reclamacion) => (
    reclamacion.id === id ? anulada : reclamacion
  )))
  return anulada
}