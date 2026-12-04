/**
 * Datos mock de la Hoja de Vida de Equipos.
 *
 * Cuando exista backend, solo se reemplaza el cuerpo de estas funciones por
 * llamadas a la API (usando apiClient). Los componentes no cambian porque
 * siempre reciben las mismas props.
 */

const EQUIPOS = [
  {
    id: 'ART-2024-2050',
    nombre: 'Rack de Frío Cámara 5',
    descripcion:
      'Sistema de refrigeración centralizado para cámara de congelación, con dos compresores y tres evaporadores independientes por zona.',
    estado: 'Operativo',
    especificaciones: {
      marca: 'Bohn',
      modelo: 'MDS180-4T',
      tipoEquipo: 'Refrigeración industrial',
      numeroSerie: 'BH2050-2024',
      tipoGas: 'R-449A',
      capacidad: '18 HP',
      voltaje: '380-420V / 3Ph / 50Hz',
    },
    compresores: [
      {
        id: 1,
        marca: 'Copeland',
        modelo: 'ZB58KQE-TFD',
        numeroSerie: 'CP2050-1',
        tipoGas: 'R-449A',
        capacidad: '9 HP',
      },
      {
        id: 2,
        marca: 'Copeland',
        modelo: 'ZB58KQE-TFD',
        numeroSerie: 'CP2050-2',
        tipoGas: 'R-449A',
        capacidad: '9 HP',
      },
    ],
    evaporadores: [
      {
        id: 1,
        marca: 'Bohn',
        modelo: 'ADT-120',
        numeroSerie: 'BH2050-E1',
        tipoGas: 'R-449A',
        capacidad: '6 HP',
      },
      {
        id: 2,
        marca: 'Bohn',
        modelo: 'ADT-120',
        numeroSerie: 'BH2050-E2',
        tipoGas: 'R-449A',
        capacidad: '6 HP',
      },
      {
        id: 3,
        marca: 'Bohn',
        modelo: 'ADT-120',
        numeroSerie: 'BH2050-E3',
        tipoGas: 'R-449A',
        capacidad: '6 HP',
      },
    ],
    condensadores: [
      {
        id: 1,
        marca: 'Bohn',
        modelo: 'MDS180-C',
        numeroSerie: 'BH2050-C1',
        tipoGas: 'R-449A',
        capacidad: '18 HP',
        tipoVentilador: 'Axial',
        numeroVentiladores: 2,
      },
      {
        id: 2,
        marca: 'Bohn',
        modelo: 'MDS180-C',
        numeroSerie: 'BH2050-C2',
        tipoGas: 'R-449A',
        capacidad: '18 HP',
        tipoVentilador: 'Axial',
        numeroVentiladores: 2,
      },
    ],
    valvulas: [
      {
        id: 1,
        tipoValvula: 'Expansión termostática',
        marca: 'Danfoss',
        modelo: 'TEX-5',
        numeroSerie: 'DF2050-V1',
        tipoGas: 'R-449A',
        capacidad: '5 TR',
      },
      {
        id: 2,
        tipoValvula: 'Expansión electrónica',
        marca: 'Danfoss',
        modelo: 'ETS-6',
        numeroSerie: 'DF2050-V2',
        tipoGas: 'R-449A',
        capacidad: '6 TR',
      },
    ],
    tableros: [
      {
        id: 1,
        nombre: 'Tablero de fuerza principal',
        tipo: 'Fuerza',
        ubicacion: 'Cuarto técnico, pared norte',
        estado: 'Operativo',
        fechaRegistro: '2024-02-10',
        observaciones: 'Alimenta los dos compresores del rack.',
      },
      {
        id: 2,
        nombre: 'Tablero de control',
        tipo: 'Control',
        ubicacion: 'Cuarto técnico, pared sur',
        estado: 'Operativo',
        fechaRegistro: '2024-02-10',
        observaciones: 'Controla ventiladores y alarmas del sistema.',
      },
    ],
    notasTecnicas:
      'Equipo de demostración: incluye dos compresores y tres evaporadores para validar selectores, mediciones por componente y reportes técnicos.',
    asignacion: {
      empresa: 'Agroindustrias del Valle S.A.',
      planta: 'Planta de Congelados 3',
      ubicacion: 'Km 12 Vía Industrial, Bodega 8. Cali.',
      contacto: {
        nombre: 'Ing. Mariana Rojas',
        telefono: '+57 315 482 9031',
      },
    },
    salud: {
      vidaUtil: 96,
      proximoMantenimiento: { porcentaje: 42, etiqueta: 'En 38 días' },
      observacion:
        'Equipo de demostración con lecturas iniciales estables en los dos circuitos de compresión.',
    },
  },
  {
    id: 'ART-2023-8942',
    nombre: 'Compresor Scroll Copeland ZB114',
    descripcion:
      'Unidad condensadora industrial para media temperatura. Instalación en planta procesadora de alimentos.',
    estado: 'Operativo',
    especificaciones: {
      marca: 'Copeland',
      modelo: 'ZB114KCE-TFD',
      tipoEquipo: 'Refrigeración comercial',
      numeroSerie: '19C245678',
      tipoGas: 'R-404A',
      capacidad: '15 HP',
      voltaje: '380-420V / 3Ph / 50Hz',
    },
    evaporadores: [
      {
        id: 1,
        marca: 'Bohn',
        modelo: 'ADT-104',
        numeroSerie: 'BHADT-8942',
        tipoGas: 'R-404A',
        capacidad: '15 HP',
      },
    ],
    notasTecnicas:
      'Requiere revisión de nivel de aceite mineral cada 3 meses debido a la longitud extendida de la línea de líquido (>15m).',
    asignacion: {
      empresa: 'Frigoríficos del Norte S.A.',
      planta: 'Planta Procesadora C',
      ubicacion: 'Zona Industrial Sector 4, Nave 2. Santiago.',
      contacto: {
        nombre: 'Ing. Roberto Gómez',
        telefono: '+56 9 8765 4321',
      },
    },
    salud: {
      vidaUtil: 85,
      proximoMantenimiento: { porcentaje: 68, etiqueta: 'En 15 días' },
      observacion:
        'Presiones de alta y baja operando dentro de rangos nominales registrados en última medición.',
    },
  },
  {
    id: 'ART-2022-5518',
    nombre: 'Cuarto Frío Cámara 4',
    descripcion:
      'Cámara de congelación para producto terminado con control de temperatura redundante.',
    estado: 'En mantenimiento',
    especificaciones: {
      marca: 'Bohn',
      modelo: 'MDS125-3T',
      tipoEquipo: 'Congelación',
      numeroSerie: 'BH5521087',
      tipoGas: 'R-449A',
      capacidad: '9 HP',
      voltaje: '220-240V / 3Ph / 60Hz',
    },
    evaporadores: [
      {
        id: 1,
        marca: 'Bohn',
        modelo: 'ADT-104',
        numeroSerie: 'BH5521087-E1',
        tipoGas: 'R-449A',
        capacidad: '4.5 HP',
      },
      {
        id: 2,
        marca: 'Bohn',
        modelo: 'ADT-104',
        numeroSerie: 'BH5521087-E2',
        tipoGas: 'R-449A',
        capacidad: '4.5 HP',
      },
    ],
    compresores: [
      {
        id: 1,
        marca: 'Bitzer',
        modelo: '4FC-3.2Y',
        numeroSerie: 'BZ5521087-1',
        tipoGas: 'R-449A',
        capacidad: '5 HP',
      },
      {
        id: 2,
        marca: 'Bitzer',
        modelo: '4FC-3.2Y',
        numeroSerie: 'BZ5521087-2',
        tipoGas: 'R-449A',
        capacidad: '5 HP',
      },
    ],
    notasTecnicas:
      'Se detectó escarcha excesiva en el evaporador; revisar el temporizador de desescarche en la próxima visita.',
    asignacion: {
      empresa: 'Supermercados La Cosecha',
      planta: 'Sucursal Centro',
      ubicacion: 'Av. Libertad 1240, Galpón 3. Valencia.',
      contacto: {
        nombre: 'Lic. Mariana Ríos',
        telefono: '+58 412 555 0134',
      },
    },
    salud: {
      vidaUtil: 62,
      proximoMantenimiento: { porcentaje: 40, etiqueta: 'En 4 días' },
      observacion:
        'Equipo detenido para cambio del ventilador del evaporador; sin operación hasta cerrar la orden.',
    },
  },
  {
    id: 'ART-2021-3307',
    nombre: 'Unidad Condensadora Bohn MDS160',
    descripcion:
      'Sistema de condensación remota para línea de embotellado con operación continua.',
    estado: 'Operativo',
    especificaciones: {
      marca: 'Bohn',
      modelo: 'MDS160-3T',
      tipoEquipo: 'Refrigeración industrial',
      numeroSerie: 'BH3311204',
      tipoGas: 'R-507A',
      capacidad: '12 HP',
      voltaje: '380-420V / 3Ph / 50Hz',
    },
    evaporadores: [
      {
        id: 1,
        marca: 'Bohn',
        modelo: 'ADT-160',
        numeroSerie: 'BH3311204-E1',
        tipoGas: 'R-507A',
        capacidad: '6 HP',
      },
      {
        id: 2,
        marca: 'Bohn',
        modelo: 'ADT-160',
        numeroSerie: 'BH3311204-E2',
        tipoGas: 'R-507A',
        capacidad: '6 HP',
      },
    ],
    compresores: [
      {
        id: 1,
        marca: 'Copeland',
        modelo: 'ZB76KQE-TFD',
        numeroSerie: 'CP3311204-1',
        tipoGas: 'R-507A',
        capacidad: '6 HP',
      },
      {
        id: 2,
        marca: 'Copeland',
        modelo: 'ZB76KQE-TFD',
        numeroSerie: 'CP3311204-2',
        tipoGas: 'R-507A',
        capacidad: '6 HP',
      },
    ],
    notasTecnicas:
      'Programar análisis de aceite según recomendación del fabricante a las 2000 horas de operación.',
    asignacion: {
      empresa: 'Embotelladora Andina',
      planta: 'Línea de Producción 2',
      ubicacion: 'Parque Industrial Norte, Galpón 12. Quito.',
      contacto: {
        nombre: 'Ing. Paola Cárdenas',
        telefono: '+593 98 441 2277',
      },
    },
    salud: {
      vidaUtil: 74,
      proximoMantenimiento: { porcentaje: 30, etiqueta: 'En 26 días' },
      observacion:
        'Consumo eléctrico estable durante las últimas cuatro semanas de monitoreo continuo.',
    },
  },
  {
    id: 'ART-2023-1176',
    nombre: 'Vitrina Exhibidora True GDM-49',
    descripcion:
      'Exhibidor vertical de autoservicio para bebidas y lácteos en área de venta.',
    estado: 'Fuera de servicio',
    especificaciones: {
      marca: 'True',
      modelo: 'GDM-49-HC',
      tipoEquipo: 'Refrigeración comercial',
      numeroSerie: 'TR2370411',
      tipoGas: 'R-290',
      capacidad: '1/2 HP',
      voltaje: '115V / 1Ph / 60Hz',
    },
    evaporadores: [
      {
        id: 1,
        marca: 'True',
        modelo: 'EV-49',
        numeroSerie: 'TR2370411-E1',
        tipoGas: 'R-290',
        capacidad: '1/2 HP',
      },
    ],
    notasTecnicas:
      'Equipo retirado de operación por fuga en el circuito sellado; pendiente aprobación de reemplazo.',
    asignacion: {
      empresa: 'Distribuidora El Trigal',
      planta: 'Tienda Norte',
      ubicacion: 'Calle 5 con Av. Principal, Local 2. Barquisimeto.',
      contacto: {
        nombre: 'Sra. Carmen Pérez',
        telefono: '+58 424 337 9081',
      },
    },
    salud: {
      vidaUtil: 28,
      proximoMantenimiento: { porcentaje: 96, etiqueta: 'Vencido' },
      observacion:
        'Sin lectura de presiones: equipo fuera de servicio desde el 03 Oct 2023, a la espera de aprobación.',
    },
  },
  {
    id: 'ART-2025-3310',
    nombre: 'Condensador Remoto Bohn MDS90',
    descripcion:
      'Condensador remoto para cámara de refrigeración de productos lácteos, con control de presión y ventiladores axiales.',
    estado: 'Operativo',
    especificaciones: {
      marca: 'Bohn',
      modelo: 'MDS90-2T',
      tipoEquipo: 'Refrigeración comercial',
      numeroSerie: 'BH3310-2025',
      tipoGas: 'R-449A',
      capacidad: '8 HP',
      voltaje: '380-420V / 3Ph / 50Hz',
    },
    compresores: [
      {
        id: 1,
        marca: 'Copeland',
        modelo: 'ZB38KQE-TFD',
        numeroSerie: 'CP3310-1',
        tipoGas: 'R-449A',
        capacidad: '4 HP',
      },
    ],
    evaporadores: [
      {
        id: 1,
        marca: 'Bohn',
        modelo: 'ADT-90',
        numeroSerie: 'BH3310-E1',
        tipoGas: 'R-449A',
        capacidad: '4 HP',
      },
    ],
    condensadores: [
      {
        id: 1,
        marca: 'Bohn',
        modelo: 'MDS90-C',
        numeroSerie: 'BH3310-C1',
        tipoGas: 'R-449A',
        capacidad: '8 HP',
        tipoVentilador: 'Axial',
        numeroVentiladores: 2,
      },
    ],
    valvulas: [],
    tableros: [
      {
        id: 1,
        nombre: 'Tablero de fuerza del condensador',
        tipo: 'Fuerza',
        ubicacion: 'Cuarto técnico',
        estado: 'Operativo',
        fechaRegistro: '2025-01-18',
        observaciones: 'Controla los ventiladores del condensador remoto.',
      },
    ],
    notasTecnicas: 'Mantenimiento preventivo programado cada cuatro meses.',
    asignacion: {
      empresa: 'Lácteos La Sabana S.A.',
      planta: 'Planta de Frío 1',
      ubicacion: 'Calle 80 # 45-20, Bogotá.',
      contacto: {
        nombre: 'Ing. Paula Méndez',
        telefono: '+57 310 555 1201',
      },
    },
    salud: {
      vidaUtil: 92,
      proximoMantenimiento: { porcentaje: 25, etiqueta: 'Programado' },
      observacion: 'Equipo estable, sin novedades en la última inspección.',
    },
  },
  {
    id: 'ART-2025-3311',
    nombre: 'Evaporador Industrial Bohn ADT-160',
    descripcion:
      'Evaporador de alta capacidad para cámara de conservación de alimentos refrigerados.',
    estado: 'En mantenimiento',
    especificaciones: {
      marca: 'Bohn',
      modelo: 'ADT-160',
      tipoEquipo: 'Refrigeración industrial',
      numeroSerie: 'BH3311-2025',
      tipoGas: 'R-404A',
      capacidad: '12 HP',
      voltaje: '220-240V / 3Ph / 60Hz',
    },
    compresores: [
      {
        id: 1,
        marca: 'Copeland',
        modelo: 'ZB58KQE-TFD',
        numeroSerie: 'CP3311-1',
        tipoGas: 'R-404A',
        capacidad: '9 HP',
      },
    ],
    evaporadores: [
      {
        id: 1,
        marca: 'Bohn',
        modelo: 'ADT-160',
        numeroSerie: 'BH3311-E1',
        tipoGas: 'R-404A',
        capacidad: '12 HP',
      },
    ],
    condensadores: [],
    valvulas: [
      {
        id: 1,
        tipoValvula: 'Expansión termostática',
        marca: 'Danfoss',
        modelo: 'TEX-5',
        numeroSerie: 'DF3311-V1',
        tipoGas: 'R-404A',
        capacidad: '5 TR',
      },
    ],
    tableros: [
      {
        id: 1,
        nombre: 'Tablero de control del evaporador',
        tipo: 'Control',
        ubicacion: 'Cuarto de máquinas',
        estado: 'En revisión',
        fechaRegistro: '2025-02-03',
        observaciones: 'Pendiente cambio de contactor.',
      },
    ],
    notasTecnicas: 'Equipo en revisión por consumo elevado del motoventilador.',
    asignacion: {
      empresa: 'Alimentos del Caribe S.A.S.',
      planta: 'Planta de Conservación 2',
      ubicacion: 'Zona Franca, Bodega 14. Barranquilla.',
      contacto: {
        nombre: 'Jefe de mantenimiento Luis Rojas',
        telefono: '+57 301 444 7812',
      },
    },
    salud: {
      vidaUtil: 74,
      proximoMantenimiento: { porcentaje: 78, etiqueta: 'Próximo a vencer' },
      observacion: 'Se recomienda intervención preventiva durante esta semana.',
    },
  },

];

