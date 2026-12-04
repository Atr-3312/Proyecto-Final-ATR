export const ESTADOS_CATEGORIA = ["Activo", "Inactivo"];

const initialCategorias = [
  {
    id: 1,
    name: "Compresores",
    description:
      "Repuestos para compresores y sistemas de compresión de equipos de refrigeración.",
    status: "Activo",
  },
  {
    id: 2,
    name: "Válvulas",
    description:
      "Válvulas de expansión, solenoides y componentes para el control de flujo.",
    status: "Activo",
  },
  {
    id: 3,
    name: "Insumos",
    description:
      "Gases refrigerantes, aceites y consumibles necesarios para el mantenimiento.",
    status: "Activo",
  },
  {
    id: 4,
    name: "Electrónica",
    description:
      "Controles, sensores y componentes electrónicos para diagnóstico y reparación.",
    status: "Activo",
  },
  {
    id: 5,
    name: "Motores",
    description:
      "Motores eléctricos y componentes de accionamiento para equipos de refrigeración.",
    status: "Activo",
  },
  {
    id: 6,
    name: "Ventiladores",
    description:
      "Motoventiladores, aspas y accesorios para evaporadores y condensadores.",
    status: "Activo",
  },
  {
    id: 7,
    name: "Filtros",
    description:
      "Filtros secadores, deshidratadores y elementos de limpieza del circuito.",
    status: "Activo",
  },
  {
    id: 8,
    name: "Tubería",
    description:
      "Tubería de cobre, conexiones y accesorios para instalaciones frigoríficas.",
    status: "Inactivo",
  },
  {
    id: 9,
    name: "Lubricantes",
    description:
      "Aceites y lubricantes recomendados para compresores y sistemas de refrigeración.",
    status: "Activo",
  },
  {
    id: 10,
    name: "Sellos",
    description:
      "Empaques, sellos y juntas para mantenimiento y reparación de componentes.",
    status: "Activo",
  },

];

export function getInitialCategorias() {
  return initialCategorias.map((categoria) => ({ ...categoria }));
}
