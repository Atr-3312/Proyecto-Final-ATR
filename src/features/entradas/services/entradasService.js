import {
  dashboardFilterOptions,
  demoServices,
} from "../../dashboard/services/dashboardService";

export const TIPOS_ENTRADA = [
  "Repuesto suministrado por cliente",
  "Compra a proveedor",
  "Garantía",
  "Equipo recibido",
  "Devolución",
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
  "Nuevo",
  "Usado",
  "Reacondicionado",
  "Con detalles",
  "En caja",
];

export const CLIENTES_ENTRADA = dashboardFilterOptions.clients;
export const TECNICOS_ENTRADA = dashboardFilterOptions.technicians;

export function requiereCliente(tipo) {
  return [
    "Repuesto suministrado por cliente",
    "Equipo recibido",
    "Devolución",
  ].includes(tipo);
}

export function requiereProveedor(tipo) {
  return ["Compra a proveedor", "Garantía"].includes(tipo);
}

export function afectaInventario(tipo) {
  return tipo === "Compra a proveedor";
}

const ENTRADAS_INICIALES = [
  {
    id: 1,
    codigo: "ENT-2026-001",
    fechaIngreso: "2026-11-12",
    tipo: "Repuesto suministrado por cliente",
    cliente: "Industrias Alfa",
    proveedor: "",
    servicioId: "SRV-1001",
    equipo: "Cámara de congelación 1",
    repuesto: "Compresor scroll Copeland ZB114",
    marca: "Copeland",
    modelo: "ZB114KCE-TFD",
    numeroSerie: "CLI-8942-01",
    cantidad: 1,
    estadoFisico: "Nuevo",
    recibidoPor: "Laura Gómez",
    estado: "Instalado",
    evidencia: "evidencias/ENT-2026-001.jpg",
    observaciones:
      "El cliente entregó el compresor en caja cerrada. Se instaló y se devolvió la caja al cliente.",
  },
  {
    id: 2,
    codigo: "ENT-2026-002",
    fechaIngreso: "2026-11-11",
    tipo: "Compra a proveedor",
    cliente: "",
    proveedor: "Refrigeración Total S.A.S.",
    servicioId: "",
    equipo: "Almacén principal",
    repuesto: "Filtro secador 3/8",
    marca: "Danfoss",
    modelo: "DML-053",
    numeroSerie: "",
    cantidad: 12,
    estadoFisico: "Nuevo",
    recibidoPor: "Carlos Ríos",
    estado: "En inventario",
    evidencia: "",
    observaciones: "Ingreso a stock para reposición de mantenimientos preventivos.",
  },
  {
    id: 3,
    codigo: "ENT-2026-003",
    fechaIngreso: "2026-11-10",
    tipo: "Garantía",
    cliente: "Metalúrgica Norte",
    proveedor: "Bitzer Colombia",
    servicioId: "SRV-1006",
    equipo: "Unidad condensadora Bohn",
    repuesto: "Ventilador de evaporador",
    marca: "Bitzer",
    modelo: "FN-032",
    numeroSerie: "GAR-77821",
    cantidad: 2,
    estadoFisico: "Nuevo",
    recibidoPor: "Andrés Pardo",
    estado: "En custodia",
    evidencia: "evidencias/ENT-2026-003.jpg",
    observaciones: "Repuesto recibido por garantía mientras se autoriza el cambio.",
  },
  {
    id: 4,
    codigo: "ENT-2026-004",
    fechaIngreso: "2026-11-09",
    tipo: "Equipo recibido",
    cliente: "Envases del Valle",
    proveedor: "",
    servicioId: "SRV-1011",
    equipo: "Cámara 4",
    repuesto: "Unidad condensadora Bohn MDS160",
    marca: "Bohn",
    modelo: "MDS160-3T",
    numeroSerie: "BH3311204",
    cantidad: 1,
    estadoFisico: "Usado",
    recibidoPor: "Diana López",
    estado: "En servicio",
    evidencia: "evidencias/ENT-2026-004.jpg",
    observaciones: "Equipo recibido para diagnóstico de baja capacidad.",
  },
  {
    id: 5,
    codigo: "ENT-2026-005",
    fechaIngreso: "2026-11-08",
    tipo: "Devolución",
    cliente: "Plásticos Orion",
    proveedor: "",
    servicioId: "SRV-1004",
    equipo: "Línea de producción",
    repuesto: "Válvula de expansión",
    marca: "Danfoss",
    modelo: "TEX-5",
    numeroSerie: "CLI-4451-08",
    cantidad: 1,
    estadoFisico: "Con detalles",
    recibidoPor: "Laura Gómez",
    estado: "Devuelto",
    evidencia: "",
    observaciones: "El cliente retiró la válvula que había suministrado para revisión.",
  },
  {
    id: 6,
    codigo: "ENT-2026-006",
    fechaIngreso: "2026-11-07",
    tipo: "Repuesto suministrado por cliente",
    cliente: "Agroindustrial Central",
    proveedor: "",
    servicioId: "SRV-1002",
    equipo: "Cuarto frío 2",
    repuesto: "Motor ventilador evaporador",
    marca: "Bohn",
    modelo: "MOT-104",
    numeroSerie: "CLI-5520-06",
    cantidad: 2,
    estadoFisico: "Nuevo",
    recibidoPor: "Carlos Ríos",
    estado: "Recibido",
    evidencia: "",
    observaciones: "Pendiente de programación para instalación en el evaporador 2.",
  },
  {
    id: 7,
    codigo: "ENT-2026-007",
    fechaIngreso: "2026-11-06",
    tipo: "Compra a proveedor",
    cliente: "",
    proveedor: "Danfoss Colombia",
    servicioId: "",
    equipo: "Almacén principal",
    repuesto: "Válvula de expansión electrónica",
    marca: "Danfoss",
    modelo: "ETS-6",
    numeroSerie: "",
    cantidad: 4,
    estadoFisico: "Nuevo",
    recibidoPor: "Diana López",
    estado: "En inventario",
    evidencia: "",
    observaciones: "Ingreso a stock para futuras instalaciones.",
  },
  {
    id: 8,
    codigo: "ENT-2026-008",
    fechaIngreso: "2026-11-05",
    tipo: "Equipo recibido",
    cliente: "Alimentos del Sur",
    proveedor: "",
    servicioId: "SRV-1003",
    equipo: "Túnel de congelación",
    repuesto: "Evaporador Bohn ADT-104",
    marca: "Bohn",
    modelo: "ADT-104",
    numeroSerie: "CLI-6612-08",
    cantidad: 1,
    estadoFisico: "Usado",
    recibidoPor: "Andrés Pardo",
    estado: "En custodia",
    evidencia: "evidencias/ENT-2026-008.jpg",
    observaciones: "Equipo recibido para revisión de aletas y motoventiladores.",
  },
];

export function getInitialEntries() {
  return ENTRADAS_INICIALES.map((entrada) => ({ ...entrada }));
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

export function getEntryOrigin(entrada) {
  if (entrada?.cliente) return entrada.cliente;
  if (entrada?.proveedor) return `Proveedor: ${entrada.proveedor}`;
  return "Sin origen";
}

export function getServiceOptions(cliente = "") {
  const servicios = cliente
    ? demoServices.filter((servicio) => servicio.client === cliente)
    : demoServices;

  return servicios.slice(0, 40).map((servicio) => ({
    value: servicio.id,
    label: `${servicio.id} · ${servicio.serviceType} · ${formatEntryDate(servicio.date)}`,
  }));
}

export function getServiceLabel(servicioId) {
  if (!servicioId) return "Sin servicio asociado";

  const servicio = demoServices.find((item) => item.id === servicioId);
  if (!servicio) return servicioId;

  return `${servicio.id} · ${servicio.serviceType} · ${formatEntryDate(servicio.date)}`;
}