/**
 * Fila resumida de un equipo para la tabla del listado.
 * El último mantenimiento y el número de intervenciones salen de los reportes
 * técnicos del equipo (no hay datos duplicados en el mock).
 * @param {object} equipo registro completo de la hoja de vida
 * @returns {object}
 */
export function resumirEquipo(equipo) {
  const reportes = getReportesPorEquipo(equipo.id);

  return {
    id: equipo.id,
    nombre: equipo.nombre,
    marca: equipo.especificaciones.marca,
    modelo: equipo.especificaciones.modelo,
    tipoEquipo: equipo.especificaciones.tipoEquipo ?? '',
    compresores: equipo.compresores?.length ?? 1,
    evaporadores: equipo.evaporadores?.length ?? 0,
    condensadores: equipo.condensadores?.length ?? 0,
    valvulas: equipo.valvulas?.length ?? 0,
    tableros: equipo.tableros?.length ?? 0,
    estado: equipo.estado,
    empresa: equipo.asignacion.empresa,
    planta: equipo.asignacion.planta,
    ultimoMantenimiento: reportes[0]?.fechaEjecucion ?? 'Sin reportes',
    intervenciones: reportes.length,
  };
}

/**
 * Filas resumidas que consume la tabla del listado.
 * @returns {Array<object>}
 */
export function getHojaVidaRecords() {
  return EQUIPOS.map(resumirEquipo);
}

/**
 * Registro completo de un equipo para la vista de detalle.
 * @param {string} id
 * @returns {object|null}
 */
// Equipos del mock antiguo no traen `compresores`/`evaporadores`: se normalizan.
function conComponentes(equipo) {
  if (!equipo) return null;

  const evaporadores = Array.isArray(equipo.evaporadores) ? equipo.evaporadores : [];
  const condensadores = Array.isArray(equipo.condensadores) ? equipo.condensadores : [];
  const valvulas = Array.isArray(equipo.valvulas) ? equipo.valvulas : [];
  const tableros = Array.isArray(equipo.tableros) ? equipo.tableros : [];

  if (Array.isArray(equipo.compresores) && equipo.compresores.length > 0) {
    return { ...equipo, evaporadores, condensadores, valvulas, tableros };
  }

  const { marca, modelo, numeroSerie, tipoGas, capacidad } = equipo.especificaciones;

  return {
    ...equipo,
    compresores: [{ id: 1, marca, modelo, numeroSerie, tipoGas, capacidad }],
    evaporadores,
    condensadores,
    valvulas,
    tableros,
  };
}

export function getHojaVidaRegistro(id) {
  return conComponentes(EQUIPOS.find((equipo) => equipo.id === id) ?? null);
}


/* ---------------------------------------------------------------------------
 * Reportes técnicos (historial de mantenimiento del equipo)
 * Tablas: reportes_tecnicos + agenda + detalle_general_presiones +
 * detalle_general_operacion + reporte_mediciones_electricas +
 * detalle_evaporador + detalle_condensador + detalle_valvula
 * ------------------------------------------------------------------------- */

// Campos de la tabla `agenda` que se muestran en la ficha del reporte.
export const CAMPOS_AGENDA = [
  { key: 'equipo', label: 'Equipo' },
  { key: 'cliente', label: 'Cliente' },
  { key: 'tecnico', label: 'Técnico' },
  { key: 'servicio', label: 'Servicio' },
  { key: 'estado', label: 'Estado' },
  { key: 'fechaProgramada', label: 'Fecha programada' },
];

