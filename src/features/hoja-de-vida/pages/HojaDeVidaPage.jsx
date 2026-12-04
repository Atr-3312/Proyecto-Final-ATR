import { useState } from "react";
import { ModalEliminar, Notificacion } from "@/shared/components";
import Sidebar from "@/shared/components/Sidebar";
import DashboardHeader from "@/features/dashboard/components/DashboardHeader";
import EquipoFichaModal from "../components/EquipoFichaModal";
import EquipoFormularioModal from "../components/EquipoFormularioModal";
import EquiposListadoComponent from "../components/EquiposListadoComponent";
import ConfiguracionListasModal from "../components/ConfiguracionListasModal";
import HistorialModal from "../components/HistorialModal";
import MantenimientoFormularioModal from "../components/MantenimientoFormularioModal";
import ReporteTecnicoModal from "../components/ReporteTecnicoModal";
import useHojaDeVida from "../hooks/useHojaDeVida";
import { descargarReporteTecnicoPdf } from "../services/reporteTecnicoPdfService";

// Página del módulo: el listado es la base; ficha, historial y reporte van en modales.
export default function HojaDeVidaPage() {
  const hv = useHojaDeVida();
  const [creandoEquipo, setCreandoEquipo] = useState(false);
  const [equipoEditando, setEquipoEditando] = useState(null);
  const [equipoMantenimiento, setEquipoMantenimiento] = useState(null);
  const [equipoAEliminar, setEquipoAEliminar] = useState(null);
  const [historialAbierto, setHistorialAbierto] = useState(false);
  const [configurandoListas, setConfigurandoListas] = useState(false);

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
        condensadores: hv.selectedRecord?.condensadores ?? [],
        valvulas: hv.selectedRecord?.valvulas ?? [],
        tableros: hv.selectedRecord?.tableros ?? [],
        equipo: hv.selectedRecord,
      });
      hv.notify(`PDF del reporte #${hv.reporte.id} descargado.`);
    } catch (error) {
      console.error("No fue posible generar el PDF del reporte técnico.", error);
      hv.notify("No fue posible generar el PDF. Intenta nuevamente.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <Sidebar currentModule="hojaVida" />

      <div className="min-w-0 flex-1 bg-white">
        <DashboardHeader />
        <EquiposListadoComponent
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
          onCambiarEstado={hv.cambiarEstadoEquipo}
          onPageChange={hv.goToPage}
          onPageSizeChange={hv.setPageSize}
          onSelect={hv.openRecord}
          onEditar={(record) => setEquipoEditando(hv.obtenerEquipo(record.id))}
          onEliminar={setEquipoAEliminar}
          onLimpiar={hv.clearFiltros}
          onNuevoEquipo={() => setCreandoEquipo(true)}
          onConfigurarListas={() => setConfigurandoListas(true)}
        />
      </div>

      <EquipoFichaModal
        isOpen={Boolean(hv.selectedRecord)}
        record={hv.selectedRecord}
        reportes={hv.reportesEquipo}
        onClose={hv.closeRecord}
        onVerReporte={hv.openReporte}
        onVerHistorial={() => setHistorialAbierto(true)}
        onCambiarEstado={(estado) => {
          if (hv.selectedRecord) hv.cambiarEstadoEquipo(hv.selectedRecord.id, estado);
        }}
        estados={hv.estados}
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
        condensadores={hv.selectedRecord?.condensadores ?? []}
        valvulas={hv.selectedRecord?.valvulas ?? []}
        tableros={hv.selectedRecord?.tableros ?? []}
        onClose={hv.closeReporte}
        onDescargarPdf={descargarReportePdf}
      />

      {configurandoListas && (
        <ConfiguracionListasModal
          isOpen={configurandoListas}
          onClose={() => setConfigurandoListas(false)}
          estados={hv.estados}
          tiposEquipo={hv.tiposEquipo}
          usosEstados={hv.usosEstados}
          usosTipos={hv.usosTipos}
          onAgregarEstado={hv.agregarEstadoEquipo}
          onEditarEstado={hv.editarEstadoEquipo}
          onEliminarEstado={hv.eliminarEstadoEquipo}
          onAgregarTipo={hv.agregarTipoEquipo}
          onEditarTipo={hv.editarTipoEquipo}
          onEliminarTipo={hv.eliminarTipoEquipo}
        />
      )}

      {creandoEquipo && (
        <EquipoFormularioModal
          idsExistentes={hv.idsEquipos}
          estados={hv.estados}
          tiposEquipo={hv.tiposEquipo}
          onClose={() => setCreandoEquipo(false)}
          onRegistrar={(datos) => {
            const nuevo = hv.registrarEquipo(datos);
            hv.openRecord(nuevo.id);
            return nuevo;
          }}
          onNotify={hv.notify}
        />
      )}

      {equipoEditando && (
        <EquipoFormularioModal
          key={equipoEditando.id}
          equipo={equipoEditando}
          idsExistentes={hv.idsEquipos.filter((id) => id !== equipoEditando.id)}
          estados={hv.estados}
          tiposEquipo={hv.tiposEquipo}
          onClose={() => setEquipoEditando(null)}
          onRegistrar={(datos) => {
            const actualizado = hv.editarEquipo(datos);
            hv.openRecord(actualizado.id);
            return actualizado;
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
