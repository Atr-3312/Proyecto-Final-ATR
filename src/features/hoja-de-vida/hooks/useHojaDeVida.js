import { useCallback, useMemo, useState } from "react";
import {
  ESTADOS_EQUIPO,
  TIPOS_EQUIPO,
  crearEquipo,
  crearReporteTecnico,
  getHojaVidaRecords,
  getHojaVidaRegistro,
  getReporteTecnico,
  getReportesPorEquipo,
  resumirEquipo,
  resumirReporte,
} from "../services/hojaDeVidaService";

const PAGE_SIZES = [10, 25, 50];

function normalizarNombre(valor) {
  return String(valor ?? "").trim().replace(/\s+/g, " ");
}

function existeNombre(lista, valor) {
  const buscado = valor.toLocaleLowerCase("es");
  return lista.some((item) => item.toLocaleLowerCase("es") === buscado);
}

// Estado del módulo: listado de equipos (búsqueda, filtros y paginación),
// equipo seleccionado, reporte técnico abierto y altas de la sesión.
export default function useHojaDeVida() {
  const [equiposNuevos, setEquiposNuevos] = useState([]);
  const [equiposEditados, setEquiposEditados] = useState([]);
  const [reportesNuevos, setReportesNuevos] = useState([]);
  const [eliminados, setEliminados] = useState([]);
  const [estadosPorEquipo, setEstadosPorEquipo] = useState({});
  const [estadosCatalogo, setEstadosCatalogo] = useState(() => [...ESTADOS_EQUIPO]);
  const [tiposEquipoCatalogo, setTiposEquipoCatalogo] = useState(() => [...TIPOS_EQUIPO]);

  const records = useMemo(() => {
    const editadosPorId = new Map(
      equiposEditados.map((equipo) => [equipo.id, equipo]),
    );

    const base = [
      ...equiposNuevos.map((equipo) =>
        resumirEquipo(editadosPorId.get(equipo.id) ?? equipo),
      ),
      ...getHojaVidaRecords().map((record) =>
        editadosPorId.has(record.id)
          ? resumirEquipo(editadosPorId.get(record.id))
          : record,
      ),
    ]
      .filter((record) => !eliminados.includes(record.id))
      .map((record) => ({
        ...record,
        estado: estadosPorEquipo[record.id] ?? record.estado,
      }));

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
  }, [equiposNuevos, equiposEditados, reportesNuevos, eliminados, estadosPorEquipo]);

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

  const estados = estadosCatalogo;
  const tiposEquipo = tiposEquipoCatalogo;

  const usosEstados = useMemo(
    () =>
      records.reduce((acc, record) => {
        acc[record.estado] = (acc[record.estado] ?? 0) + 1;
        return acc;
      }, {}),
    [records],
  );

  const usosTipos = useMemo(
    () =>
      records.reduce((acc, record) => {
        if (!record.tipoEquipo) return acc;
        acc[record.tipoEquipo] = (acc[record.tipoEquipo] ?? 0) + 1;
        return acc;
      }, {}),
    [records],
  );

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

    const base =
      equiposEditados.find((equipo) => equipo.id === selectedId) ??
      equiposNuevos.find((equipo) => equipo.id === selectedId) ??
      getHojaVidaRegistro(selectedId);

    if (!base) return null;

    return {
      ...base,
      estado: estadosPorEquipo[selectedId] ?? base.estado,
    };
  }, [equiposNuevos, eliminados, selectedId, estadosPorEquipo]);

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

  const obtenerEquipo = useCallback(
    (id) =>
      equiposEditados.find((equipo) => equipo.id === id) ??
      equiposNuevos.find((equipo) => equipo.id === id) ??
      getHojaVidaRegistro(id),
    [equiposEditados, equiposNuevos],
  );

  const editarEquipo = useCallback(
    (datos) => {
      const actualizado = crearEquipo(datos);
      const id = actualizado.id;

      setEquiposEditados((prev) => [
        actualizado,
        ...prev.filter((equipo) => equipo.id !== id),
      ]);
      setEquiposNuevos((prev) =>
        prev.map((equipo) => (equipo.id === id ? actualizado : equipo)),
      );
      setEstadosPorEquipo((prev) => {
        if (!(id in prev)) return prev;
        const siguiente = { ...prev };
        delete siguiente[id];
        return siguiente;
      });

      return actualizado;
    },
    [],
  );

  const cambiarEstadoEquipo = useCallback(
    (id, estado) => {
      if (!estadosCatalogo.includes(estado)) return;

      setEstadosPorEquipo((prev) =>
        prev[id] === estado ? prev : { ...prev, [id]: estado },
      );
      notify(`Estado del equipo ${id} actualizado a ${estado}.`);
    },
    [estadosCatalogo, notify],
  );

  const agregarEstadoEquipo = useCallback(
    (nombre) => {
      const valor = normalizarNombre(nombre);

      if (!valor) return { ok: false, message: "Escribe un nombre para el estado." };
      if (existeNombre(estadosCatalogo, valor)) {
        return { ok: false, message: "Ese estado ya existe." };
      }

      setEstadosCatalogo((prev) => [...prev, valor]);
      notify(`Estado "${valor}" agregado.`);
      return { ok: true };
    },
    [estadosCatalogo, notify],
  );

  const editarEstadoEquipo = useCallback(
    (anterior, nombre) => {
      const valor = normalizarNombre(nombre);

      if (!valor) return { ok: false, message: "Escribe un nombre para el estado." };
      if (usosEstados[anterior] > 0) {
        return {
          ok: false,
          message: "No se puede editar un estado que está en uso.",
        };
      }
      if (valor !== anterior && existeNombre(estadosCatalogo, valor)) {
        return { ok: false, message: "Ese estado ya existe." };
      }

      setEstadosCatalogo((prev) =>
        prev.map((item) => (item === anterior ? valor : item)),
      );
      notify(`Estado "${anterior}" actualizado a "${valor}".`);
      return { ok: true };
    },
    [estadosCatalogo, notify, usosEstados],
  );

  const eliminarEstadoEquipo = useCallback(
    (nombre) => {
      if (estadosCatalogo.length <= 1) {
        return { ok: false, message: "Debe quedar al menos un estado." };
      }
      if (usosEstados[nombre] > 0) {
        return {
          ok: false,
          message: "No se puede eliminar un estado que está en uso.",
        };
      }

      setEstadosCatalogo((prev) => prev.filter((item) => item !== nombre));
      notify(`Estado "${nombre}" eliminado.`);
      return { ok: true };
    },
    [estadosCatalogo, notify, usosEstados],
  );

  const agregarTipoEquipo = useCallback(
    (nombre) => {
      const valor = normalizarNombre(nombre);

      if (!valor) return { ok: false, message: "Escribe un nombre para el tipo." };
      if (existeNombre(tiposEquipoCatalogo, valor)) {
        return { ok: false, message: "Ese tipo de equipo ya existe." };
      }

      setTiposEquipoCatalogo((prev) => [...prev, valor]);
      notify(`Tipo de equipo "${valor}" agregado.`);
      return { ok: true };
    },
    [notify, tiposEquipoCatalogo],
  );

  const editarTipoEquipo = useCallback(
    (anterior, nombre) => {
      const valor = normalizarNombre(nombre);

      if (!valor) return { ok: false, message: "Escribe un nombre para el tipo." };
      if (usosTipos[anterior] > 0) {
        return {
          ok: false,
          message: "No se puede editar un tipo que está en uso.",
        };
      }
      if (valor !== anterior && existeNombre(tiposEquipoCatalogo, valor)) {
        return { ok: false, message: "Ese tipo de equipo ya existe." };
      }

      setTiposEquipoCatalogo((prev) =>
        prev.map((item) => (item === anterior ? valor : item)),
      );
      notify(`Tipo de equipo "${anterior}" actualizado a "${valor}".`);
      return { ok: true };
    },
    [notify, tiposEquipoCatalogo, usosTipos],
  );

  const eliminarTipoEquipo = useCallback(
    (nombre) => {
      if (tiposEquipoCatalogo.length <= 1) {
        return { ok: false, message: "Debe quedar al menos un tipo de equipo." };
      }
      if (usosTipos[nombre] > 0) {
        return {
          ok: false,
          message: "No se puede eliminar un tipo que está en uso.",
        };
      }

      setTiposEquipoCatalogo((prev) => prev.filter((item) => item !== nombre));
      notify(`Tipo de equipo "${nombre}" eliminado.`);
      return { ok: true };
    },
    [notify, tiposEquipoCatalogo, usosTipos],
  );

  const registrarMantenimiento = useCallback((equipo, datos) => {
    const nuevo = crearReporteTecnico(equipo, datos);
    setReportesNuevos((prev) => [nuevo, ...prev]);
    return nuevo;
  }, []);

  const eliminarEquipo = useCallback((id) => {
    setEliminados((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setEstadosPorEquipo((prev) => {
      if (!(id in prev)) return prev;
      const siguiente = { ...prev };
      delete siguiente[id];
      return siguiente;
    });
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
    tiposEquipo,
    usosEstados,
    usosTipos,
    agregarEstadoEquipo,
    editarEstadoEquipo,
    eliminarEstadoEquipo,
    agregarTipoEquipo,
    editarTipoEquipo,
    eliminarTipoEquipo,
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
    obtenerEquipo,
    editarEquipo,
    cambiarEstadoEquipo,
    eliminarEquipo,
    reporte,
    openReporte,
    closeReporte,
    notice,
    notify,
    closeNotice,
  };
}