// Metadatos de cada tabla de detalle relacionada con reportes_tecnicos.
export const SECCIONES_REPORTE = [
  {
    key: 'presiones',
    label: 'General Presiones',
    campos: [
      { key: 'presionSuccion', label: 'Presión de succión', sufijo: ' psi' },
      { key: 'presionDescarga', label: 'Presión de descarga', sufijo: ' psi' },
      { key: 'presionAceiteOp', label: 'Presión de aceite (operación)', sufijo: ' psi' },
      { key: 'nivelAceite', label: 'Nivel de aceite', sufijo: ' %' },
      { key: 'colorAceite', label: 'Color de aceite' },
      { key: 'nivelRefrigerante', label: 'Nivel de refrigerante', sufijo: ' %' },
      { key: 'relacionCompresion', label: 'Relación de compresión', sufijo: ':1' },
      { key: 'temperaturaSuccion', label: 'Temperatura de succión', sufijo: ' °C' },
      { key: 'temperaturaDescarga', label: 'Temperatura de descarga', sufijo: ' °C' },
    ],
  },
  {
    key: 'operacion',
    label: 'General Operación',
    campos: [
      { key: 'revisionSoportes', label: 'Revisión de soportes', tipo: 'booleano', positivo: true },
      { key: 'revisionVibraciones', label: 'Revisión de vibraciones', tipo: 'booleano', positivo: true },
      { key: 'estadoValvulasServicio', label: 'Estado válvulas de servicio' },
      {
        key: 'inspeccionCalibracionPresostatos',
        label: 'Calibración de presostatos',
        tipo: 'booleano',
        positivo: true,
      },
      { key: 'ruidosExtranos', label: 'Ruidos extraños', tipo: 'booleano', positivo: false },
      { key: 'diametroTuberia', label: 'Diámetro de tubería' },
    ],
  },
  {
    key: 'electrico',
    label: 'General Eléctrico',
    campos: [
      { key: 'voltajeRs', label: 'Voltaje R-S', sufijo: ' V' },
      { key: 'voltajeRt', label: 'Voltaje R-T', sufijo: ' V' },
      { key: 'voltajeSt', label: 'Voltaje S-T', sufijo: ' V' },
      { key: 'voltajeControl', label: 'Voltaje de control', sufijo: ' V' },
      { key: 'corrienteIr', label: 'Corriente I-R', sufijo: ' A' },
      { key: 'corrienteIs', label: 'Corriente I-S', sufijo: ' A' },
      { key: 'corrienteIt', label: 'Corriente I-T', sufijo: ' A' },
    ],
  },
  {
    key: 'evaporador',
    label: 'Evaporador',
    campos: [
      { key: 'evaporadorMotor', label: 'Motor del evaporador' },
      { key: 'evaporadorLimpieza', label: 'Limpieza de evaporador', tipo: 'booleano', positivo: true },
      {
        key: 'evaporadorMotoventiladores',
        label: 'Motoventiladores de evaporador',
        tipo: 'booleano',
        positivo: true,
      },
      { key: 'evaporadorDeshielo', label: 'Sistema de deshielo', tipo: 'booleano', positivo: true },
      { key: 'evaporadorDrenaje', label: 'Drenaje', tipo: 'booleano', positivo: true },
      { key: 'temperaturaRetorno', label: 'Temperatura de retorno', sufijo: ' °C' },
      { key: 'temperaturaSuministro', label: 'Temperatura de suministro', sufijo: ' °C' },
    ],
  },
  {
    key: 'condensador',
    label: 'Condensador',
    campos: [
      { key: 'condensadorLimpieza', label: 'Limpieza del serpentín', tipo: 'booleano', positivo: true },
      { key: 'condensadorMotoventiladores', label: 'Estado de motoventiladores' },
      { key: 'temperaturaAireEntrada', label: 'Temperatura aire de entrada', sufijo: ' °C' },
      { key: 'temperaturaAireSalida', label: 'Temperatura aire de salida / descarga', sufijo: ' °C' },
      { key: 'estadoFisico', label: 'Estado físico' },
      { key: 'condensadorRuidosExtranos', label: 'Ruidos extraños', tipo: 'booleano', positivo: false },
      { key: 'condensadorVibraciones', label: 'Vibraciones', tipo: 'booleano', positivo: false },
    ],
  },
  {
    key: 'valvula',
    label: 'Válvula',
    campos: [
      { key: 'estadoFuncionamiento', label: 'Estado / funcionamiento' },
      { key: 'escarchaOHieloAnormal', label: 'Escarcha o hielo anómalo', tipo: 'booleano', positivo: false },
      { key: 'fugasVisibles', label: 'Fugas visibles', tipo: 'booleano', positivo: false },
      { key: 'sobrecalentamiento', label: 'Sobrecalentamiento', sufijo: ' °C' },
      { key: 'subenfriamiento', label: 'Subenfriamiento', sufijo: ' °C' },
      { key: 'observaciones', label: 'Observaciones' },
    ],
  },
  {
    key: 'tablero',
    label: 'Tablero',
    campos: [
      { key: 'reaprieteConexiones', label: 'Reapriete de conexiones', tipo: 'booleano', positivo: true },
      { key: 'limpiezaContactores', label: 'Limpieza de contactores', tipo: 'booleano', positivo: true },
      { key: 'estadoCableado', label: 'Estado del cableado' },
      { key: 'guardamotores', label: 'Guardamotores', tipo: 'booleano', positivo: true },
      { key: 'temperaturaContactores', label: 'Temperatura de contactores', sufijo: ' °C' },
      { key: 'temporizadores', label: 'Temporizadores', tipo: 'booleano', positivo: true },
      { key: 'controlTemperatura', label: 'Control de temperatura', tipo: 'booleano', positivo: true },
      { key: 'protectorFase', label: 'Protector de fase', tipo: 'booleano', positivo: true },
      { key: 'observaciones', label: 'Observaciones' },
    ],
  },
];

// Secciones que se miden por compresor y las que se miden por componente.
export const SECCIONES_COMPRESOR = SECCIONES_REPORTE.filter(
  (seccion) => !['evaporador', 'condensador', 'valvula', 'tablero'].includes(seccion.key),
);

export const SECCION_ELECTRICO =
  SECCIONES_REPORTE.find((seccion) => seccion.key === 'electrico') ?? null;

export const SECCION_EVAPORADOR =
  SECCIONES_REPORTE.find((seccion) => seccion.key === 'evaporador') ?? null;

export const SECCION_CONDENSADOR =
  SECCIONES_REPORTE.find((seccion) => seccion.key === 'condensador') ?? null;

export const SECCION_VALVULA =
  SECCIONES_REPORTE.find((seccion) => seccion.key === 'valvula') ?? null;

export const SECCION_TABLERO =
  SECCIONES_REPORTE.find((seccion) => seccion.key === 'tablero') ?? null;

