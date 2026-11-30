import { useState } from "react";
import { FiDownload, FiLoader } from "react-icons/fi";
import { Boton, Modal } from "@/shared/components";
import ReporteTecnicoComponent from "./ReporteTecnicoComponent";

// Ficha del reporte técnico dentro del modal global (tamaño amplio).
export default function ReporteTecnicoModal({
  isOpen,
  reporte,
  compresores = [],
  evaporadores = [],
  condensadores = [],
  valvulas = [],
  tableros = [],
  onClose,
  onDescargarPdf,
}) {
  const [generandoPdf, setGenerandoPdf] = useState(false);

  if (!isOpen || !reporte) return null;

  const descargarPdf = async () => {
    if (!onDescargarPdf || generandoPdf) return;

    setGenerandoPdf(true);
    try {
      await onDescargarPdf();
    } finally {
      setGenerandoPdf(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="4xl"
      noScroll
      title={reporte ? `Reporte técnico #${reporte.id}` : "Reporte técnico"}
      footer={
        <>
          <Boton
            variant="secundario"
            onClick={descargarPdf}
            disabled={generandoPdf || !reporte}
          >
            {generandoPdf ? (
              <FiLoader className="mr-2 animate-spin" aria-hidden="true" />
            ) : (
              <FiDownload className="mr-2" aria-hidden="true" />
            )}
            {generandoPdf ? "Generando PDF..." : "Descargar PDF"}
          </Boton>
          <Boton onClick={onClose}>Cerrar</Boton>
        </>
      }
    >
      {reporte && (
        <ReporteTecnicoComponent
          reporte={reporte}
          compresores={compresores}
          evaporadores={evaporadores}
          condensadores={condensadores}
          valvulas={valvulas}
          tableros={tableros}
        />
      )}
    </Modal>
  );
}
