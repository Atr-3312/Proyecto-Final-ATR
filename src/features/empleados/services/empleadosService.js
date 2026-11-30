export const CARGOS = [
  {
    id: 1,
    nombre: "Técnico de refrigeración",
    descripcion: "Instalación y mantenimiento de sistemas de refrigeración.",
    estado: true,
  },
  {
    id: 2,
    nombre: "Técnico electricista",
    descripcion: "Mantenimiento de tableros, protecciones y sistemas eléctricos.",
    estado: true,
  },
  {
    id: 3,
    nombre: "Supervisor de mantenimiento",
    descripcion: "Coordinación de rutas y trabajos de mantenimiento.",
    estado: true,
  },
  {
    id: 4,
    nombre: "Coordinador de operaciones",
    descripcion: "Planificación operativa y seguimiento de servicios.",
    estado: true,
  },
  {
    id: 5,
    nombre: "Auxiliar de mantenimiento",
    descripcion: "Apoyo en actividades preventivas y correctivas.",
    estado: true,
  },
  {
    id: 6,
    nombre: "Almacenista",
    descripcion: "Control de repuestos, herramientas e inventario.",
    estado: true,
  },
  {
    id: 7,
    nombre: "Administrativo",
    descripcion: "Gestión documental y soporte administrativo.",
    estado: true,
  },
];

export const ROLES_USUARIO = [
  { id: 1, nombre: "Administrador" },
  { id: 2, nombre: "Técnico" },
];

export const ESTADOS_EMPLEADO = ["Activo", "Inactivo"];