// Registros de `reportes_tecnicos` con sus tablas relacionadas anidadas.
const REPORTES = [
  {
    "id": 106,
    "agendaId": 19,
    "fechaEjecucion": "15 Nov 2026",
    "evidenciaUrl": "evidencias/ART-2024-2050-reporte-106.jpg",
    "observaciones": "Mantenimiento preventivo completo del rack: se intervinieron los dos compresores y los tres evaporadores. Sin fugas ni alarmas activas al cierre.",
    "agenda": {
      "id": 19,
      "equipoId": "ART-2024-2050",
      "equipo": "Rack de Frío Cámara 5",
      "compresorId": 1,
      "compresor": "Copeland ZB58KQE-TFD · CP2050-1",
      "compresoresIds": [
        1,
        2
      ],
      "compresores": [
        "Copeland ZB58KQE-TFD · CP2050-1",
        "Copeland ZB58KQE-TFD · CP2050-2"
      ],
      "evaporadorId": 1,
      "evaporador": "Bohn ADT-120 · BH2050-E1",
      "evaporadoresIds": [
        1,
        2,
        3
      ],
      "evaporadores": [
        "Bohn ADT-120 · BH2050-E1",
        "Bohn ADT-120 · BH2050-E2",
        "Bohn ADT-120 · BH2050-E3"
      ],
      "cliente": "Agroindustrias del Valle S.A.",
      "empleadoId": 5,
      "tecnico": "Luis Méndez",
      "servicioId": 7,
      "servicio": "Mantenimiento preventivo",
      "fechaProgramada": "15 Nov 2026",
      "estado": "Completada",
      "observaciones": "Se coordinó parada parcial por circuitos para no afectar la cadena de frío."
    },
    "presiones": {
      "id": 26,
      "presionSuccion": 46,
      "presionDescarga": 214,
      "presionAceiteOp": 43,
      "nivelAceite": 78,
      "colorAceite": "Ámbar claro",
      "nivelRefrigerante": 92,
      "relacionCompresion": 4.3,
      "temperaturaSuccion": 9,
      "temperaturaDescarga": 72
    },
    "operacion": {
      "id": 23,
      "revisionSoportes": true,
      "revisionVibraciones": true,
      "estadoValvulasServicio": "Abiertas",
      "inspeccionCalibracionPresostatos": true,
      "ruidosExtranos": false,
      "diametroTuberia": "7/8\""
    },
    "electrico": {
      "id": 31,
      "voltajeRs": 381,
      "voltajeRt": 380,
      "voltajeSt": 382,
      "voltajeControl": 220,
      "corrienteIr": 14.8,
      "corrienteIs": 14.6,
      "corrienteIt": 15
    },
    "evaporador": {
      "id": 14,
      "evaporadorMotor": "Operativo",
      "evaporadorLimpieza": true,
      "evaporadorMotoventiladores": true,
      "evaporadorDeshielo": true,
      "evaporadorDrenaje": true,
      "temperaturaRetorno": 2,
      "temperaturaSuministro": -18
    },
    "condensador": {
      "id": 1,
      "condensadorLimpieza": true,
      "condensadorMotoventiladores": "Operativo",
      "temperaturaAireEntrada": 31,
      "temperaturaAireSalida": 46,
      "estadoFisico": "Bueno",
      "condensadorRuidosExtranos": false,
      "condensadorVibraciones": false
    },
    "valvula": {
      "id": 1,
      "estadoFuncionamiento": "Operativa",
      "escarchaOHieloAnormal": false,
      "fugasVisibles": false,
      "sobrecalentamiento": 6,
      "subenfriamiento": 4,
      "observaciones": "Válvula de expansión estable, sin fugas visibles."
    },
    "tablero": {
      "id": 11,
      "reaprieteConexiones": true,
      "limpiezaContactores": true,
      "estadoCableado": "Bueno",
      "guardamotores": true,
      "temperaturaContactores": 37,
      "temporizadores": true,
      "controlTemperatura": true,
      "protectorFase": true,
      "observaciones": "Tablero sin hallazgos relevantes."
    },
    "mediciones": [
      {
        "compresorId": 1,
        "compresor": "Copeland ZB58KQE-TFD · CP2050-1",
        "presiones": {
          "id": 26,
          "presionSuccion": 46,
          "presionDescarga": 214,
          "presionAceiteOp": 43,
          "nivelAceite": 78,
          "colorAceite": "Ámbar claro",
          "nivelRefrigerante": 92,
          "relacionCompresion": 4.3,
          "temperaturaSuccion": 9,
          "temperaturaDescarga": 72
        },
        "operacion": {
          "id": 23,
          "revisionSoportes": true,
          "revisionVibraciones": true,
          "estadoValvulasServicio": "Abiertas",
          "inspeccionCalibracionPresostatos": true,
          "ruidosExtranos": false,
          "diametroTuberia": "7/8\""
        },
        "electrico": {
          "id": 31,
          "voltajeRs": 381,
          "voltajeRt": 380,
          "voltajeSt": 382,
          "voltajeControl": 220,
          "corrienteIr": 14.8,
          "corrienteIs": 14.6,
          "corrienteIt": 15
        }
      },
      {
        "compresorId": 2,
        "compresor": "Copeland ZB58KQE-TFD · CP2050-2",
        "presiones": {
          "id": 27,
          "presionSuccion": 44,
          "presionDescarga": 212,
          "presionAceiteOp": 42,
          "nivelAceite": 74,
          "colorAceite": "Ámbar claro",
          "nivelRefrigerante": 90,
          "relacionCompresion": 4.5,
          "temperaturaSuccion": 10,
          "temperaturaDescarga": 74
        },
        "operacion": {
          "id": 24,
          "revisionSoportes": true,
          "revisionVibraciones": true,
          "estadoValvulasServicio": "Abiertas",
          "inspeccionCalibracionPresostatos": true,
          "ruidosExtranos": false,
          "diametroTuberia": "7/8\""
        },
        "electrico": {
          "voltajeRs": 380,
          "voltajeRt": 381,
          "voltajeSt": 379,
          "voltajeControl": null,
          "corrienteIr": 14.5,
          "corrienteIs": 14.7,
          "corrienteIt": 14.4
        }
      }
    ],
    "medicionesEvaporadores": [
      {
        "evaporadorId": 1,
        "evaporador": "Bohn ADT-120 · BH2050-E1",
        "datos": {
          "id": 14,
          "evaporadorMotor": "Operativo",
          "evaporadorLimpieza": true,
          "evaporadorMotoventiladores": true,
          "evaporadorDeshielo": true,
          "evaporadorDrenaje": true
        }
      },
      {
        "evaporadorId": 2,
        "evaporador": "Bohn ADT-120 · BH2050-E2",
        "datos": {
          "id": 15,
          "evaporadorMotor": "Operativo",
          "evaporadorLimpieza": true,
          "evaporadorMotoventiladores": true,
          "evaporadorDeshielo": true,
          "evaporadorDrenaje": true
        }
      },
      {
        "evaporadorId": 3,
        "evaporador": "Bohn ADT-120 · BH2050-E3",
        "datos": {
          "id": 16,
          "evaporadorMotor": "Operativo",
          "evaporadorLimpieza": true,
          "evaporadorMotoventiladores": true,
          "evaporadorDeshielo": true,
          "evaporadorDrenaje": true
        }
      }
    ],
    "medicionesCondensadores": [
      {
        "condensadorId": 1,
        "condensador": "Bohn MDS180-C · BH2050-C1",
        "datos": {
          "id": 41,
          "condensadorLimpieza": true,
          "condensadorMotoventiladores": "Operativo",
          "temperaturaAireEntrada": 31,
          "temperaturaAireSalida": 46,
          "estadoFisico": "Bueno",
          "condensadorRuidosExtranos": false,
          "condensadorVibraciones": false
        }
      },
      {
        "condensadorId": 2,
        "condensador": "Bohn MDS180-C · BH2050-C2",
        "datos": {
          "id": 42,
          "condensadorLimpieza": true,
          "condensadorMotoventiladores": "Operativo",
          "temperaturaAireEntrada": 32,
          "temperaturaAireSalida": 47,
          "estadoFisico": "Bueno",
          "condensadorRuidosExtranos": false,
          "condensadorVibraciones": false
        }
      }
    ],
    "medicionesValvulas": [
      {
        "valvulaId": 1,
        "valvula": "Danfoss TEX-5 · DF2050-V1",
        "datos": {
          "id": 51,
          "estadoFuncionamiento": "Operativa",
          "escarchaOHieloAnormal": false,
          "fugasVisibles": false,
          "sobrecalentamiento": 6,
          "subenfriamiento": 4,
          "observaciones": "Válvula termostática estable."
        }
      },
      {
        "valvulaId": 2,
        "valvula": "Danfoss ETS-6 · DF2050-V2",
        "datos": {
          "id": 52,
          "estadoFuncionamiento": "Operativa",
          "escarchaOHieloAnormal": false,
          "fugasVisibles": false,
          "sobrecalentamiento": 5,
          "subenfriamiento": 3,
          "observaciones": "Válvula electrónica con respuesta estable."
        }
      }
    ],
    "medicionesTableros": [
      {
        "tableroId": 1,
        "tablero": "Tablero de fuerza principal",
        "datos": {
          "id": 61,
          "reaprieteConexiones": true,
          "limpiezaContactores": true,
          "estadoCableado": "Bueno",
          "guardamotores": true,
          "temperaturaContactores": 37,
          "temporizadores": true,
          "controlTemperatura": true,
          "protectorFase": true,
          "observaciones": "Tablero sin hallazgos."
        }
      },
      {
        "tableroId": 2,
        "tablero": "Tablero de control",
        "datos": {
          "id": 62,
          "reaprieteConexiones": true,
          "limpiezaContactores": true,
          "estadoCableado": "Bueno",
          "guardamotores": true,
          "temperaturaContactores": 41,
          "temporizadores": true,
          "controlTemperatura": true,
          "protectorFase": true,
          "observaciones": "Control de ventiladores estable."
        }
      }
    ],

    "medicionesElectricas": [
      {
        "tipoElemento": "compresor",
        "elementoId": 1,
        "id": 31,
        "voltajeRs": 381,
        "voltajeRt": 380,
        "voltajeSt": 382,
        "voltajeControl": 220,
        "corrienteIr": 14.8,
        "corrienteIs": 14.6,
        "corrienteIt": 15
      },
      {
        "tipoElemento": "compresor",
        "elementoId": 2,
        "id": 32,
        "voltajeRs": 380,
        "voltajeRt": 381,
        "voltajeSt": 379,
        "voltajeControl": 219,
        "corrienteIr": 14.5,
        "corrienteIs": 14.7,
        "corrienteIt": 14.4
      },
      {
        "tipoElemento": "evaporador",
        "elementoId": 1,
        "id": 33,
        "voltajeRs": 220,
        "voltajeRt": 219,
        "voltajeSt": 221,
        "voltajeControl": 220,
        "corrienteIr": 3.2,
        "corrienteIs": 3.1,
        "corrienteIt": 3.3
      },
      {
        "tipoElemento": "evaporador",
        "elementoId": 2,
        "id": 34,
        "voltajeRs": 219,
        "voltajeRt": 220,
        "voltajeSt": 218,
        "voltajeControl": 220,
        "corrienteIr": 3.4,
        "corrienteIs": 3.3,
        "corrienteIt": 3.5
      },
      {
        "tipoElemento": "evaporador",
        "elementoId": 3,
        "id": 35,
        "voltajeRs": 220,
        "voltajeRt": 220,
        "voltajeSt": 219,
        "voltajeControl": 220,
        "corrienteIr": 3.1,
        "corrienteIs": 3.2,
        "corrienteIt": 3.0
      },
      {
        "tipoElemento": "condensador",
        "elementoId": 1,
        "id": 36,
        "voltajeRs": 380,
        "voltajeRt": 380,
        "voltajeSt": 381,
        "voltajeControl": 220,
        "corrienteIr": 4.8,
        "corrienteIs": 4.7,
        "corrienteIt": 4.9
      },
      {
        "tipoElemento": "condensador",
        "elementoId": 2,
        "id": 37,
        "voltajeRs": 379,
        "voltajeRt": 380,
        "voltajeSt": 380,
        "voltajeControl": 220,
        "corrienteIr": 4.6,
        "corrienteIs": 4.5,
        "corrienteIt": 4.7
      },
      {
        "tipoElemento": "valvula",
        "elementoId": 2,
        "id": 38,
        "voltajeRs": 24,
        "voltajeRt": 24,
        "voltajeSt": 24,
        "voltajeControl": 24,
        "corrienteIr": 0.8,
        "corrienteIs": 0.8,
        "corrienteIt": 0.9
      },
      {
        "tipoElemento": "tablero",
        "elementoId": 1,
        "id": 39,
        "voltajeRs": 380,
        "voltajeRt": 381,
        "voltajeSt": 380,
        "voltajeControl": 220,
        "corrienteIr": 5.2,
        "corrienteIs": 5.1,
        "corrienteIt": 5.3
      },
      {
        "tipoElemento": "tablero",
        "elementoId": 2,
        "id": 40,
        "voltajeRs": 220,
        "voltajeRt": 220,
        "voltajeSt": 221,
        "voltajeControl": 24,
        "corrienteIr": 1.2,
        "corrienteIs": 1.1,
        "corrienteIt": 1.3
      }
    ]
  },
  {
    "id": 101,
    "agendaId": 14,
    "fechaEjecucion": "12 Nov 2023",
    "evidenciaUrl": "evidencias/ART-2023-8942-reporte-101.jpg",
    "observaciones": "Equipo operando dentro de los parámetros del fabricante. Se recomienda mantener la revisión trimestral del nivel de aceite.",
    "agenda": {
      "id": 14,
      "equipoId": "ART-2023-8942",
      "equipo": "Compresor Scroll Copeland ZB114",
      "compresorId": 1,
      "compresor": "Copeland ZB114KCE-TFD · 19C245678",
      "evaporadorId": 1,
      "evaporador": "Bohn ADT-104 · BHADT-8942",
      "evaporadoresIds": [
        1
      ],
      "evaporadores": [
        "Bohn ADT-104 · BHADT-8942"
      ],
      "cliente": "Frigoríficos del Norte S.A.",
      "empleadoId": 3,
      "tecnico": "Carlos Mendoza",
      "servicioId": 7,
      "servicio": "Mantenimiento preventivo",
      "fechaProgramada": "12 Nov 2023",
      "estado": "Completada",
      "observaciones": "Ingreso autorizado a planta C en horario de baja carga."
    },
    "presiones": {
      "id": 21,
      "presionSuccion": 62,
      "presionDescarga": 245,
      "presionAceiteOp": 48,
      "nivelAceite": 75,
      "colorAceite": "Ámbar claro",
      "nivelRefrigerante": 95,
      "relacionCompresion": 3.9,
      "temperaturaSuccion": 8,
      "temperaturaDescarga": 71
    },
    "operacion": {
      "id": 18,
      "revisionSoportes": true,
      "revisionVibraciones": true,
      "estadoValvulasServicio": "Abiertas",
      "inspeccionCalibracionPresostatos": true,
      "ruidosExtranos": false,
      "diametroTuberia": "7/8\""
    },
    "evaporador": {
      "id": 9,
      "evaporadorMotor": "Operativo",
      "evaporadorLimpieza": true,
      "evaporadorMotoventiladores": true,
      "evaporadorDeshielo": true,
      "evaporadorDrenaje": true
    },
    "tablero": {
      "id": 6,
      "reaprieteConexiones": true,
      "limpiezaContactores": true,
      "estadoCableado": "Bueno",
      "guardamotores": true,
      "temperaturaContactores": 38,
      "temporizadores": true,
      "controlTemperatura": true,
      "protectorFase": true,
      "observaciones": ""
    },
    "electrico": {
      "voltajeRs": 381,
      "voltajeRt": 380,
      "voltajeSt": 382,
      "voltajeControl": null,
      "corrienteIr": 12.4,
      "corrienteIs": 12.1,
      "corrienteIt": 12.6
    },
    "mediciones": [],
    "medicionesEvaporadores": [],
    "medicionesElectricas": [
      {
        "tipoElemento": "compresor",
        "elementoId": 1,
        "voltajeRs": 381,
        "voltajeRt": 380,
        "voltajeSt": 382,
        "voltajeControl": null,
        "corrienteIr": 12.4,
        "corrienteIs": 12.1,
        "corrienteIt": 12.6
      }
    ]
  },
  {
    "id": 102,
    "agendaId": 15,
    "fechaEjecucion": "18 Dic 2023",
    "evidenciaUrl": "evidencias/ART-2022-5518-reporte-102.jpg",
    "observaciones": "Se detecta motor del evaporador con desgaste y condensador obstruido. Se solicita cambio de motor y limpieza profunda.",
    "agenda": {
      "id": 15,
      "equipoId": "ART-2022-5518",
      "equipo": "Cuarto Frío Cámara 4",
      "compresorId": 2,
      "compresor": "Bitzer 4FC-3.2Y · BZ5521087-2",
      "evaporadorId": 1,
      "evaporador": "Bohn ADT-104 · BH5521087-E1",
      "evaporadoresIds": [
        1,
        2
      ],
      "evaporadores": [
        "Bohn ADT-104 · BH5521087-E1",
        "Bohn ADT-104 · BH5521087-E2"
      ],
      "cliente": "Supermercados La Cosecha",
      "empleadoId": 5,
      "tecnico": "Luis Méndez",
      "servicioId": 9,
      "servicio": "Correctivo - cambio de ventilador",
      "fechaProgramada": "18 Dic 2023",
      "estado": "En ejecución",
      "observaciones": "Equipo en operación provisional con alarma de temperatura activa."
    },
    "presiones": {
      "id": 22,
      "presionSuccion": 38,
      "presionDescarga": 198,
      "presionAceiteOp": 41,
      "nivelAceite": 60,
      "colorAceite": "Ámbar oscuro",
      "nivelRefrigerante": 70,
      "relacionCompresion": 5.2,
      "temperaturaSuccion": 12,
      "temperaturaDescarga": 88
    },
    "operacion": {
      "id": 19,
      "revisionSoportes": true,
      "revisionVibraciones": false,
      "estadoValvulasServicio": "Cerradas",
      "inspeccionCalibracionPresostatos": false,
      "ruidosExtranos": true,
      "diametroTuberia": "1/2\""
    },
    "evaporador": {
      "id": 10,
      "evaporadorMotor": "Requiere cambio",
      "evaporadorLimpieza": false,
      "evaporadorMotoventiladores": false,
      "evaporadorDeshielo": true,
      "evaporadorDrenaje": true
    },
    "medicionesEvaporadores": [
      {
        "evaporadorId": 1,
        "evaporador": "Bohn ADT-104 · BH5521087-E1",
        "datos": {
          "id": 10,
          "evaporadorMotor": "Requiere cambio",
          "evaporadorLimpieza": false,
          "evaporadorMotoventiladores": false,
          "evaporadorDeshielo": true,
          "evaporadorDrenaje": true
        }
      },
      {
        "evaporadorId": 2,
        "evaporador": "Bohn ADT-104 · BH5521087-E2",
        "datos": {
          "id": 101,
          "evaporadorMotor": "Operativo",
          "evaporadorLimpieza": true,
          "evaporadorMotoventiladores": true,
          "evaporadorDeshielo": true,
          "evaporadorDrenaje": true
        }
      }
    ],
    "tablero": {
      "id": 7,
      "reaprieteConexiones": true,
      "limpiezaContactores": false,
      "estadoCableado": "Bueno",
      "guardamotores": true,
      "temperaturaContactores": 52,
      "temporizadores": false,
      "controlTemperatura": true,
      "protectorFase": true,
      "observaciones": ""
    },
    "electrico": {
      "voltajeRs": 219,
      "voltajeRt": 220,
      "voltajeSt": 221,
      "voltajeControl": null,
      "corrienteIr": 18.2,
      "corrienteIs": 18,
      "corrienteIt": 18.4
    },
    "mediciones": [],
    "medicionesElectricas": [
      {
        "tipoElemento": "compresor",
        "elementoId": 2,
        "voltajeRs": 219,
        "voltajeRt": 220,
        "voltajeSt": 221,
        "voltajeControl": null,
        "corrienteIr": 18.2,
        "corrienteIs": 18,
        "corrienteIt": 18.4
      }
    ]
  },
  {
    "id": 103,
    "agendaId": 16,
    "fechaEjecucion": "27 Nov 2023",
    "evidenciaUrl": "evidencias/ART-2023-1176-reporte-103.jpg",
    "observaciones": "Mantenimiento preventivo completo sin novedades. Presiones estables y tablero sin puntos calientes.",
    "agenda": {
      "id": 16,
      "equipoId": "ART-2021-3307",
      "equipo": "Unidad Condensadora Bohn MDS160",
      "compresorId": 1,
      "compresor": "Copeland ZB76KQE-TFD · CP3311204-1",
      "evaporadorId": 1,
      "evaporador": "Bohn ADT-160 · BH3311204-E1",
      "evaporadoresIds": [
        1,
        2
      ],
      "evaporadores": [
        "Bohn ADT-160 · BH3311204-E1",
        "Bohn ADT-160 · BH3311204-E2"
      ],
      "cliente": "Embotelladora Andina",
      "empleadoId": 8,
      "tecnico": "Ana Silva",
      "servicioId": 7,
      "servicio": "Mantenimiento preventivo",
      "fechaProgramada": "27 Nov 2023",
      "estado": "Completada",
      "observaciones": "Informe firmado entregado al jefe de mantenimiento."
    },
    "presiones": {
      "id": 23,
      "presionSuccion": 58,
      "presionDescarga": 232,
      "presionAceiteOp": 46,
      "nivelAceite": 80,
      "colorAceite": "Ámbar claro",
      "nivelRefrigerante": 90,
      "relacionCompresion": 4,
      "temperaturaSuccion": 7,
      "temperaturaDescarga": 68
    },
    "operacion": {
      "id": 20,
      "revisionSoportes": true,
      "revisionVibraciones": true,
      "estadoValvulasServicio": "Abiertas",
      "inspeccionCalibracionPresostatos": true,
      "ruidosExtranos": false,
      "diametroTuberia": "7/8\""
    },
    "evaporador": {
      "id": 11,
      "evaporadorMotor": "Operativo",
      "evaporadorLimpieza": true,
      "evaporadorMotoventiladores": true,
      "evaporadorDeshielo": true,
      "evaporadorDrenaje": true
    },
    "medicionesEvaporadores": [
      {
        "evaporadorId": 1,
        "evaporador": "Bohn ADT-160 · BH3311204-E1",
        "datos": {
          "id": 11,
          "evaporadorMotor": "Operativo",
          "evaporadorLimpieza": true,
          "evaporadorMotoventiladores": true,
          "evaporadorDeshielo": true,
          "evaporadorDrenaje": true
        }
      },
      {
        "evaporadorId": 2,
        "evaporador": "Bohn ADT-160 · BH3311204-E2",
        "datos": {
          "id": 111,
          "evaporadorMotor": "Operativo",
          "evaporadorLimpieza": true,
          "evaporadorMotoventiladores": true,
          "evaporadorDeshielo": true,
          "evaporadorDrenaje": true
        }
      }
    ],
    "tablero": {
      "id": 8,
      "reaprieteConexiones": true,
      "limpiezaContactores": true,
      "estadoCableado": "Bueno",
      "guardamotores": true,
      "temperaturaContactores": 36,
      "temporizadores": true,
      "controlTemperatura": true,
      "protectorFase": true,
      "observaciones": ""
    },
    "electrico": {
      "voltajeRs": 380,
      "voltajeRt": 381,
      "voltajeSt": 380,
      "voltajeControl": null,
      "corrienteIr": 11.8,
      "corrienteIs": 11.9,
      "corrienteIt": 11.7
    },
    "mediciones": [],
    "medicionesElectricas": [
      {
        "tipoElemento": "compresor",
        "elementoId": 1,
        "voltajeRs": 380,
        "voltajeRt": 381,
        "voltajeSt": 380,
        "voltajeControl": null,
        "corrienteIr": 11.8,
        "corrienteIs": 11.9,
        "corrienteIt": 11.7
      }
    ]
  },
  {
    "id": 104,
    "agendaId": 17,
    "fechaEjecucion": "03 Oct 2023",
    "evidenciaUrl": "evidencias/ART-2021-3307-reporte-104.jpg",
    "observaciones": "Diagnóstico de fuga en línea de líquido. Se repara soldadura y se realiza recarga parcial de refrigerante.",
    "agenda": {
      "id": 17,
      "equipoId": "ART-2023-1176",
      "equipo": "Vitrina Exhibidora True GDM-49",
      "compresorId": 1,
      "compresor": "True GDM-49-HC · TR2370411",
      "evaporadorId": 1,
      "evaporador": "True EV-49 · TR2370411-E1",
      "evaporadoresIds": [
        1
      ],
      "evaporadores": [
        "True EV-49 · TR2370411-E1"
      ],
      "cliente": "Distribuidora El Trigal",
      "empleadoId": 3,
      "tecnico": "Carlos Mendoza",
      "servicioId": 11,
      "servicio": "Diagnóstico de fuga",
      "fechaProgramada": "03 Oct 2023",
      "estado": "Completada",
      "observaciones": "Cliente solicita seguimiento de presiones en 30 días."
    },
    "presiones": {
      "id": 24,
      "presionSuccion": 21,
      "presionDescarga": 142,
      "presionAceiteOp": 34,
      "nivelAceite": 45,
      "colorAceite": "Negro",
      "nivelRefrigerante": 40,
      "relacionCompresion": 6.8,
      "temperaturaSuccion": 18,
      "temperaturaDescarga": 96
    },
    "operacion": {
      "id": 21,
      "revisionSoportes": false,
      "revisionVibraciones": true,
      "estadoValvulasServicio": "Abiertas",
      "inspeccionCalibracionPresostatos": false,
      "ruidosExtranos": true,
      "diametroTuberia": "5/16\""
    },
    "evaporador": {
      "id": 12,
      "evaporadorMotor": "Operativo",
      "evaporadorLimpieza": false,
      "evaporadorMotoventiladores": true,
      "evaporadorDeshielo": false,
      "evaporadorDrenaje": true
    },
    "tablero": {
      "id": 9,
      "reaprieteConexiones": false,
      "limpiezaContactores": true,
      "estadoCableado": "Revisar",
      "guardamotores": true,
      "temperaturaContactores": 61,
      "temporizadores": true,
      "controlTemperatura": false,
      "protectorFase": true,
      "observaciones": ""
    },
    "electrico": {
      "voltajeRs": 218,
      "voltajeRt": 219,
      "voltajeSt": 218,
      "voltajeControl": null,
      "corrienteIr": 9.6,
      "corrienteIs": 9.4,
      "corrienteIt": 9.8
    },
    "mediciones": [],
    "medicionesEvaporadores": [],
    "medicionesElectricas": [
      {
        "tipoElemento": "compresor",
        "elementoId": 1,
        "voltajeRs": 218,
        "voltajeRt": 219,
        "voltajeSt": 218,
        "voltajeControl": null,
        "corrienteIr": 9.6,
        "corrienteIs": 9.4,
        "corrienteIt": 9.8
      }
    ]
  },
  {
    "id": 105,
    "agendaId": 18,
    "fechaEjecucion": "05 Sep 2023",
    "evidenciaUrl": "evidencias/ART-2023-8942-reporte-105.jpg",
    "observaciones": "Se repara fuga en válvula de servicio, se realiza vacío y recarga de refrigerante. Equipo estabilizado.",
    "agenda": {
      "id": 18,
      "equipoId": "ART-2023-8942",
      "equipo": "Compresor Scroll Copeland ZB114",
      "compresorId": 1,
      "compresor": "Copeland ZB114KCE-TFD · 19C245678",
      "evaporadorId": 1,
      "evaporador": "Bohn ADT-104 · BHADT-8942",
      "evaporadoresIds": [
        1
      ],
      "evaporadores": [
        "Bohn ADT-104 · BHADT-8942"
      ],
      "cliente": "Frigoríficos del Norte S.A.",
      "empleadoId": 8,
      "tecnico": "Ana Silva",
      "servicioId": 12,
      "servicio": "Correctivo - fuga de refrigerante",
      "fechaProgramada": "05 Sep 2023",
      "estado": "Reprogramada",
      "observaciones": "Visita reprogramada desde el 29 Ago por disponibilidad de planta."
    },
    "presiones": {
      "id": 25,
      "presionSuccion": 54,
      "presionDescarga": 226,
      "presionAceiteOp": 44,
      "nivelAceite": 68,
      "colorAceite": "Ámbar claro",
      "nivelRefrigerante": 88,
      "relacionCompresion": 4.2,
      "temperaturaSuccion": 9,
      "temperaturaDescarga": 74
    },
    "operacion": {
      "id": 22,
      "revisionSoportes": true,
      "revisionVibraciones": true,
      "estadoValvulasServicio": "Abiertas",
      "inspeccionCalibracionPresostatos": true,
      "ruidosExtranos": false,
      "diametroTuberia": "7/8\""
    },
    "evaporador": {
      "id": 13,
      "evaporadorMotor": "Operativo",
      "evaporadorLimpieza": true,
      "evaporadorMotoventiladores": true,
      "evaporadorDeshielo": true,
      "evaporadorDrenaje": false
    },
    "tablero": {
      "id": 10,
      "reaprieteConexiones": true,
      "limpiezaContactores": true,
      "estadoCableado": "Bueno",
      "guardamotores": true,
      "temperaturaContactores": 44,
      "temporizadores": true,
      "controlTemperatura": true,
      "protectorFase": true,
      "observaciones": ""
    },
    "electrico": {
      "voltajeRs": 380,
      "voltajeRt": 380,
      "voltajeSt": 381,
      "voltajeControl": null,
      "corrienteIr": 13.1,
      "corrienteIs": 12.9,
      "corrienteIt": 13.3
    },
    "mediciones": [],
    "medicionesEvaporadores": [],
    "medicionesElectricas": [
      {
        "tipoElemento": "compresor",
        "elementoId": 1,
        "voltajeRs": 380,
        "voltajeRt": 380,
        "voltajeSt": 381,
        "voltajeControl": null,
        "corrienteIr": 13.1,
        "corrienteIs": 12.9,
        "corrienteIt": 13.3
      }
    ]
  }
];

