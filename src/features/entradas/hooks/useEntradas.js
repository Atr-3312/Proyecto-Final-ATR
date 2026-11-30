import { useEffect, useMemo, useState } from "react";
import {
  ESTADOS_ENTRADA,
  ESTADOS_FISICOS,
  TIPOS_ENTRADA,
  USUARIOS_ENTRADA,
  getClienteLabel,
  getEntryOrigin,
  getEquipoLabel,
  getInitialEntries,
  getNextEntryCode,
  getRepuestoLabel,
  getRepuestoMaster,
  getServicioLabel,
  getTipoEntradaLabel,
  getUsuarioLabel,
  requiereCliente,
  requiereEquipo,
  requiereObservaciones,
} from "../services/entradasService";

const PAGE_SIZES = [5, 10, 25];

function todayISO() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

function crearDetalleInicial() {
  return {
    id: `detalle-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    repuestoId: null,
    repuestoNombre: "",
    cantidadRequerida: "1",
    estadoFisico: ESTADOS_FISICOS[0].value,
    numeroSerie: "",
    observaciones: "",
  };
}

function createEmptyForm(entradas = []) {
  return {
    codigo: getNextEntryCode(entradas),
    tipoEntrada: "repuesto_cliente",
    usuarioId: USUARIOS_ENTRADA[0]?.id ?? "",
    clienteOrigenId: "",
    servicioId: "",
    equipoId: "",
    fechaEntrada: todayISO(),
    evidenciaUrl: "",
    observaciones: "",
    estado: ESTADOS_ENTRADA[0],
    detalles: [crearDetalleInicial()],
  };
}

export default function useEntradas() {
  const [entradas, setEntradas] = useState(getInitialEntries);
  const [searchTerm, setSearchTermState] = useState("");
  const [filterTipo, setFilterTipoState] = useState("Todos");
  const [filterEstado, setFilterEstadoState] = useState("Todos");
  const [requestedPage, setRequestedPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(PAGE_SIZES[0]);
  const [modalMode, setModalMode] = useState(null);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [formData, setFormData] = useState(() => createEmptyForm());
  const [notification, setNotification] = useState(null);

  const filteredEntries = useMemo(() => {
    const search = searchTerm.trim().toLocaleLowerCase("es");

    return entradas.filter((entrada) => {
      const detalles = (entrada.detalles ?? []).map(getRepuestoLabel).join(" ");
      const matchesSearch = [
        entrada.codigo,
        getEntryOrigin(entrada),
        getTipoEntradaLabel(entrada.tipoEntrada),
        getEquipoLabel(entrada.equipoId),
        getUsuarioLabel(entrada.usuarioId),
        getServicioLabel(entrada.servicioId),
        detalles,
      ].some((valor) =>
        String(valor ?? "").toLocaleLowerCase("es").includes(search),
      );

      const matchesTipo =
        filterTipo === "Todos" || entrada.tipoEntrada === filterTipo;
      const matchesEstado =
        filterEstado === "Todos" || entrada.estado === filterEstado;

      return matchesSearch && matchesTipo && matchesEstado;
    });
  }, [entradas, searchTerm, filterTipo, filterEstado]);

  const pageCount = Math.max(1, Math.ceil(filteredEntries.length / pageSize));
  const currentPage = Math.min(requestedPage, pageCount);
  const paginatedEntries = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredEntries.slice(startIndex, startIndex + pageSize);
  }, [filteredEntries, currentPage, pageSize]);

  const rangeStart =
    filteredEntries.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, filteredEntries.length);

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

  const setPageSize = (value) => {
    setPageSizeState(Number(value));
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
      tipoEntrada: entrada.tipoEntrada,
      usuarioId: entrada.usuarioId,
      clienteOrigenId: entrada.clienteOrigenId ?? "",
      servicioId: entrada.servicioId ?? "",
      equipoId: entrada.equipoId ?? "",
      fechaEntrada: entrada.fechaEntrada,
      evidenciaUrl: entrada.evidenciaUrl ?? "",
      observaciones: entrada.observaciones ?? "",
      estado: entrada.estado ?? ESTADOS_ENTRADA[0],
      detalles: (entrada.detalles ?? []).map((detalle) => ({
        ...detalle,
        cantidadRequerida: String(detalle.cantidadRequerida ?? 1),
      })),
    });
    setModalMode("edit");
  };

  const setFormField = (campo, valor) => {
    setFormData((prev) => {
      const next = { ...prev, [campo]: valor };

      if (campo === "tipoEntrada") {
        if (valor === "compra_proveedor") {
          next.clienteOrigenId = "";
          next.servicioId = "";
          next.equipoId = "";
        }
        if (valor === "equipo_recibido") {
          next.detalles = [];
        } else if ((prev.detalles ?? []).length === 0) {
          next.detalles = [crearDetalleInicial()];
        }
      }

      if (campo === "clienteOrigenId") next.servicioId = "";

      return next;
    });
  };

  const setDetalle = (indice, campo, valor) => {
    setFormData((prev) => {
      const detalles = (prev.detalles ?? []).map((detalle, posicion) => {
        if (posicion !== indice) return detalle;

        const siguiente = { ...detalle, [campo]: valor };
        if (campo === "repuestoNombre") {
          const maestro = getRepuestoMaster(valor);
          siguiente.repuestoId = maestro?.id ?? null;
        }
        return siguiente;
      });

      return { ...prev, detalles };
    });
  };

  const agregarDetalle = () => {
    setFormData((prev) => ({
      ...prev,
      detalles: [...(prev.detalles ?? []), crearDetalleInicial()],
    }));
  };

  const quitarDetalle = (indice) => {
    setFormData((prev) => ({
      ...prev,
      detalles: (prev.detalles ?? []).filter((_, posicion) => posicion !== indice),
    }));
  };

  const saveEntry = (event) => {
    event.preventDefault();

    const detalles = (formData.detalles ?? []).map((detalle, indice) => ({
      id: detalle.id || `detalle-${indice + 1}`,
      repuestoId: detalle.repuestoId ?? null,
      repuestoNombre: String(detalle.repuestoNombre ?? "").trim(),
      cantidadRequerida: Number(detalle.cantidadRequerida) || 0,
      estadoFisico: detalle.estadoFisico,
      numeroSerie: String(detalle.numeroSerie ?? "").trim(),
      observaciones: String(detalle.observaciones ?? "").trim(),
    }));

    const normalizedEntry = {
      tipoEntrada: formData.tipoEntrada,
      usuarioId: Number(formData.usuarioId),
      clienteOrigenId: formData.clienteOrigenId || "",
      servicioId: formData.servicioId || "",
      equipoId: formData.equipoId || "",
      fechaEntrada: formData.fechaEntrada,
      evidenciaUrl: String(formData.evidenciaUrl ?? "").trim(),
      observaciones: String(formData.observaciones ?? "").trim(),
      estado: formData.estado,
      detalles,
    };

    const errores = [];

    if (!normalizedEntry.fechaEntrada) {
      errores.push("Selecciona la fecha de entrada.");
    }

    if (!TIPOS_ENTRADA.some((tipo) => tipo.value === normalizedEntry.tipoEntrada)) {
      errores.push("Selecciona un tipo de entrada válido.");
    }

    if (!USUARIOS_ENTRADA.some((usuario) => usuario.id === normalizedEntry.usuarioId)) {
      errores.push("Selecciona el usuario que recibe la entrada.");
    }

    if (!ESTADOS_ENTRADA.includes(normalizedEntry.estado)) {
      errores.push("Selecciona un estado de entrada válido.");
    }

    if (requiereCliente(normalizedEntry.tipoEntrada) && !normalizedEntry.clienteOrigenId) {
      errores.push("Selecciona el cliente que entrega el repuesto.");
    }

    if (requiereEquipo(normalizedEntry.tipoEntrada) && !normalizedEntry.equipoId) {
      errores.push("Selecciona el equipo recibido.");
    }

    if (
      requiereObservaciones(normalizedEntry.tipoEntrada) &&
      !normalizedEntry.observaciones
    ) {
      errores.push("Indica en las observaciones el origen o detalle de la entrada.");
    }

    if (
      normalizedEntry.clienteOrigenId &&
      !getClienteLabel(normalizedEntry.clienteOrigenId)
    ) {
      errores.push("El cliente seleccionado no es válido.");
    }

    if (
      normalizedEntry.servicioId &&
      getServicioLabel(normalizedEntry.servicioId) === "Sin servicio asociado"
    ) {
      errores.push("El servicio seleccionado no es válido.");
    }

    if (
      normalizedEntry.equipoId &&
      getEquipoLabel(normalizedEntry.equipoId) === "Sin equipo asociado"
    ) {
      errores.push("El equipo seleccionado no es válido.");
    }

    if (normalizedEntry.tipoEntrada !== "equipo_recibido") {
      if (detalles.length === 0) {
        errores.push("Agrega al menos un repuesto a la entrada.");
      }

      detalles.forEach((detalle, indice) => {
        if (!detalle.repuestoNombre) {
          errores.push(`Indica el repuesto de la fila ${indice + 1}.`);
        }
        if (!Number.isInteger(detalle.cantidadRequerida) || detalle.cantidadRequerida <= 0) {
          errores.push(`La cantidad de la fila ${indice + 1} debe ser un entero mayor que cero.`);
        }
        if (!ESTADOS_FISICOS.some((estado) => estado.value === detalle.estadoFisico)) {
          errores.push(`Selecciona un estado físico válido en la fila ${indice + 1}.`);
        }
      });
    }

    if (errores.length > 0) {
      notify(errores[0], "error");
      return;
    }

    if (modalMode === "create") {
      const newEntry = {
        id: entradas.reduce((maxId, entrada) => Math.max(maxId, entrada.id), 0) + 1,
        codigo: getNextEntryCode(entradas),
        ...normalizedEntry,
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

  const updateEntryStatus = (entrada, estado) => {
    if (!entrada || !ESTADOS_ENTRADA.includes(estado) || entrada.estado === estado) {
      return;
    }

    setEntradas((current) =>
      current.map((item) =>
        item.id === entrada.id ? { ...item, estado } : item,
      ),
    );
    setSelectedEntry((current) =>
      current && current.id === entrada.id ? { ...current, estado } : current,
    );
    notify(`Estado de la entrada ${entrada.codigo} actualizado a ${estado}.`);
  };

  return {
    entradas,
    filteredEntries,
    paginatedEntries,
    currentPage,
    pageCount,
    pageSize,
    pageSizes: PAGE_SIZES,
    rangeStart,
    rangeEnd,
    setPageSize,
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
    setDetalle,
    agregarDetalle,
    quitarDetalle,
    notification,
    clearNotification,
    openCreate,
    openView,
    openEdit,
    closeModal,
    saveEntry,
    updateEntryStatus,
  };
}

