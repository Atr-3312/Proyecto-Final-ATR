export const CARGOS_EMPLEADO = [
  "Técnico de refrigeración",
  "Técnico electricista",
  "Supervisor de mantenimiento",
  "Coordinador de operaciones",
  "Auxiliar de mantenimiento",
  "Almacenista",
  "Administrativo",
];

export const AREAS_EMPLEADO = [
  "Mantenimiento",
  "Operaciones",
  "Administración",
  "Almacén",
  "Comercial",
];

export const TIPOS_CONTRATO = [
  "Indefinido",
  "Término fijo",
  "Obra o labor",
  "Aprendizaje",
];

export const ESTADOS_EMPLEADO = ["Activo", "Inactivo"];

const EMPLEADOS_INICIALES = [
  {
    id: 1,
    codigo: "EMP-001",
    nombre: "Carlos Mendoza",
    documento: "1.045.887.221",
    cargo: "Técnico de refrigeración",
    area: "Mantenimiento",
    telefono: "+57 300 456 7890",
    email: "carlos.mendoza@artefrio.com",
    fechaIngreso: "2021-03-15",
    tipoContrato: "Indefinido",
    estado: "Activo",
    contactoEmergenciaNombre: "Marta Mendoza",
    contactoEmergenciaTelefono: "+57 301 222 3344",
    observaciones:
      "Certificado en manejo de refrigerantes R-404A y R-449A. Disponible para atención de emergencias.",
  },
  {
    id: 2,
    codigo: "EMP-002",
    nombre: "Luis Méndez",
    documento: "1.032.554.889",
    cargo: "Técnico de refrigeración",
    area: "Operaciones",
    telefono: "+57 310 778 9021",
    email: "luis.mendez@artefrio.com",
    fechaIngreso: "2020-08-03",
    tipoContrato: "Indefinido",
    estado: "Activo",
    contactoEmergenciaNombre: "Ana Méndez",
    contactoEmergenciaTelefono: "+57 302 445 1188",
    observaciones: "Especialista en sistemas de baja temperatura y cámaras de congelación.",
  },
  {
    id: 3,
    codigo: "EMP-003",
    nombre: "Ana Silva",
    documento: "52.998.441",
    cargo: "Técnico electricista",
    area: "Mantenimiento",
    telefono: "+57 315 604 7712",
    email: "ana.silva@artefrio.com",
    fechaIngreso: "2022-01-24",
    tipoContrato: "Indefinido",
    estado: "Activo",
    contactoEmergenciaNombre: "Jorge Silva",
    contactoEmergenciaTelefono: "+57 318 220 7744",
    observaciones: "Experiencia en tableros de control, variadores y protecciones eléctricas.",
  },
  {
    id: 4,
    codigo: "EMP-004",
    nombre: "Miguel Rodríguez",
    documento: "1.018.223.774",
    cargo: "Supervisor de mantenimiento",
    area: "Mantenimiento",
    telefono: "+57 320 889 1145",
    email: "miguel.rodriguez@artefrio.com",
    fechaIngreso: "2019-06-11",
    tipoContrato: "Indefinido",
    estado: "Activo",
    contactoEmergenciaNombre: "Claudia Rodríguez",
    contactoEmergenciaTelefono: "+57 311 556 0099",
    observaciones: "Coordina las rutas de mantenimiento preventivo y correctivo.",
  },
  {
    id: 5,
    codigo: "EMP-005",
    nombre: "Elena Vega",
    documento: "1.144.552.908",
    cargo: "Coordinador de operaciones",
    area: "Operaciones",
    telefono: "+57 312 441 9903",
    email: "elena.vega@artefrio.com",
    fechaIngreso: "2023-02-06",
    tipoContrato: "Término fijo",
    estado: "Activo",
    contactoEmergenciaNombre: "Sergio Vega",
    contactoEmergenciaTelefono: "+57 304 117 8822",
    observaciones: "Enlace con clientes para la programación de visitas técnicas.",
  },
  {
    id: 6,
    codigo: "EMP-006",
    nombre: "Carlos Gómez",
    documento: "79.554.112",
    cargo: "Auxiliar de mantenimiento",
    area: "Mantenimiento",
    telefono: "+57 301 200 4477",
    email: "carlos.gomez@artefrio.com",
    fechaIngreso: "2024-04-18",
    tipoContrato: "Obra o labor",
    estado: "Inactivo",
    contactoEmergenciaNombre: "Rosa Gómez",
    contactoEmergenciaTelefono: "+57 319 330 5566",
    observaciones: "Contrato finalizado en diciembre de 2025.",
  },
  {
    id: 7,
    codigo: "EMP-007",
    nombre: "Laura Martínez",
    documento: "43.221.778",
    cargo: "Administrativo",
    area: "Administración",
    telefono: "+57 300 112 8800",
    email: "laura.martinez@artefrio.com",
    fechaIngreso: "2021-11-02",
    tipoContrato: "Indefinido",
    estado: "Activo",
    contactoEmergenciaNombre: "Diego Martínez",
    contactoEmergenciaTelefono: "+57 313 664 2211",
    observaciones: "Gestiona documentación de personal y soporte administrativo.",
  },
  {
    id: 8,
    codigo: "EMP-008",
    nombre: "Andrés Pineda",
    documento: "1.098.443.221",
    cargo: "Técnico de refrigeración",
    area: "Operaciones",
    telefono: "+57 317 990 2211",
    email: "andres.pineda@artefrio.com",
    fechaIngreso: "2023-09-12",
    tipoContrato: "Aprendizaje",
    estado: "Activo",
    contactoEmergenciaNombre: "Marcela Pineda",
    contactoEmergenciaTelefono: "+57 300 778 4400",
    observaciones: "Aprendiz SENA en etapa productiva, apoyo en mantenimientos preventivos.",
  },
  {
    id: 9,
    codigo: "EMP-009",
    nombre: "Paola Cárdenas",
    documento: "1.121.556.009",
    cargo: "Almacenista",
    area: "Almacén",
    telefono: "+57 314 330 1188",
    email: "paola.cardenas@artefrio.com",
    fechaIngreso: "2022-07-19",
    tipoContrato: "Término fijo",
    estado: "Activo",
    contactoEmergenciaNombre: "Álvaro Cárdenas",
    contactoEmergenciaTelefono: "+57 312 889 7711",
    observaciones: "Responsable del control de repuestos y herramientas.",
  },
  {
    id: 10,
    codigo: "EMP-010",
    nombre: "Jorge Salazar",
    documento: "80.441.229",
    cargo: "Técnico electricista",
    area: "Mantenimiento",
    telefono: "+57 305 772 6644",
    email: "jorge.salazar@artefrio.com",
    fechaIngreso: "2020-12-01",
    tipoContrato: "Indefinido",
    estado: "Inactivo",
    contactoEmergenciaNombre: "Nora Salazar",
    contactoEmergenciaTelefono: "+57 315 443 0099",
    observaciones: "Actualmente en licencia no remunerada.",
  },
];

export function getInitialEmployees() {
  return EMPLEADOS_INICIALES.map((empleado) => ({ ...empleado }));
}

export function getEmployeeInitials(nombre) {
  return String(nombre ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function getNextEmployeeCode(empleados = []) {
  const nextNumber =
    empleados.reduce((highest, empleado) => {
      const match = String(empleado.codigo ?? "").match(/^EMP-(\d+)$/i);
      return match ? Math.max(highest, Number(match[1])) : highest;
    }, 0) + 1;

  return `EMP-${String(nextNumber).padStart(3, "0")}`;
}

export function formatEmployeeDate(fecha) {
  if (!fecha) return "Sin fecha";

  const [year, month, day] = String(fecha).split("-");
  if (!year || !month || !day) return String(fecha);
  return `${day}/${month}/${year}`;
}

export function normalizeEmployeeDocument(documento) {
  return String(documento ?? "").replace(/[^\dA-Za-z]/g, "").toLowerCase();
}
