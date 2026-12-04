import { initialClients } from "../../clientes/services/clientesService";
import { demoServices } from "../../dashboard/services/dashboardService";
import { getInitialEmployees } from "../../empleados/services/empleadosService";
import { getHojaVidaRecords } from "../../hoja-de-vida/services/hojaDeVidaService";
import { getInitialParts } from "../../repuestos/services/repuestosService";

export const TIPOS_ENTRADA = [
  { value: "repuesto_cliente", label: "Repuesto suministrado por cliente" },
  { value: "compra_proveedor", label: "Compra a proveedor" },
  { value: "garantia", label: "Garantía" },
  { value: "equipo_recibido", label: "Equipo recibido" },
  { value: "devolucion", label: "Devolución" },
  { value: "otro", label: "Otro" },
];

export const ESTADOS_ENTRADA = [
  "Recibido",
  "En custodia",
  "En servicio",
  "Instalado",
  "Devuelto",
  "En inventario",
  "Anulado",
];

export const ESTADOS_FISICOS = [
  { value: "nuevo", label: "Nuevo" },
  { value: "usado", label: "Usado" },
  { value: "reacondicionado", label: "Reacondicionado" },
  { value: "con_detalle", label: "Con detalle" },
];

export const CLIENTES_ENTRADA = initialClients.map((cliente) => ({
  id: cliente.id,
  nombre: cliente.name,
}));

export const SERVICIOS_ENTRADA = demoServices.map((servicio) => ({
  id: servicio.id,
  nombre: servicio.serviceType,
  cliente: servicio.client,
  fecha: servicio.date,
}));

export const USUARIOS_ENTRADA = getInitialEmployees()
  .map((empleado) => ({
    id: empleado.usuario?.id,
    nombre: empleado.usuario?.nombre ?? empleado.codigo,
    codigo: empleado.codigo,
  }))
  .filter((usuario) => usuario.id !== undefined);

export const EQUIPOS_ENTRADA = getHojaVidaRecords().map((equipo) => ({
  id: equipo.id,
  nombre: equipo.nombre,
  empresa: equipo.empresa,
  planta: equipo.planta,
}));

export const REPUESTOS_ENTRADA = getInitialParts().map((repuesto) => ({
  id: repuesto.id,
  nombre: repuesto.name,
  referencia: repuesto.ref,
  categoria: repuesto.category,
}));

function clienteDemo(indice) {
  return CLIENTES_ENTRADA[indice]?.id ?? "";
}

function servicioDemo(indice) {
  return SERVICIOS_ENTRADA[indice]?.id ?? "";
}

function equipoDemo(indice) {
  return EQUIPOS_ENTRADA[indice]?.id ?? "";
}

function usuarioDemo(indice) {
  return USUARIOS_ENTRADA[indice]?.id ?? USUARIOS_ENTRADA[0]?.id ?? "";
}

function repuestoDemo(indice) {
  return REPUESTOS_ENTRADA[indice] ?? null;
}

