import { useCallback, useMemo, useState } from "react";
import {
  crearEquipo,
  crearReporteTecnico,
  getHojaVidaRecords,
  getHojaVidaRegistro,
  getHojaVidaResumen,
  getReporteTecnico,
  getReportesPorEquipo,
  resumirEquipo,
  resumirReporte,
} from "../services/hojaDeVidaService";

const PAGE_SIZES = [5, 10, 25];

// Estado del módulo: listado de equipos (búsqueda, filtros y paginación),
// equipo seleccionado, reporte técnico abierto y altas de la sesión.
export default function useHojaDeVida() {
  const [equiposNuevos, setEquiposNuevos] = useState([]);
  const [reportesNuevos, setReportesNuevos] = useState([]);
  const [eliminados, setEliminados] = useState([]);

  const records = useMemo(() => {
    const base = [...equiposNuevos.map(resumirEquipo), ...getHojaVidaRecords()].filter(
      (record) => !eliminados.includes(record.id),
    );

    if (reportesNuevos.length === 0) return base;

    return base.map((record) => {
      const delEquipo = reportesNuevos.filter(
        (reporte) => reporte.agenda.equipoId === record.id,
      );

      if (delEquipo.length === 0) return record;

      return {
        ...record,
        ultimoMantenimiento: delEquipo[0].fechaEjecucion,
        intervenciones: record.intervenciones + delEquipo.length,
      };
    });
  }, [equiposNuevos, reportesNuevos, eliminados]);

  const resumen = useMemo(() => getHojaVidaResumen(records), [records]);

  const [searchTerm, setSearchTermState] = useState("");
  const [estadoFiltro, setEstadoFiltroState] = useState("");
  const [empresaFiltro, setEmpresaFiltroState] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [selectedId, setSelectedId] = useState(null);
  const [reporteId, setReporteId] = useState(null);
  const [notice, setNotice] = useState(null);

  const notify = useCallback((message) => setNotice({ id: Date.now(), message }), []);
  const closeNotice = useCallback(() => setNotice(null), []);

  const estados = useMemo(() => [...new Set(records.map((record) => record.estado))], [records]);

  const empresas = useMemo(
    () =>
      [...new Set(records.map((record) => record.empresa))].sort((a, b) => a.localeCompare(b, "es")),
    [records],
  );

  const filteredRecords = useMemo(() => {
    const term = searchTerm.trim().toLocaleLowerCase("es");

    return records.filter((record) => {
      if (estadoFiltro && record.estado !== estadoFiltro) return false;
      if (empresaFiltro && record.empresa !== empresaFiltro) return false;
      if (!term) return true;

      return [record.id, record.nombre, record.marca, record.modelo, record.empresa, record.planta]
        .join(" ")
        .toLocaleLowerCase("es")
        .includes(term);
    });
  }, [records, searchTerm, estadoFiltro, empresaFiltro]);

  const totalFiltered = filteredRecords.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const currentPage = Math.min(page, totalPages);
  const rangeStart = totalFiltered === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, totalFiltered);

  const pagedRecords = useMemo(
    () => filteredRecords.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [filteredRecords, currentPage, pageSize],
  );

  const setSearchTerm = useCallback((value) => {
    setSearchTermState(value);
    setPage(1);
  }, []);

  const setEstadoFiltro = useCallback((value) => {
    setEstadoFiltroState(value);
    setPage(1);
  }, []);

  const setEmpresaFiltro = useCallback((value) => {
    setEmpresaFiltroState(value);
    setPage(1);
  }, []);

  const setPageSizeAndReset = useCallback((value) => {
    setPageSize(Number(value));
    setPage(1);
  }, []);

  const goToPage = useCallback(
    (value) => setPage(Math.min(Math.max(1, Number(value)), totalPages)),
    [totalPages],
  );

  const clearFiltros = useCallback(() => {
    setSearchTermState("");
    setEstadoFiltroState("");
    setEmpresaFiltroState("");
    setPage(1);
  }, []);

  const selectedRecord = useMemo(() => {
    if (!selectedId || eliminados.includes(selectedId)) return null;

    return (
      equiposNuevos.find((equipo) => equipo.id === selectedId) ??
      getHojaVidaRegistro(selectedId)
    );
  }, [equiposNuevos, eliminados, selectedId]);

  const reportesEquipo = useMemo(() => {
    if (!selectedId) return [];

    const nuevos = reportesNuevos
      .filter((reporte) => reporte.agenda.equipoId === selectedId)
      .map(resumirReporte);

    return [...nuevos, ...getReportesPorEquipo(selectedId)];
  }, [selectedId, reportesNuevos]);

  const reporte = useMemo(() => {
    if (!reporteId) return null;

    const nuevo = reportesNuevos.find((item) => item.id === Number(reporteId));
    return nuevo ? { ...nuevo, resumen: resumirReporte(nuevo) } : getReporteTecnico(reporteId);
  }, [reporteId, reportesNuevos]);

  const registrarEquipo = useCallback((datos) => {
    const nuevo = crearEquipo(datos);
    setEquiposNuevos((prev) => [nuevo, ...prev]);
    setPage(1);
    return nuevo;
  }, []);

  const registrarMantenimiento = useCallback((equipo, datos) => {
    const nuevo = crearReporteTecnico(equipo, datos);
    setReportesNuevos((prev) => [nuevo, ...prev]);
    return nuevo;
  }, []);

  const eliminarEquipo = useCallback((id) => {
    setEliminados((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setSelectedId((actual) => (actual === id ? null : actual));
    setReporteId(null);
  }, []);

  const idsEquipos = useMemo(() => records.map((record) => record.id), [records]);

  const openRecord = useCallback((id) => {
    setSelectedId(id);
    setReporteId(null);
  }, []);

  const closeRecord = useCallback(() => {
    setReporteId(null);
    setSelectedId(null);
  }, []);

  const openReporte = useCallback((id) => setReporteId(id), []);
  const closeReporte = useCallback(() => setReporteId(null), []);

  return {
    resumen,
    pagedRecords,
    totalFiltered,
    searchTerm,
    setSearchTerm,
    estadoFiltro,
    setEstadoFiltro,
    empresaFiltro,
    setEmpresaFiltro,
    estados,
    empresas,
    clearFiltros,
    page: currentPage,
    totalPages,
    pageSize,
    pageSizes: PAGE_SIZES,
    rangeStart,
    rangeEnd,
    goToPage,
    setPageSize: setPageSizeAndReset,
    selectedRecord,
    reportesEquipo,
    openRecord,
    closeRecord,
    registrarMantenimiento,
    idsEquipos,
    registrarEquipo,
    eliminarEquipo,
    reporte,
    openReporte,
    closeReporte,
    notice,
    notify,
    closeNotice,
  };
}
