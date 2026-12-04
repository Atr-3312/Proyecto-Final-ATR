import { FiGrid, FiTool } from "react-icons/fi";
import { Boton, Modal } from "@/shared/components";
import EquipoDetalleComponent from "./EquipoDetalleComponent";

// Ficha del equipo dentro del modal global (se abre desde el listado).
export default function EquipoFichaModal({
  isOpen,
  record,
  reportes,
  onClose,
  onVerReporte,
  onVerHistorial,
  onCambiarEstado,
  estados,
  onRegistrarMantenimiento,
  onGenerarQR,
}) {
  if (!isOpen || !record) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="4xl"
      title="Ficha del equipo"
      noScroll
      headerClassName="sticky top-0 z-10 shrink-0 border-b border-slate-200 bg-white px-4 py-3 sm:px-6"
      bodyClassName="min-w-0 px-4 py-3 sm:px-6"
      footerClassName="sticky bottom-0 z-10 flex shrink-0 justify-end gap-3 border-t border-slate-200 bg-white px-4 py-2 sm:px-6"
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <Boton variant="secundario" className="w-40" onClick={onGenerarQR}>
              <FiGrid className="mr-2" aria-hidden="true" />
              Generar QR
            </Boton>
            <Boton
              className="w-40"
              onClick={() => onRegistrarMantenimiento(record)}
              aria-label="Registrar mantenimiento"
              title="Registrar mantenimiento"
            >
              <FiTool className="mr-2" aria-hidden="true" />
              Reporte
            </Boton>
          </div>

          <Boton variant="secundario" onClick={onClose}>
            Cerrar
          </Boton>
        </div>
      }
    >
      <EquipoDetalleComponent
        record={record}
        reportes={reportes}
        onVerReporte={onVerReporte}
        onVerHistorial={onVerHistorial}
        onCambiarEstado={onCambiarEstado}
        estados={estados}
      />
    </Modal>
  );
}
