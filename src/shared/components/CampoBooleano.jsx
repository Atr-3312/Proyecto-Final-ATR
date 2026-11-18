import { FiCheckCircle, FiMinusCircle } from "react-icons/fi";

// Chequeo de una ficha técnica. `positivo` indica si "Sí" es el valor bueno.
export default function CampoBooleano({ valor, positivo = true }) {
  const activo = Boolean(valor);
  const esBueno = activo === Boolean(positivo);
  const Icono = activo ? FiCheckCircle : FiMinusCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
        esBueno ? "text-verde-oscuro" : "text-rose-600"
      }`}
    >
      <Icono size={15} aria-hidden="true" />
      {activo ? "Sí" : "No"}
    </span>
  );
}