// Semilla de demostración. El servicio la separa en usuarios y empleados
// para reflejar la estructura de la base de datos normalizada.
const EMPLEADOS_DEMO = [
  {
    id: 1,
    codigo: "EMP-001",
    nombre: "Carlos Mendoza",
    documento: "1.045.887.221",
    cargoId: 1,
    telefono: "+57 300 456 7890",
    correo: "carlos.mendoza@artefrio.com",
    fechaIngreso: "2021-03-15",
    rolId: 2,
    estado: true,
    observaciones:
      "Certificado en manejo de refrigerantes R-404A y R-449A. Disponible para atención de emergencias.",
  },
  {
    id: 2,
    codigo: "EMP-002",
    nombre: "Luis Méndez",
    documento: "1.032.554.889",
    cargoId: 1,
    telefono: "+57 310 778 9021",
    correo: "luis.mendez@artefrio.com",
    fechaIngreso: "2020-08-03",
    rolId: 2,
    estado: true,
    observaciones: "Especialista en sistemas de baja temperatura y cámaras de congelación.",
  },
  {
    id: 3,
    codigo: "EMP-003",
    nombre: "Ana Silva",
    documento: "52.998.441",
    cargoId: 2,
    telefono: "+57 315 604 7712",
    correo: "ana.silva@artefrio.com",
    fechaIngreso: "2022-01-24",
    rolId: 2,
    estado: true,
    observaciones: "Experiencia en tableros de control, variadores y protecciones eléctricas.",
  },
  {
    id: 4,
    codigo: "EMP-004",
    nombre: "Miguel Rodríguez",
    documento: "1.018.223.774",
    cargoId: 3,
    telefono: "+57 320 889 1145",
    correo: "miguel.rodriguez@artefrio.com",
    fechaIngreso: "2019-06-11",
    rolId: 2,
    estado: true,
    observaciones: "Coordina las rutas de mantenimiento preventivo y correctivo.",
  },
  {
    id: 5,
    codigo: "EMP-005",
    nombre: "Elena Vega",
    documento: "1.144.552.908",
    cargoId: 4,
    telefono: "+57 312 441 9903",
    correo: "elena.vega@artefrio.com",
    fechaIngreso: "2023-02-06",
    rolId: 1,
    estado: true,
    observaciones: "Enlace con clientes para la programación de visitas técnicas.",
  },
  {
    id: 6,
    codigo: "EMP-006",
    nombre: "Carlos Gómez",
    documento: "79.554.112",
    cargoId: 5,
    telefono: "+57 301 200 4477",
    correo: "carlos.gomez@artefrio.com",
    fechaIngreso: "2024-04-18",
    rolId: 2,
    estado: false,
    observaciones: "Contrato finalizado en diciembre de 2025.",
  },
  {
    id: 7,
    codigo: "EMP-007",
    nombre: "Laura Martínez",
    documento: "43.221.778",
    cargoId: 7,
    telefono: "+57 300 112 8800",
    correo: "laura.martinez@artefrio.com",
    fechaIngreso: "2021-11-02",
    rolId: 1,
    estado: true,
    observaciones: "Gestiona documentación de personal y soporte administrativo.",
  },
  {
    id: 8,
    codigo: "EMP-008",
    nombre: "Andrés Pineda",
    documento: "1.098.443.221",
    cargoId: 1,
    telefono: "+57 317 990 2211",
    correo: "andres.pineda@artefrio.com",
    fechaIngreso: "2023-09-12",
    rolId: 2,
    estado: true,
    observaciones: "Aprendiz SENA en etapa productiva, apoyo en mantenimientos preventivos.",
  },
  {
    id: 9,
    codigo: "EMP-009",
    nombre: "Paola Cárdenas",
    documento: "1.121.556.009",
    cargoId: 6,
    telefono: "+57 314 330 1188",
    correo: "paola.cardenas@artefrio.com",
    fechaIngreso: "2022-07-19",
    rolId: 2,
    estado: true,
    observaciones: "Responsable del control de repuestos y herramientas.",
  },
  {
    id: 10,
    codigo: "EMP-010",
    nombre: "Jorge Salazar",
    documento: "80.441.229",
    cargoId: 2,
    telefono: "+57 305 772 6644",
    correo: "jorge.salazar@artefrio.com",
    fechaIngreso: "2020-12-01",
    rolId: 2,
    estado: false,
    observaciones: "Actualmente en licencia no remunerada.",
  },
  {
    id: 11,
    codigo: "EMP-011",
    nombre: "Camila Torres",
    documento: "1.055.443.210",
    cargoId: 5,
    telefono: "+57 318 220 4455",
    correo: "camila.torres@artefrio.com",
    fechaIngreso: "2024-02-12",
    rolId: 2,
    estado: true,
    observaciones: "Apoyo en mantenimientos preventivos y montaje de equipos.",
  },
  {
    id: 12,
    codigo: "EMP-012",
    nombre: "Diego Herrera",
    documento: "1.009.774.552",
    cargoId: 1,
    telefono: "+57 301 556 7788",
    correo: "diego.herrera@artefrio.com",
    fechaIngreso: "2022-06-20",
    rolId: 2,
    estado: true,
    observaciones: "Técnico de refrigeración con experiencia en cámaras de congelación.",
  },
  {
    id: 13,
    codigo: "EMP-013",
    nombre: "Valentina Ríos",
    documento: "1.123.998.440",
    cargoId: 7,
    telefono: "+57 320 441 2200",
    correo: "valentina.rios@artefrio.com",
    fechaIngreso: "2023-03-08",
    rolId: 1,
    estado: true,
    observaciones: "Apoya la gestión administrativa y la documentación del personal.",
  },
  {
    id: 14,
    codigo: "EMP-014",
    nombre: "Felipe Castro",
    documento: "1.017.665.334",
    cargoId: 2,
    telefono: "+57 312 887 4411",
    correo: "felipe.castro@artefrio.com",
    fechaIngreso: "2021-09-15",
    rolId: 2,
    estado: false,
    observaciones: "Técnico electricista con disponibilidad para trabajos externos.",
  },
  {
    id: 15,
    codigo: "EMP-015",
    nombre: "Natalia Peña",
    documento: "1.145.223.809",
    cargoId: 6,
    telefono: "+57 310 224 9901",
    correo: "natalia.pena@artefrio.com",
    fechaIngreso: "2024-08-05",
    rolId: 2,
    estado: true,
    observaciones: "Controla el inventario de repuestos y herramientas del taller.",
  },
  {
    id: 16,
    codigo: "EMP-016",
    nombre: "Ricardo Mora",
    documento: "79.887.224",
    cargoId: 3,
    telefono: "+57 305 118 7744",
    correo: "ricardo.mora@artefrio.com",
    fechaIngreso: "2020-01-28",
    rolId: 2,
    estado: true,
    observaciones: "Supervisa las rutas de mantenimiento y la asignación de técnicos.",
  },
];

