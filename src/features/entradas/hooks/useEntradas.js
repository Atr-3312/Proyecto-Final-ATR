import { useEffect, useMemo, useState } from "react";
import {
  ESTADOS_ENTRADA,
  ESTADOS_FISICOS,
  TECNICOS_ENTRADA,
  TIPOS_ENTRADA,
  getInitialEntries,
  getNextEntryCode,
  getServiceLabel,
  requiereCliente,
  requiereProveedor,
} from "../services/entradasService";

const ENTRADAS_PER_PAGE = 5;

function todayISO() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

function createEmptyForm(entradas = []) {
  return {
    codigo: getNextEntryCode(entradas),
    fechaIngreso: todayISO(),
    tipo: TIPOS_ENTRADA[0],
    cliente: "",
    proveedor: "",
    servicioId: "",
    equipo: "",
    repuesto: "",
    marca: "",
    modelo: "",
    numeroSerie: "",
    cantidad: "1",
    estadoFisico: ESTADOS_FISICOS[0],
    recibidoPor: TECNICOS_ENTRADA[0] ?? "",
    estado: "Recibido",
    evidencia: "",
    observaciones: "",
  };
}

export default function useEntradas() {
  const [entradas, setEntradas] = useState(getInitialEntries);
  const [searchTerm, setSearchTermState] = useState("");
  const [filterTipo, setFilterTipoState] = useState("Todos");
  const [filterEstado, setFilterEstadoState] = useState("Todos");
  const [requestedPage, setRequestedPage] = useState(1);
  const [modalMode, setModalMode] = useState(null);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [formData, setFormData] = useState(() => createEmptyForm());
  const [notification, setNotification] = useState(null);

  const filteredEntries = useMemo(() => {
    const search = searchTerm.trim().toLocaleLowerCase("es");

    return entradas.filter((entrada) => {
      const matchesSearch = [
        entrada.codigo,
        entrada.cliente,
        entrada.proveedor,
        entrada.repuesto,
        entrada.marca,
        entrada.modelo,
        entrada.numeroSerie,
        entrada.equipo,
        entrada.recibidoPor,
        getServiceLabel(entrada.servicioId),
      ].some((valor) =>
        String(valor ?? "").toLocaleLowerCase("es").includes(search),
      );

      const matchesTipo = filterTipo === "Todos" || entrada.tipo === filterTipo;
      const matchesEstado =
        filterEstado === "Todos" || entrada.estado === filterEstado;

      return matchesSearch && matchesTipo && matchesEstado;
    });
  }, [entradas, searchTerm, filterTipo, filterEstado]);

  const pageCount = Math.max(1, Math.ceil(filteredEntries.length / ENTRADAS_PER_PAGE));
  const currentPage = Math.min(requestedPage, pageCount);
  const paginatedEntries = useMemo(() => {
    const startIndex = (currentPage - 1) * ENTRADAS_PER_PAGE;
    return filteredEntries.slice(startIndex, startIndex + ENTRADAS_PER_PAGE);
  }, [filteredEntries, currentPage]);

  useEffect(() => {
    if (requestedPage !== currentPage) setRequestedPage(currentPage);
  }, [requestedPage, currentPage]);

  const setSearchTerm = (value) => {
    setSearchTermState(value);
    setRequestedPage(1);
  };

  const setFilterTipo = (value) => {
    setFilterTipoState(value);
    setRequestedPage(1);
  };

  const setFilterEstado = (value) => {
    setFilterEstadoState(value);
    setRequestedPage(1);
  };

  const notify = (message, variant = "success") => {
    setNotification({ id: Date.now(), message, variant });
  };

  const clearNotification = () => setNotification(null);

  const closeModal = () => {
    setModalMode(null);
    setSelectedEntry(null);
  };

  const openCreate = () => {
    setFormData(createEmptyForm(entradas));
    setSelectedEntry(null);
    setModalMode("create");
  };

  const openView = (entrada) => {
    setSelectedEntry(entrada);
    setModalMode("view");
  };

  const openEdit = (entrada) => {
    setSelectedEntry(entrada);
    setFormData({
      codigo: entrada.codigo,
      fechaIngreso: entrada.fechaIngreso,
      tipo: entrada.tipo,
      cliente: entrada.cliente ?? "",
      proveedor: entrada.proveedor ?? "",
      servicioId: entrada.servicioId ?? "",
      equipo: entrada.equipo ?? "",
      repuesto: entrada.repuesto ?? "",
      marca: entrada.marca ?? "",
      modelo: entrada.modelo ?? "",
      numeroSerie: entrada.numeroSerie ?? "",
      cantidad: String(entrada.cantidad ?? 1),
      estadoFisico: entrada.estadoFisico ?? ESTADOS_FISICOS[0],
      recibidoPor: entrada.recibidoPor ?? TECNICOS_ENTRADA[0] ?? "",
      estado: entrada.estado ?? ESTADOS_ENTRADA[0],
      evidencia: entrada.evidencia ?? "",
      observaciones: entrada.observaciones ?? "",
    });
    setModalMode("edit");
  };

  const setFormField = (campo, valor) => {
    setFormData((prev) => {
      const next = { ...prev, [campo]: valor };

      if (campo === "tipo") {
        if (valor === "Compra a proveedor") {
          next.cliente = "";
          next.servicioId = "";
        }
        if (!requiereProveedor(valor)) next.proveedor = "";
      }

      if (campo === "cliente") next.servicioId = "";

      return next;
    });
  };

  const saveEntry = (event) => {
    event.preventDefault();

    const normalizedEntry = {
      ...formData,
      cliente: formData.cliente.trim(),
      proveedor: formData.proveedor.trim(),
      servicioId: formData.servicioId.trim(),
      equipo: formData.equipo.trim(),
      repuesto: formData.repuesto.trim(),
      marca: formData.marca.trim(),
      modelo: formData.modelo.trim(),
      numeroSerie: formData.numeroSerie.trim(),
      cantidad: Number(formData.cantidad) || 0,
      recibidoPor: formData.recibidoPor.trim(),
      evidencia: formData.evidencia.trim(),
      observaciones: formData.observaciones.trim(),
    };

    if (!normalizedEntry.fechaIngreso || !normalizedEntry.tipo) {
      notify("Completa la fecha y el tipo de entrada.", "error");
      return;
    }

    if (!normalizedEntry.repuesto) {
      notify("Indica el repuesto o equipo que ingresa.", "error");
      return;
    }

    if (!Number.isInteger(normalizedEntry.cantidad) || normalizedEntry.cantidad <= 0) {
      notify("La cantidad debe ser un número entero mayor que cero.", "error");
      return;
    }

    if (requiereCliente(normalizedEntry.tipo) && !normalizedEntry.cliente) {
      notify("Selecciona el cliente que entrega el repuesto o equipo.", "error");
      return;
    }

    if (requiereProveedor(normalizedEntry.tipo) && !normalizedEntry.proveedor) {
      notify("Indica el proveedor de la entrada.", "error");
      return;
    }

    if (modalMode === "create") {
      const newEntry = {
        id: entradas.reduce((maxId, entrada) => Math.max(maxId, entrada.id), 0) + 1,
        ...normalizedEntry,
        codigo: getNextEntryCode(entradas),
      };

      setEntradas((current) => [newEntry, ...current]);
      setRequestedPage(1);
      notify(`Entrada ${newEntry.codigo} registrada correctamente.`);
    } else if (modalMode === "edit" && selectedEntry) {
      setEntradas((current) =>
        current.map((entrada) =>
          entrada.id === selectedEntry.id
            ? { ...entrada, ...normalizedEntry }
            : entrada,
        ),
      );
      notify(`Cambios guardados para la entrada ${selectedEntry.codigo}.`);
    }

    closeModal();
  };

  return {
    entradas,
    filteredEntries,
    paginatedEntries,
    currentPage,
    pageCount,
    entradasPerPage: ENTRADAS_PER_PAGE,
    setCurrentPage: setRequestedPage,
    searchTerm,
    setSearchTerm,
    filterTipo,
    setFilterTipo,
    filterEstado,
    setFilterEstado,
    modalMode,
    selectedEntry,
    formData,
    setFormField,
    notification,
    clearNotification,
    openCreate,
    openView,
    openEdit,
    closeModal,
    saveEntry,
  };
}