const ENTRADAS_INICIALES = [
  {
    id: 1,
    codigo: "ENT-2026-001",
    tipoEntrada: "repuesto_cliente",
    usuarioId: usuarioDemo(0),
    clienteOrigenId: clienteDemo(0),
    servicioId: servicioDemo(0),
    equipoId: equipoDemo(0),
    fechaEntrada: "2026-11-12",
    evidenciaUrl: "evidencias/ENT-2026-001.jpg",
    observaciones:
      "El cliente entregó un compresor y un filtro secador para instalación en la cámara de congelación.",
    estado: "Instalado",
    detalles: [
      {
        id: 1,
        repuestoId: repuestoDemo(0)?.id ?? null,
        repuestoNombre: repuestoDemo(0)?.nombre ?? "Compresor Scroll 5HP",
        cantidadRequerida: 1,
        estadoFisico: "nuevo",
        numeroSerie: "CLI-8942-01",
        observaciones: "Compresor entregado en caja cerrada.",
      },
      {
        id: 2,
        repuestoId: null,
        repuestoNombre: "Filtro secador 3/8",
        cantidadRequerida: 2,
        estadoFisico: "nuevo",
        numeroSerie: "",
        observaciones: "Repuesto del cliente, no registrado en el maestro.",
      },
    ],
  },
  {
    id: 2,
    codigo: "ENT-2026-002",
    tipoEntrada: "compra_proveedor",
    usuarioId: usuarioDemo(1),
    clienteOrigenId: "",
    servicioId: "",
    equipoId: "",
    fechaEntrada: "2026-11-11",
    evidenciaUrl: "",
    observaciones: "Compra genérica a proveedor para reposición de mantenimientos preventivos.",
    estado: "En inventario",
    detalles: [
      {
        id: 1,
        repuestoId: repuestoDemo(2)?.id ?? null,
        repuestoNombre: repuestoDemo(2)?.nombre ?? "Gas refrigerante R-404A",
        cantidadRequerida: 12,
        estadoFisico: "nuevo",
        numeroSerie: "",
        observaciones: "",
      },
      {
        id: 2,
        repuestoId: repuestoDemo(3)?.id ?? null,
        repuestoNombre: repuestoDemo(3)?.nombre ?? "Termostato Digital",
        cantidadRequerida: 4,
        estadoFisico: "nuevo",
        numeroSerie: "",
        observaciones: "",
      },
    ],
  },
  {
    id: 3,
    codigo: "ENT-2026-003",
    tipoEntrada: "garantia",
    usuarioId: usuarioDemo(2),
    clienteOrigenId: clienteDemo(1),
    servicioId: servicioDemo(1),
    equipoId: equipoDemo(1),
    fechaEntrada: "2026-11-10",
    evidenciaUrl: "evidencias/ENT-2026-003.jpg",
    observaciones: "Repuesto recibido por garantía mientras se autoriza el cambio.",
    estado: "En custodia",
    detalles: [
      {
        id: 1,
        repuestoId: repuestoDemo(1)?.id ?? null,
        repuestoNombre: repuestoDemo(1)?.nombre ?? "Válvula de Expansión",
        cantidadRequerida: 1,
        estadoFisico: "usado",
        numeroSerie: "GAR-77821",
        observaciones: "Pendiente de diagnóstico.",
      },
    ],
  },
  {
    id: 4,
    codigo: "ENT-2026-004",
    tipoEntrada: "equipo_recibido",
    usuarioId: usuarioDemo(3),
    clienteOrigenId: clienteDemo(2),
    servicioId: servicioDemo(2),
    equipoId: equipoDemo(2),
    fechaEntrada: "2026-11-09",
    evidenciaUrl: "evidencias/ENT-2026-004.jpg",
    observaciones: "Equipo recibido para diagnóstico de baja capacidad.",
    estado: "En servicio",
    detalles: [],
  },
  {
    id: 5,
    codigo: "ENT-2026-005",
    tipoEntrada: "devolucion",
    usuarioId: usuarioDemo(4),
    clienteOrigenId: clienteDemo(3),
    servicioId: servicioDemo(3),
    equipoId: equipoDemo(3),
    fechaEntrada: "2026-11-08",
    evidenciaUrl: "",
    observaciones: "El cliente retiró la válvula que había suministrado para revisión.",
    estado: "Devuelto",
    detalles: [
      {
        id: 1,
        repuestoId: null,
        repuestoNombre: "Válvula de expansión del cliente",
        cantidadRequerida: 1,
        estadoFisico: "con_detalle",
        numeroSerie: "CLI-4451-08",
        observaciones: "Repuesto no registrado en el maestro.",
      },
    ],
  },
  {
    id: 6,
    codigo: "ENT-2026-006",
    tipoEntrada: "otro",
    usuarioId: usuarioDemo(5),
    clienteOrigenId: "",
    servicioId: "",
    equipoId: "",
    fechaEntrada: "2026-11-07",
    evidenciaUrl: "",
    observaciones: "Ingreso de material de prueba para revisión interna.",
    estado: "Recibido",
    detalles: [
      {
        id: 1,
        repuestoId: null,
        repuestoNombre: "Material de prueba",
        cantidadRequerida: 1,
        estadoFisico: "usado",
        numeroSerie: "",
        observaciones: "",
      },
    ],
  },
  {
    id: 7,
    codigo: "ENT-2026-007",
    tipoEntrada: "repuesto_cliente",
    usuarioId: usuarioDemo(0),
    clienteOrigenId: clienteDemo(4),
    servicioId: servicioDemo(4),
    equipoId: equipoDemo(4),
    fechaEntrada: "2026-11-06",
    evidenciaUrl: "",
    observaciones: "Ingreso de repuesto del cliente para revisión del sistema de refrigeración.",
    estado: "Recibido",
    detalles: [
      {
        id: 1,
        repuestoId: repuestoDemo(0)?.id ?? null,
        repuestoNombre: repuestoDemo(0)?.nombre ?? "Compresor Scroll 5HP",
        cantidadRequerida: 1,
        estadoFisico: "usado",
        numeroSerie: "CLI-2026-007",
        observaciones: "Pendiente de diagnóstico inicial.",
      },
    ],
  },
  {
    id: 8,
    codigo: "ENT-2026-008",
    tipoEntrada: "compra_proveedor",
    usuarioId: usuarioDemo(1),
    clienteOrigenId: "",
    servicioId: "",
    equipoId: "",
    fechaEntrada: "2026-11-05",
    evidenciaUrl: "",
    observaciones: "Compra de repuestos para reposición del inventario de mantenimiento.",
    estado: "En inventario",
    detalles: [
      {
        id: 1,
        repuestoId: repuestoDemo(1)?.id ?? null,
        repuestoNombre: repuestoDemo(1)?.nombre ?? "Válvula de Expansión",
        cantidadRequerida: 3,
        estadoFisico: "nuevo",
        numeroSerie: "",
        observaciones: "Recibido en empaque original.",
      },
    ],
  },

  {
    id: 9,
    codigo: "ENT-2026-009",
    tipoEntrada: "garantia",
    usuarioId: usuarioDemo(2),
    clienteOrigenId: clienteDemo(5),
    servicioId: servicioDemo(5),
    equipoId: equipoDemo(5),
    fechaEntrada: "2026-11-04",
    evidenciaUrl: "",
    observaciones: "Repuesto recibido por garantía para evaluación técnica.",
    estado: "En custodia",
    detalles: [
      {
        id: 1,
        repuestoId: repuestoDemo(2)?.id ?? null,
        repuestoNombre: repuestoDemo(2)?.nombre ?? "Gas refrigerante R-404A",
        cantidadRequerida: 2,
        estadoFisico: "con_detalle",
        numeroSerie: "GAR-2026-009",
        observaciones: "Se verificará presión y estanqueidad.",
      },
    ],
  },
  {
    id: 10,
    codigo: "ENT-2026-010",
    tipoEntrada: "equipo_recibido",
    usuarioId: usuarioDemo(3),
    clienteOrigenId: clienteDemo(6),
    servicioId: servicioDemo(6),
    equipoId: equipoDemo(6),
    fechaEntrada: "2026-11-03",
    evidenciaUrl: "",
    observaciones: "Equipo recibido para diagnóstico de consumo eléctrico elevado.",
    estado: "En servicio",
    detalles: [],
  },

];

