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
  onRegistrarMantenimiento,
  onGenerarQR,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="4xl"
      title="Ficha del equipo"
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {record && (
              <>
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
              </>
            )}
          </div>

          <Boton variant="secundario" onClick={onClose}>
            Cerrar
          </Boton>
        </div>
      }
    >
      {record && (
        <EquipoDetalleComponent
          record={record}
          reportes={reportes}
          onVerReporte={onVerReporte}
          onVerHistorial={onVerHistorial}
        />
      )}
    </Modal>
  );
}
