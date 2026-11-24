import { useEffect, useMemo, useState } from "react";
import {
  AREAS_EMPLEADO,
  CARGOS_EMPLEADO,
  ESTADOS_EMPLEADO,
  TIPOS_CONTRATO,
  getInitialEmployees,
  getNextEmployeeCode,
  normalizeEmployeeDocument,
} from "../services/empleadosService";

const EMPLEADOS_PER_PAGE = 5;

function todayISO() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

function createEmptyForm(empleados = []) {
  return {
    codigo: getNextEmployeeCode(empleados),
    nombre: "",
    documento: "",
    cargo: CARGOS_EMPLEADO[0],
    area: AREAS_EMPLEADO[0],
    telefono: "",
    email: "",
    fechaIngreso: todayISO(),
    tipoContrato: TIPOS_CONTRATO[0],
    estado: ESTADOS_EMPLEADO[0],
    contactoEmergenciaNombre: "",
    contactoEmergenciaTelefono: "",
    observaciones: "",
  };
}

export default function useEmpleados() {
  const [empleados, setEmpleados] = useState(getInitialEmployees);
  const [searchTerm, setSearchTermState] = useState("");
  const [filterArea, setFilterAreaState] = useState("Todas");
  const [filterCargo, setFilterCargoState] = useState("Todos");
  const [filterStatus, setFilterStatusState] = useState("Todos");
  const [requestedPage, setRequestedPage] = useState(1);
  const [modalMode, setModalMode] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [formData, setFormData] = useState(() => createEmptyForm());
  const [notification, setNotification] = useState(null);

  const filteredEmployees = useMemo(() => {
    const search = searchTerm.trim().toLocaleLowerCase("es");
    const searchDocument = normalizeEmployeeDocument(searchTerm);

    return empleados.filter((empleado) => {
      const matchesSearch =
        [
          empleado.codigo,
          empleado.nombre,
          empleado.documento,
          empleado.cargo,
          empleado.area,
          empleado.telefono,
          empleado.email,
        ].some((valor) =>
          String(valor ?? "").toLocaleLowerCase("es").includes(search),
        ) ||
        (searchDocument.length > 0 &&
          normalizeEmployeeDocument(empleado.documento).includes(searchDocument));

      const matchesArea = filterArea === "Todas" || empleado.area === filterArea;
      const matchesCargo = filterCargo === "Todos" || empleado.cargo === filterCargo;
      const matchesStatus =
        filterStatus === "Todos" || empleado.estado === filterStatus;

      return matchesSearch && matchesArea && matchesCargo && matchesStatus;
    });
  }, [empleados, searchTerm, filterArea, filterCargo, filterStatus]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredEmployees.length / EMPLEADOS_PER_PAGE),
  );
  const currentPage = Math.min(requestedPage, pageCount);
  const paginatedEmployees = useMemo(() => {
    const startIndex = (currentPage - 1) * EMPLEADOS_PER_PAGE;
    return filteredEmployees.slice(startIndex, startIndex + EMPLEADOS_PER_PAGE);
  }, [filteredEmployees, currentPage]);

  useEffect(() => {
    if (requestedPage !== currentPage) setRequestedPage(currentPage);
  }, [requestedPage, currentPage]);

  const setSearchTerm = (value) => {
    setSearchTermState(value);
    setRequestedPage(1);
  };

  const setFilterArea = (value) => {
    setFilterAreaState(value);
    setRequestedPage(1);
  };

  const setFilterCargo = (value) => {
    setFilterCargoState(value);
    setRequestedPage(1);
  };

  const setFilterStatus = (value) => {
    setFilterStatusState(value);
    setRequestedPage(1);
  };

  const notify = (message, variant = "success") => {
    setNotification({ id: Date.now(), message, variant });
  };

  const clearNotification = () => setNotification(null);

  const closeModal = () => {
    setModalMode(null);
    setSelectedEmployee(null);
  };

  const openCreate = () => {
    setFormData(createEmptyForm(empleados));
    setSelectedEmployee(null);
    setModalMode("create");
  };

  const openView = (empleado) => {
    setSelectedEmployee(empleado);
    setModalMode("view");
  };

  const openEdit = (empleado) => {
    setSelectedEmployee(empleado);
    setFormData({
      codigo: empleado.codigo,
      nombre: empleado.nombre,
      documento: empleado.documento,
      cargo: empleado.cargo,
      area: empleado.area,
      telefono: empleado.telefono,
      email: empleado.email,
      fechaIngreso: empleado.fechaIngreso,
      tipoContrato: empleado.tipoContrato,
      estado: empleado.estado,
      contactoEmergenciaNombre: empleado.contactoEmergenciaNombre ?? "",
      contactoEmergenciaTelefono: empleado.contactoEmergenciaTelefono ?? "",
      observaciones: empleado.observaciones ?? "",
    });
    setModalMode("edit");
  };

  const openStatusChange = (empleado) => {
    setSelectedEmployee(empleado);
    setModalMode("status");
  };

  const setFormField = (campo, valor) => {
    setFormData((prev) => ({ ...prev, [campo]: valor }));
  };

  const saveEmployee = (event) => {
    event.preventDefault();

    const normalizedEmployee = {
      ...formData,
      nombre: formData.nombre.trim(),
      documento: formData.documento.trim(),
      telefono: formData.telefono.trim(),
      email: formData.email.trim().toLocaleLowerCase("es"),
      contactoEmergenciaNombre: formData.contactoEmergenciaNombre.trim(),
      contactoEmergenciaTelefono: formData.contactoEmergenciaTelefono.trim(),
      observaciones: formData.observaciones.trim(),
    };

    const requiredFields = [
      "nombre",
      "documento",
      "cargo",
      "area",
      "telefono",
      "email",
      "fechaIngreso",
      "tipoContrato",
      "estado",
    ];

    if (requiredFields.some((campo) => !String(normalizedEmployee[campo] ?? "").trim())) {
      notify("Completa todos los campos obligatorios.", "error");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmployee.email)) {
      notify("Ingresa un correo electrónico válido.", "error");
      return;
    }

    const duplicateDocument = empleados.some(
      (empleado) =>
        empleado.id !== selectedEmployee?.id &&
        normalizeEmployeeDocument(empleado.documento) ===
          normalizeEmployeeDocument(normalizedEmployee.documento),
    );

    if (duplicateDocument) {
      notify("Ya existe un empleado con ese documento.", "error");
      return;
    }

    const duplicateEmail = empleados.some(
      (empleado) =>
        empleado.id !== selectedEmployee?.id &&
        empleado.email.toLocaleLowerCase("es") === normalizedEmployee.email,
    );

    if (duplicateEmail) {
      notify("Ya existe un empleado con ese correo electrónico.", "error");
      return;
    }

    if (modalMode === "create") {
      const newEmployee = {
        id: empleados.reduce((maxId, empleado) => Math.max(maxId, empleado.id), 0) + 1,
        ...normalizedEmployee,
        codigo: getNextEmployeeCode(empleados),
      };

      setEmpleados((current) => [newEmployee, ...current]);
      setRequestedPage(1);
      notify(`Empleado ${newEmployee.nombre} registrado correctamente.`);
    } else if (modalMode === "edit" && selectedEmployee) {
      setEmpleados((current) =>
        current.map((empleado) =>
          empleado.id === selectedEmployee.id
            ? { ...empleado, ...normalizedEmployee }
            : empleado,
        ),
      );
      notify(`Cambios guardados para ${normalizedEmployee.nombre}.`);
    }

    closeModal();
  };

  const toggleEmployeeStatus = () => {
    if (!selectedEmployee) return;

    const nextStatus = selectedEmployee.estado === "Activo" ? "Inactivo" : "Activo";

    setEmpleados((current) =>
      current.map((empleado) =>
        empleado.id === selectedEmployee.id
          ? { ...empleado, estado: nextStatus }
          : empleado,
      ),
    );

    notify(
      `Empleado ${selectedEmployee.nombre} ${
        nextStatus === "Activo" ? "reactivado" : "desactivado"
      } correctamente.`,
    );
    closeModal();
  };

  return {
    empleados,
    filteredEmployees,
    paginatedEmployees,
    currentPage,
    pageCount,
    empleadosPerPage: EMPLEADOS_PER_PAGE,
    setCurrentPage: setRequestedPage,
    searchTerm,
    setSearchTerm,
    filterArea,
    setFilterArea,
    filterCargo,
    setFilterCargo,
    filterStatus,
    setFilterStatus,
    modalMode,
    selectedEmployee,
    formData,
    setFormData,
    setFormField,
    notification,
    clearNotification,
    openCreate,
    openView,
    openEdit,
    openStatusChange,
    closeModal,
    saveEmployee,
    toggleEmployeeStatus,
  };
}
