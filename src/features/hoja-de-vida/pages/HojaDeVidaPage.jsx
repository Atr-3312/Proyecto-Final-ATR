import { useState } from "react";
import { ModalEliminar, Notificacion } from "@/shared/components";
import Sidebar from "@/shared/components/Sidebar";
import EquipoFichaModal from "../components/EquipoFichaModal";
import EquipoFormularioModal from "../components/EquipoFormularioModal";
import EquiposListadoComponent from "../components/EquiposListadoComponent";
import HistorialModal from "../components/HistorialModal";
import MantenimientoFormularioModal from "../components/MantenimientoFormularioModal";
import ReporteTecnicoModal from "../components/ReporteTecnicoModal";
import useHojaDeVida from "../hooks/useHojaDeVida";
import { descargarReporteTecnicoPdf } from "../services/reporteTecnicoPdfService";

// Página del módulo: el listado es la base; ficha, historial y reporte van en modales.
export default function HojaDeVidaPage() {
  const hv = useHojaDeVida();
  const [creandoEquipo, setCreandoEquipo] = useState(false);
  const [equipoMantenimiento, setEquipoMantenimiento] = useState(null);
  const [equipoAEliminar, setEquipoAEliminar] = useState(null);
  const [historialAbierto, setHistorialAbierto] = useState(false);

  const confirmarEliminacion = () => {
    if (!equipoAEliminar) return;
    hv.eliminarEquipo(equipoAEliminar.id);
    hv.notify(`Equipo ${equipoAEliminar.id} eliminado de la hoja de vida.`);
    setEquipoAEliminar(null);
  };

  // Del historial al reporte: se cierra un modal y se abre el otro sobre la ficha.
  const verReporteDesdeHistorial = (id) => {
    setHistorialAbierto(false);
    hv.openReporte(id);
  };

  // Genera y descarga el PDF del reporte abierto con sus componentes y mediciones.
  const descargarReportePdf = async () => {
    if (!hv.reporte) return;

    try {
      await descargarReporteTecnicoPdf({
        reporte: hv.reporte,
        compresores: hv.selectedRecord?.compresores ?? [],
        evaporadores: hv.selectedRecord?.evaporadores ?? [],
        equipo: hv.selectedRecord,
      });
      hv.notify(`PDF del reporte #${hv.reporte.id} descargado.`);
    } catch (error) {
      console.error("No fue posible generar el PDF del reporte técnico.", error);
      hv.notify("No fue posible generar el PDF. Intenta nuevamente.");
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      <Sidebar currentModule="hojaVida" />

      <main className="min-w-0 flex-1">
        <EquiposListadoComponent
          resumen={hv.resumen}
          records={hv.pagedRecords}
          totalFiltered={hv.totalFiltered}
          searchTerm={hv.searchTerm}
          estadoFiltro={hv.estadoFiltro}
          empresaFiltro={hv.empresaFiltro}
          estados={hv.estados}
          empresas={hv.empresas}
          page={hv.page}
          totalPages={hv.totalPages}
          pageSize={hv.pageSize}
          pageSizes={hv.pageSizes}
          rangeStart={hv.rangeStart}
          rangeEnd={hv.rangeEnd}
          onSearchChange={hv.setSearchTerm}
          onEstadoChange={hv.setEstadoFiltro}
          onEmpresaChange={hv.setEmpresaFiltro}
          onPageChange={hv.goToPage}
          onPageSizeChange={hv.setPageSize}
          onSelect={hv.openRecord}
          onEliminar={setEquipoAEliminar}
          onLimpiar={hv.clearFiltros}
          onNuevoEquipo={() => setCreandoEquipo(true)}
        />
      </main>

      <EquipoFichaModal
        isOpen={Boolean(hv.selectedRecord)}
        record={hv.selectedRecord}
        reportes={hv.reportesEquipo}
        onClose={hv.closeRecord}
        onVerReporte={hv.openReporte}
        onVerHistorial={() => setHistorialAbierto(true)}
        onRegistrarMantenimiento={(equipo) => setEquipoMantenimiento(equipo)}
        onGenerarQR={() =>
          hv.notify(`Código QR generado para ${hv.selectedRecord?.id}.`)
        }
      />

      <HistorialModal
        isOpen={historialAbierto && Boolean(hv.selectedRecord)}
        equipo={hv.selectedRecord}
        reportes={hv.reportesEquipo}
        onClose={() => setHistorialAbierto(false)}
        onVerReporte={verReporteDesdeHistorial}
      />

      <ReporteTecnicoModal
        isOpen={Boolean(hv.reporte)}
        reporte={hv.reporte}
        compresores={hv.selectedRecord?.compresores ?? []}
        evaporadores={hv.selectedRecord?.evaporadores ?? []}
        onClose={hv.closeReporte}
        onDescargarPdf={descargarReportePdf}
      />

      {creandoEquipo && (
        <EquipoFormularioModal
          idsExistentes={hv.idsEquipos}
          onClose={() => setCreandoEquipo(false)}
          onRegistrar={(datos) => {
            const nuevo = hv.registrarEquipo(datos);
            hv.openRecord(nuevo.id);
            return nuevo;
          }}
          onNotify={hv.notify}
        />
      )}

      {equipoMantenimiento && (
        <MantenimientoFormularioModal
          equipo={equipoMantenimiento}
          onClose={() => setEquipoMantenimiento(null)}
          onRegistrar={hv.registrarMantenimiento}
          onNotify={hv.notify}
        />
      )}

      <ModalEliminar
        isOpen={Boolean(equipoAEliminar)}
        onClose={() => setEquipoAEliminar(null)}
        onConfirm={confirmarEliminacion}
        title="Eliminar equipo"
      >
        <p className="text-sm leading-relaxed text-slate-600">
          ¿Eliminar el equipo{" "}
          <strong className="text-slate-800">{equipoAEliminar?.nombre}</strong> (
          {equipoAEliminar?.id}) de la hoja de vida? Esta acción no se puede deshacer.
        </p>
      </ModalEliminar>

      <Notificacion message={hv.notice?.message} onClose={hv.closeNotice} />
    </div>
  );
}