// Fila resumida que consume la tabla "Historial de Mantenimiento" del equipo.
export function resumirReporte(reporte) {
  return {
    id: reporte.id,
    agendaId: reporte.agendaId,
    fechaEjecucion: reporte.fechaEjecucion,
    equipoId: reporte.agenda.equipoId,
    equipo: reporte.agenda.equipo,
    cliente: reporte.agenda.cliente,
    tecnico: reporte.agenda.tecnico,
    servicio: reporte.agenda.servicio,
    estado: reporte.agenda.estado,
    observaciones: reporte.observaciones,
    tieneEvidencia: Boolean(reporte.evidenciaUrl),
    secciones: SECCIONES_REPORTE.filter((seccion) => Boolean(reporte[seccion.key])).length,
  };
}

/**
 * Reportes técnicos de un equipo: es la información que alimenta la tabla
 * "Historial de Mantenimiento" dentro del detalle del equipo.
 * Los registros mock ya están ordenados del más reciente al más antiguo.
 * @param {string} equipoId
 * @returns {Array<object>}
 */
export function getReportesPorEquipo(equipoId) {
  return REPORTES.filter((reporte) => reporte.agenda.equipoId === equipoId).map(resumirReporte);
}

/**
 * Reporte técnico completo (agenda + los cuatro detalles relacionados).
 * @param {number|string} id
 * @returns {object|null}
 */