export function getInitialEntries() {
  return ENTRADAS_INICIALES.map((entrada) => ({
    ...entrada,
    detalles: (entrada.detalles ?? []).map((detalle) => ({ ...detalle })),
  }));
}

export function getNextEntryCode(entradas = []) {
  const year = new Date().getFullYear();
  const nextNumber =
    entradas.reduce((highest, entrada) => {
      const match = String(entrada.codigo ?? "").match(/^ENT-(\d{4})-(\d+)$/);
      if (!match || Number(match[1]) !== year) return highest;
      return Math.max(highest, Number(match[2]));
    }, 0) + 1;

  return `ENT-${year}-${String(nextNumber).padStart(3, "0")}`;
}

export function formatEntryDate(fecha) {
  if (!fecha) return "Sin fecha";

  const [year, month, day] = String(fecha).split("-");
  if (!year || !month || !day) return String(fecha);
  return `${day}/${month}/${year}`;
}

export function getTipoEntradaLabel(tipoEntrada) {
  return (
    TIPOS_ENTRADA.find((tipo) => tipo.value === tipoEntrada)?.label ??
    tipoEntrada ??
    "Sin tipo"
  );
}

export function getEstadoFisicoLabel(estadoFisico) {
  return (
    ESTADOS_FISICOS.find((estado) => estado.value === estadoFisico)?.label ??
    estadoFisico ??
    "Sin estado"
  );
}

