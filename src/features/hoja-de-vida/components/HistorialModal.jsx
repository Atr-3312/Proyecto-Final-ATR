import { Boton, Modal, StatusBadge } from "@/shared/components";

// Historial completo de mantenimiento de un equipo, dentro del modal global.
export default function HistorialModal({ isOpen, equipo, reportes, onClose, onVerReporte }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Historial de mantenimiento"
      footer={
        <Boton variant="secundario" onClick={onClose}>
          Cerrar
        </Boton>
      }
    >
      {equipo && (
        <>
          <p className="mb-4 text-sm text-slate-500">
            <span className="font-bold text-slate-800">{equipo.nombre}</span>
            {" · "}
            {equipo.id}
            {" · "}
            {equipo.asignacion.empresa}
          </p>

          {reportes.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Este equipo aún no tiene reportes técnicos.
            </p>
          ) : (
            <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-verde-claro/70 text-[10px] font-bold uppercase tracking-wider text-verde-oscuro">
                    <th scope="col" className="px-3 py-2">Fecha</th>
                    <th scope="col" className="px-3 py-2">Servicio</th>
                    <th scope="col" className="px-3 py-2">Técnico</th>
                    <th scope="col" className="px-3 py-2">Estado</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {reportes.map((reporte) => (
                    <tr
                      key={reporte.id}
                      tabIndex={0}
                      onClick={() => onVerReporte(reporte.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          onVerReporte(reporte.id);
                        }
                      }}
                      aria-label={`Ver reporte técnico ${reporte.id}`}
                      className="cursor-pointer transition-colors hover:bg-verde-claro/50 focus:bg-verde-claro/50 focus:outline-none"
                    >
                      <td className="px-3 py-3">
                        <span className="block text-sm font-semibold text-slate-700">
                          {reporte.fechaEjecucion}
                        </span>
                        <span className="block font-mono text-[10px] font-bold text-slate-400">
                          Reporte #{reporte.id}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-sm text-slate-700">{reporte.servicio}</td>
                      <td className="px-3 py-3 text-sm text-slate-700">{reporte.tecnico}</td>
                      <td className="px-3 py-3">
                        <StatusBadge status={reporte.estado} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="mt-4 text-xs text-slate-400">
            Selecciona un reporte para ver su ficha técnica.
          </p>
        </>
      )}
    </Modal>
  );
}
