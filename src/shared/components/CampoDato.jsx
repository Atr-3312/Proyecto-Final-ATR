// Dato de ficha: etiqueta pequeña en mayúsculas y valor debajo.
export default function CampoDato({ label, children, className = "" }) {
  return (
    <div className={className}>
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
      <div className="mt-1 text-sm font-semibold text-slate-700">{children}</div>
    </div>
  );
}