export function getClienteLabel(clienteOrigenId) {
  return (
    CLIENTES_ENTRADA.find((cliente) => cliente.id === clienteOrigenId)?.nombre ?? ""
  );
}

export function getServicioLabel(servicioId) {
  const servicio = SERVICIOS_ENTRADA.find((item) => item.id === servicioId);
  if (!servicio) return "Sin servicio asociado";
  return `${servicio.nombre} · ${formatEntryDate(servicio.fecha)}`;
}

export function getUsuarioLabel(usuarioId) {
  const usuario = USUARIOS_ENTRADA.find((item) => item.id === usuarioId);
  return usuario ? `${usuario.nombre} (${usuario.codigo})` : "Sin usuario";
}

export function getEquipoLabel(equipoId) {
  const equipo = EQUIPOS_ENTRADA.find((item) => item.id === equipoId);
  if (!equipo) return "Sin equipo asociado";
  return `${equipo.nombre} · ${equipo.empresa}`;
}

export function getRepuestoLabel(detalle) {
  if (!detalle) return "Sin repuesto";
  if (detalle.repuestoNombre) return detalle.repuestoNombre;

  const repuesto = REPUESTOS_ENTRADA.find((item) => item.id === detalle.repuestoId);
  return repuesto?.nombre ?? "Repuesto no registrado";
}

export function getRepuestoMaster(nombre) {
  const buscado = String(nombre ?? "").trim().toLocaleLowerCase("es");
  if (!buscado) return null;

  return (
    REPUESTOS_ENTRADA.find(
      (repuesto) =>
        repuesto.nombre.toLocaleLowerCase("es") === buscado ||
        repuesto.referencia.toLocaleLowerCase("es") === buscado,
    ) ?? null
  );
}

export function getEntryOrigin(entrada) {
  return getClienteLabel(entrada?.clienteOrigenId) || getTipoEntradaLabel(entrada?.tipoEntrada);
}

export function getDetalleResumen(entrada) {
  const detalles = entrada?.detalles ?? [];
  if (detalles.length === 0) return "Sin repuestos";

  const primero = getRepuestoLabel(detalles[0]);
  return detalles.length > 1 ? `${primero} +${detalles.length - 1}` : primero;
}

export function getCantidadTotal(entrada) {
  return (entrada?.detalles ?? []).reduce(
    (total, detalle) => total + (Number(detalle.cantidadRequerida) || 0),
    0,
  );
}

export function getServiceOptions(clienteOrigenId = "") {
  const cliente = getClienteLabel(clienteOrigenId);
  const servicios = cliente
    ? SERVICIOS_ENTRADA.filter((servicio) => servicio.cliente === cliente)
    : SERVICIOS_ENTRADA;

  return servicios.slice(0, 40).map((servicio) => ({
    value: servicio.id,
    label: `${servicio.nombre} · ${formatEntryDate(servicio.fecha)}`,
  }));
}

export function requiereCliente(tipoEntrada) {
  return tipoEntrada === "repuesto_cliente";
}

export function requiereEquipo(tipoEntrada) {
  return tipoEntrada === "equipo_recibido";
}

export function requiereObservaciones(tipoEntrada) {
  return tipoEntrada === "otro";
}

