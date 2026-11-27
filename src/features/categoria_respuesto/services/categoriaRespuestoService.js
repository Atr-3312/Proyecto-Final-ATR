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
];

export function getInitialCategorias() {
  return initialCategorias.map((categoria) => ({ ...categoria }));
}