export function getReporteTecnico(id) {
  const reporte = REPORTES.find((item) => item.id === Number(id));
  return reporte ? { ...reporte, resumen: resumirReporte(reporte) } : null;
}

/**
 * Totales por estado de los reportes (indicadores del módulo).
 * @param {Array<object>} reportes
 * @returns {{ total: number, completadas: number, enEjecucion: number, reprogramadas: number }}
 */
export function getReportesResumen(reportes = REPORTES.map(resumirReporte)) {
  return {
    total: reportes.length,
    completadas: reportes.filter((reporte) => reporte.estado === 'Completada').length,
    enEjecucion: reportes.filter((reporte) => reporte.estado === 'En ejecución').length,
    reprogramadas: reportes.filter((reporte) => reporte.estado === 'Reprogramada').length,
  };
}

/* ---------------------------------------------------------------------------
 * Registro de mantenimiento desde la ficha del equipo
 * Construye la fila de `reportes_tecnicos` con sus cuatro detalles relacionados
 * a partir de lo capturado en el formulario, hasta que exista el backend.
 * ------------------------------------------------------------------------- */

// Catálogos que alimentan los selectores del formulario.
export const TECNICOS_MANTENIMIENTO = [
  { id: 3, nombre: 'Carlos Mendoza' },
  { id: 5, nombre: 'Luis Méndez' },
  { id: 8, nombre: 'Ana Silva' },
];

export const SERVICIOS_MANTENIMIENTO = [
  { id: 7, nombre: 'Mantenimiento preventivo' },
  { id: 9, nombre: 'Diagnóstico de fuga' },
  { id: 11, nombre: 'Correctivo - fuga de refrigerante' },
  { id: 12, nombre: 'Correctivo - cambio de ventilador' },
];

export const ESTADOS_REPORTE = ['Completada', 'En ejecución', 'Reprogramada'];

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

/**
 * Convierte la fecha ISO del formulario (`2024-05-14`) al formato de la ficha
 * (`14 May 2024`).
 * @param {string} iso
 * @returns {string}
 */