export function getCargoById(cargoId) {
  const cargo = CARGOS.find((item) => item.id === Number(cargoId));
  return cargo ? { ...cargo } : null;
}

export function getRoleById(rolId) {
  return ROLES_USUARIO.find((item) => item.id === Number(rolId)) ?? null;
}

export function getInitialCargos() {
  return CARGOS.filter((cargo) => cargo.estado).map((cargo) => ({ ...cargo }));
}

export function getRoleName(rolId) {
  return getRoleById(rolId)?.nombre ?? "Sin rol";
}

export function getEmployeeStatusLabel(estado) {
  return estado ? "Activo" : "Inactivo";
}

const USUARIOS_INICIALES = EMPLEADOS_DEMO.map((empleado, index) => {
  const prefijo = empleado.rolId === 1 ? "A" : "T";
  const consecutivo = EMPLEADOS_DEMO
    .slice(0, index + 1)
    .filter((item) => item.rolId === empleado.rolId).length;

  return {
    id: empleado.id,
    identificador: `${prefijo}-${consecutivo}`,
    nombre: empleado.nombre,
    correo: empleado.correo,
    passwordHash: "mock",
    telefono: empleado.telefono,
    rolId: empleado.rolId,
    estado: empleado.estado,
    createdAt: `${empleado.fechaIngreso}T08:00:00`,
    updatedAt: `${empleado.fechaIngreso}T08:00:00`,
  };
});

const EMPLEADOS_INICIALES = EMPLEADOS_DEMO.map((empleado) => ({
  id: empleado.id,
  usuarioId: empleado.id,
  codigo: empleado.codigo,
  documento: empleado.documento,
  cargoId: empleado.cargoId,
  fechaIngreso: empleado.fechaIngreso,
  observaciones: empleado.observaciones,
  estado: empleado.estado,
}));

export function getInitialEmployees() {
  return EMPLEADOS_INICIALES.map((empleado) => {
    const usuario = USUARIOS_INICIALES.find((item) => item.id === empleado.usuarioId);

    return {
      ...empleado,
      usuario: usuario ? { ...usuario } : null,
      cargo: getCargoById(empleado.cargoId),
    };
  });
}

export function getEmployeeInitials(nombre) {
  return String(nombre ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((parte) => parte[0])
    .join("")
    .toLocaleUpperCase("es")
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

export function getNextUserId(empleados = []) {
  return (
    empleados.reduce(
      (highest, empleado) => Math.max(highest, Number(empleado.usuario?.id) || 0),
      0,
    ) + 1
  );
}

export function getNextUserIdentifier(rolId, empleados = []) {
  const prefijo = Number(rolId) === 1 ? "A" : "T";
  const usados = empleados
    .map((empleado) => empleado.usuario?.identificador)
    .filter((identificador) => String(identificador ?? "").startsWith(`${prefijo}-`))
    .map((identificador) => Number(String(identificador).slice(prefijo.length + 1)))
    .filter((numero) => Number.isFinite(numero));

  return `${prefijo}-${(usados.length ? Math.max(...usados) : 0) + 1}`;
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