export function formatearFechaEjecucion(iso) {
  const [anio, mes, dia] = String(iso ?? '').split('-');
  const indice = Number(mes) - 1;

  if (!anio || !dia || !MESES[indice]) return String(iso ?? '');

  return `${Number(dia)} ${MESES[indice]} ${anio}`;
}

// Secuencia de ids para los reportes creados durante la sesión.
let secuenciaReporte = REPORTES.reduce((maximo, reporte) => Math.max(maximo, reporte.id), 0);

// Normaliza los valores del formulario al tipo de cada columna del detalle.
function normalizarSeccion(datos, seccion, id) {
  const valores = seccion.campos.reduce((acc, campo) => {
    const valor = datos[seccion.key]?.[campo.key];

    if (campo.tipo === 'booleano') {
      acc[campo.key] = Boolean(valor);
    } else if (campo.sufijo) {
      acc[campo.key] = valor === '' || valor === null || valor === undefined ? null : Number(valor);
    } else {
      acc[campo.key] = valor ?? '';
    }

    return acc;
  }, {});

  return { id, ...valores };
}

// Indica si una medición eléctrica tiene al menos un valor capturado.
function tieneDatosElectricos(datos) {
  return Object.entries(datos ?? {}).some(
    ([key, valor]) =>
      !['id', 'tipoElemento', 'elementoId'].includes(key) &&
      valor !== '' &&
      valor !== null &&
      valor !== undefined,
  );
}

/**
 * Crea el reporte técnico de un mantenimiento registrado desde la ficha.
 * Simula el POST de `reportes_tecnicos` mientras no exista backend.
 * @param {object} equipo registro completo de la hoja de vida
 * @param {object} datos valores capturados en el formulario
 * @returns {object} reporte técnico completo (agenda + los cuatro detalles)
 */
export function crearReporteTecnico(equipo, datos) {
  secuenciaReporte += 1;

  const id = secuenciaReporte;
  const fecha = formatearFechaEjecucion(datos.fechaEjecucion);
  const tecnico = TECNICOS_MANTENIMIENTO.find((item) => item.id === Number(datos.tecnicoId));
  const servicio = SERVICIOS_MANTENIMIENTO.find((item) => item.id === Number(datos.servicioId));
  const etiquetaComponente = (item) =>
    `${item.marca} ${item.modelo} · ${item.numeroSerie}`;

  const esValvulaElectronica = (valvula) =>
    /electr[oó]nica/i.test(String(valvula?.tipoValvula ?? ''));

  const compresoresEquipo = equipo.compresores ?? [];
  const idsCompresores = (datos.compresoresIds ?? []).map(Number);
  const compresoresSeleccionados = compresoresEquipo.filter((item) =>
    idsCompresores.includes(item.id),
  );

  // Una medición por compresor (presiones, operación y tablero).
  const mediciones = compresoresSeleccionados.map((compresor, posicionCompresor) => {
    const fuente = datos.mediciones?.[String(compresor.id)] ?? {};

    return {
      compresorId: compresor.id,
      compresor: etiquetaComponente(compresor),
      ...SECCIONES_COMPRESOR.reduce((acc, seccion, indice) => {
        acc[seccion.key] = normalizarSeccion(
          fuente,
          seccion,
          id * 100 + posicionCompresor * 10 + indice,
        );
        return acc;
      }, {}),
    };
  });

  // Una medición por evaporador (chequeos del evaporador).
  const evaporadoresEquipo = equipo.evaporadores ?? [];
  const idsEvaporadores = (datos.evaporadoresIds ?? []).map(Number);
  const evaporadoresSeleccionados = evaporadoresEquipo.filter((item) =>
    idsEvaporadores.includes(item.id),
  );

  const medicionesEvaporadores = evaporadoresSeleccionados.map(
    (evaporador, posicionEvaporador) => ({
      evaporadorId: evaporador.id,
      evaporador: etiquetaComponente(evaporador),
      datos: SECCION_EVAPORADOR
        ? normalizarSeccion(
            datos.medicionesEvaporadores?.[String(evaporador.id)] ?? {},
            SECCION_EVAPORADOR,
            id * 100 + 50 + posicionEvaporador,
          )
        : {},
      electrico: SECCION_ELECTRICO
        ? normalizarSeccion(
            {
              electrico:
                datos.medicionesEvaporadores?.[String(evaporador.id)]?.electrico ?? {},
            },
            SECCION_ELECTRICO,
            id * 100 + 55 + posicionEvaporador,
          )
        : {},
    }),
  );

  // Una medición por condensador (limpieza, ventiladores, temperaturas y estado).
  const condensadoresEquipo = equipo.condensadores ?? [];
  const idsCondensadores = (datos.condensadoresIds ?? []).map(Number);
  const condensadoresSeleccionados = condensadoresEquipo.filter((item) =>
    idsCondensadores.includes(item.id),
  );

  const medicionesCondensadores = condensadoresSeleccionados.map(
    (condensador, posicionCondensador) => ({
      condensadorId: condensador.id,
      condensador: etiquetaComponente(condensador),
      datos: SECCION_CONDENSADOR
        ? normalizarSeccion(
            datos.medicionesCondensadores?.[String(condensador.id)] ?? {},
            SECCION_CONDENSADOR,
            id * 100 + 70 + posicionCondensador,
          )
        : {},
      electrico: SECCION_ELECTRICO
        ? normalizarSeccion(
            {
              electrico:
                datos.medicionesCondensadores?.[String(condensador.id)]?.electrico ?? {},
            },
            SECCION_ELECTRICO,
            id * 100 + 75 + posicionCondensador,
          )
        : {},
    }),
  );

  // Una medición por válvula (funcionamiento, fugas, escarcha y temperaturas).
  const valvulasEquipo = equipo.valvulas ?? [];
  const idsValvulas = (datos.valvulasIds ?? []).map(Number);
  const valvulasSeleccionadas = valvulasEquipo.filter((item) =>
    idsValvulas.includes(item.id),
  );

  const medicionesValvulas = valvulasSeleccionadas.map(
    (valvula, posicionValvula) => ({
      valvulaId: valvula.id,
      valvula: etiquetaComponente(valvula),
      datos: SECCION_VALVULA
        ? normalizarSeccion(
            datos.medicionesValvulas?.[String(valvula.id)] ?? {},
            SECCION_VALVULA,
            id * 100 + 80 + posicionValvula,
          )
        : {},
      electrico:
        SECCION_ELECTRICO && esValvulaElectronica(valvula)
          ? normalizarSeccion(
              {
                electrico: datos.medicionesValvulas?.[String(valvula.id)]?.electrico ?? {},
              },
              SECCION_ELECTRICO,
              id * 100 + 85 + posicionValvula,
            )
          : {},
    }),
  );

  // Una medición por tablero (revisión eléctrica independiente del compresor).
  const tablerosEquipo = equipo.tableros ?? [];
  const idsTableros = (datos.tablerosIds ?? []).map(Number);
  const tablerosSeleccionados = tablerosEquipo.filter((item) =>
    idsTableros.includes(item.id),
  );

  const medicionesTableros = tablerosSeleccionados.map(
    (tablero, posicionTablero) => ({
      tableroId: tablero.id,
      tablero: tablero.nombre,
      datos: SECCION_TABLERO
        ? normalizarSeccion(
            datos.medicionesTableros?.[String(tablero.id)] ?? {},
            SECCION_TABLERO,
            id * 100 + 90 + posicionTablero,
          )
        : {},
      electrico: SECCION_ELECTRICO
        ? normalizarSeccion(
            {
              electrico: datos.medicionesTableros?.[String(tablero.id)]?.electrico ?? {},
            },
            SECCION_ELECTRICO,
            id * 100 + 95 + posicionTablero,
          )
        : {},
    }),
  );

  // Lecturas eléctricas normalizadas para reporte_mediciones_electricas.
  const medicionesElectricas = [
    ...mediciones.map((medicion) => ({
      tipoElemento: 'compresor',
      elementoId: medicion.compresorId,
      ...(medicion.electrico ?? {}),
    })),
    ...medicionesEvaporadores.map((medicion) => ({
      tipoElemento: 'evaporador',
      elementoId: medicion.evaporadorId,
      ...(medicion.electrico ?? {}),
    })),
    ...medicionesCondensadores.map((medicion) => ({
      tipoElemento: 'condensador',
      elementoId: medicion.condensadorId,
      ...(medicion.electrico ?? {}),
    })),
    ...medicionesValvulas.map((medicion) => ({
      tipoElemento: 'valvula',
      elementoId: medicion.valvulaId,
      ...(medicion.electrico ?? {}),
    })),
    ...medicionesTableros.map((medicion) => ({
      tipoElemento: 'tablero',
      elementoId: medicion.tableroId,
      ...(medicion.electrico ?? {}),
    })),
  ].filter(tieneDatosElectricos);

  const primeraMedicion = mediciones[0] ?? null;
  const primeraMedicionEvaporador = medicionesEvaporadores[0] ?? null;
  const primeraMedicionCondensador = medicionesCondensadores[0] ?? null;
  const primeraMedicionValvula = medicionesValvulas[0] ?? null;
  const primeraMedicionTablero = medicionesTableros[0] ?? null;
  const compresorPrincipal = compresoresSeleccionados[0] ?? null;
  const evaporadorPrincipal = evaporadoresSeleccionados[0] ?? null;
  const condensadorPrincipal = condensadoresSeleccionados[0] ?? null;
  const valvulaPrincipal = valvulasSeleccionadas[0] ?? null;
  const tableroPrincipal = tablerosSeleccionados[0] ?? null;

  // Compatibilidad con reportes de una sola medición.
  const detalles = {
    ...(primeraMedicion
      ? SECCIONES_COMPRESOR.reduce((acc, seccion) => {
          acc[seccion.key] = primeraMedicion[seccion.key];
          return acc;
        }, {})
      : {}),
    evaporador: primeraMedicionEvaporador?.datos ?? {},
    condensador: primeraMedicionCondensador?.datos ?? {},
    valvula: primeraMedicionValvula?.datos ?? {},
    tablero: primeraMedicionTablero?.datos ?? {},
  };

  return {
    id,
    agendaId: id,
    fechaEjecucion: fecha,
    evidenciaUrl: datos.evidenciaUrl?.trim() ?? '',
    observaciones: datos.observaciones?.trim() || 'Sin observaciones registradas.',
    mediciones,
    medicionesElectricas,
    medicionesEvaporadores,
    medicionesCondensadores,
    medicionesValvulas,
    medicionesTableros,
    agenda: {
      id,
      equipoId: equipo.id,
      equipo: equipo.nombre,
      cliente: equipo.asignacion.empresa,
      empleadoId: tecnico?.id ?? null,
      tecnico: tecnico?.nombre ?? 'Sin técnico',
      compresorId: compresorPrincipal?.id ?? null,
      compresor: compresorPrincipal
        ? etiquetaComponente(compresorPrincipal)
        : 'Sin compresor',
      compresoresIds: compresoresSeleccionados.map((compresor) => compresor.id),
      compresores: compresoresSeleccionados.map(etiquetaComponente),
      evaporadorId: evaporadorPrincipal?.id ?? null,
      evaporador: evaporadorPrincipal
        ? etiquetaComponente(evaporadorPrincipal)
        : 'Sin evaporador',
      evaporadoresIds: evaporadoresSeleccionados.map((evaporador) => evaporador.id),
      evaporadores: evaporadoresSeleccionados.map(etiquetaComponente),
      condensadorId: condensadorPrincipal?.id ?? null,
      condensador: condensadorPrincipal
        ? etiquetaComponente(condensadorPrincipal)
        : 'Sin condensador',
      condensadoresIds: condensadoresSeleccionados.map((condensador) => condensador.id),
      condensadores: condensadoresSeleccionados.map(etiquetaComponente),
      valvulaId: valvulaPrincipal?.id ?? null,
      valvula: valvulaPrincipal ? etiquetaComponente(valvulaPrincipal) : 'Sin válvula',
      valvulasIds: valvulasSeleccionadas.map((valvula) => valvula.id),
      valvulas: valvulasSeleccionadas.map(etiquetaComponente),
      tableroId: tableroPrincipal?.id ?? null,
      tablero: tableroPrincipal ? tableroPrincipal.nombre : 'Sin tablero',
      tablerosIds: tablerosSeleccionados.map((tablero) => tablero.id),
      tableros: tablerosSeleccionados.map((tablero) => tablero.nombre),
      servicioId: servicio?.id ?? null,
      servicio: servicio?.nombre ?? 'Sin servicio',
      fechaProgramada: fecha,
      estado: ESTADOS_REPORTE.includes(datos.estado) ? datos.estado : ESTADOS_REPORTE[0],
      observaciones: datos.observacionesAgenda?.trim() ?? '',
    },
    ...detalles,
  };
}

/* ---------------------------------------------------------------------------
 * Registro de equipos nuevos desde el listado
 * Construye el registro completo de la hoja de vida (equipo + especificaciones +
 * asignación + salud) a partir de lo capturado en el formulario, hasta que
 * exista el backend.
 * ------------------------------------------------------------------------- */

// Estados posibles de un equipo (columna `estado`).
export const ESTADOS_EQUIPO = ['Operativo', 'En mantenimiento', 'Fuera de servicio'];

// Tipos de equipo que alimentan el catálogo y el formulario de alta.
export const TIPOS_EQUIPO = [
  'Refrigeración comercial',
  'Refrigeración industrial',
  'Aire acondicionado',
  'Congelación',
  'Cámaras frigoríficas',
];

// Etiquetas del indicador "Próx. Mantenimiento" de la salud del equipo.
export const ESTADOS_PROXIMO_MANTENIMIENTO = ['Programado', 'Próximo a vencer', 'Vencido'];

// Porcentaje acotado al rango 0-100 y redondeado.
function porcentajeAcotado(valor) {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) return 0;

  return Math.min(Math.max(Math.round(numero), 0), 100);
}

/**
 * Crea el registro completo de un equipo nuevo para la Hoja de Vida.
 * Simula el POST de `equipos` mientras no exista backend.
 * @param {object} datos valores capturados en el formulario
 * @returns {object} registro completo (especificaciones + asignación + salud)
 */
export function crearEquipo(datos) {
  const etiqueta = ESTADOS_PROXIMO_MANTENIMIENTO.includes(datos.etiquetaProximoMantenimiento)
    ? datos.etiquetaProximoMantenimiento
    : ESTADOS_PROXIMO_MANTENIMIENTO[0];

  const compresores = (datos.compresores ?? [])
    .map((compresor, indice) => ({
      id: indice + 1,
      marca: (compresor.marca ?? '').trim(),
      modelo: (compresor.modelo ?? '').trim(),
      numeroSerie: (compresor.numeroSerie ?? '').trim().toUpperCase(),
      tipoGas: (compresor.tipoGas ?? '').trim().toUpperCase(),
      capacidad: (compresor.capacidad ?? '').trim(),
    }))
    .filter((compresor) => compresor.marca || compresor.modelo || compresor.numeroSerie);

  const listaCompresores =
    compresores.length > 0
      ? compresores
      : [
          {
            id: 1,
            marca: (datos.marca ?? '').trim(),
            modelo: (datos.modelo ?? '').trim(),
            numeroSerie: (datos.numeroSerie ?? '').trim().toUpperCase(),
            tipoGas: (datos.tipoGas ?? '').trim().toUpperCase(),
            capacidad: (datos.capacidad ?? '').trim(),
          },
        ];

  const evaporadores = (datos.evaporadores ?? [])
    .map((evaporador, indice) => ({
      id: indice + 1,
      marca: (evaporador.marca ?? '').trim(),
      modelo: (evaporador.modelo ?? '').trim(),
      numeroSerie: (evaporador.numeroSerie ?? '').trim().toUpperCase(),
      tipoGas: (evaporador.tipoGas ?? '').trim().toUpperCase(),
      capacidad: (evaporador.capacidad ?? '').trim(),
    }))
    .filter((evaporador) => evaporador.marca || evaporador.modelo || evaporador.numeroSerie);

  const listaEvaporadores =
    evaporadores.length > 0
      ? evaporadores
      : [
          {
            id: 1,
            marca: (datos.marca ?? '').trim(),
            modelo: (datos.modelo ?? '').trim(),
            numeroSerie: (datos.numeroSerie ?? '').trim().toUpperCase(),
            tipoGas: (datos.tipoGas ?? '').trim().toUpperCase(),
            capacidad: (datos.capacidad ?? '').trim(),
          },
        ];

  const condensadores = (datos.condensadores ?? [])
    .map((condensador, indice) => ({
      id: indice + 1,
      marca: (condensador.marca ?? '').trim(),
      modelo: (condensador.modelo ?? '').trim(),
      numeroSerie: (condensador.numeroSerie ?? '').trim().toUpperCase(),
      tipoGas: (condensador.tipoGas ?? '').trim().toUpperCase(),
      capacidad: (condensador.capacidad ?? '').trim(),
      tipoVentilador: (condensador.tipoVentilador ?? '').trim(),
      numeroVentiladores: Number(condensador.numeroVentiladores) || 0,
    }))
    .filter((condensador) => condensador.marca || condensador.modelo || condensador.numeroSerie);

  const valvulas = (datos.valvulas ?? [])
    .map((valvula, indice) => ({
      id: indice + 1,
      tipoValvula: (valvula.tipoValvula ?? '').trim(),
      marca: (valvula.marca ?? '').trim(),
      modelo: (valvula.modelo ?? '').trim(),
      numeroSerie: (valvula.numeroSerie ?? '').trim().toUpperCase(),
      tipoGas: (valvula.tipoGas ?? '').trim().toUpperCase(),
      capacidad: (valvula.capacidad ?? '').trim(),
    }))
    .filter((valvula) => valvula.marca || valvula.modelo || valvula.numeroSerie);

  const tableros = (datos.tableros ?? [])
    .map((tablero, indice) => ({
      id: indice + 1,
      nombre: (tablero.nombre ?? '').trim(),
      tipo: (tablero.tipo ?? '').trim(),
      ubicacion: (tablero.ubicacion ?? '').trim(),
      estado: (tablero.estado ?? '').trim(),
      fechaRegistro: (tablero.fechaRegistro ?? '').trim(),
      observaciones: (tablero.observaciones ?? '').trim(),
    }))
    .filter((tablero) => tablero.nombre || tablero.ubicacion);

  return {
    id: (datos.id ?? '').trim().toUpperCase(),
    nombre: (datos.nombre ?? '').trim(),
    descripcion:
      (datos.descripcion ?? '').trim() ||
      'Equipo registrado desde el listado de la hoja de vida; sin descripción ampliada.',
    estado: ESTADOS_EQUIPO.includes(datos.estado) ? datos.estado : ESTADOS_EQUIPO[0],
    especificaciones: {
      marca: (datos.marca ?? '').trim(),
      modelo: (datos.modelo ?? '').trim(),
      tipoEquipo: (datos.tipoEquipo ?? '').trim(),
      numeroSerie: (datos.numeroSerie ?? '').trim().toUpperCase(),
      tipoGas: (datos.tipoGas ?? '').trim().toUpperCase(),
      capacidad: (datos.capacidad ?? '').trim(),
      voltaje: (datos.voltaje ?? '').trim(),
    },
    compresores: listaCompresores,
    evaporadores: listaEvaporadores,
    condensadores,
    valvulas,
    tableros,
    notasTecnicas:
      (datos.notasTecnicas ?? '').trim() || 'Sin notas técnicas registradas para este equipo.',
    asignacion: {
      empresa: (datos.empresa ?? '').trim(),
      planta: (datos.planta ?? '').trim(),
      ubicacion: (datos.ubicacion ?? '').trim(),
      contacto: {
        nombre: (datos.contactoNombre ?? '').trim(),
        telefono: (datos.contactoTelefono ?? '').trim(),
      },
    },
    salud: {
      vidaUtil: porcentajeAcotado(datos.vidaUtil),
      proximoMantenimiento: {
        porcentaje: porcentajeAcotado(datos.proximoMantenimientoPorcentaje),
        etiqueta,
      },
      observacion:
        (datos.observacionSalud ?? '').trim() ||
        'Equipo recién registrado: aún no hay lecturas de salud consolidadas.',
    },
  };
}
