import { useEffect, useMemo, useState } from "react";
import {
  CARGOS,
  ROLES_USUARIO,
  getCargoById,
  getEmployeeStatusLabel,
  getInitialEmployees,
  getNextEmployeeCode,
  getNextUserIdentifier,
  getNextUserId,
  getRoleById,
  normalizeEmployeeDocument,
} from "../services/empleadosService";

const PAGE_SIZES = [7, 10, 25];

function todayISO() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

function createEmptyForm() {
  const cargoInicial = CARGOS.find((cargo) => cargo.estado) ?? CARGOS[0];
  const rolInicial = ROLES_USUARIO.find((rol) => rol.id === 2) ?? ROLES_USUARIO[0];

  return {
    nombre: "",
    documento: "",
    cargoId: cargoInicial?.id ?? "",
    rolId: rolInicial?.id ?? "",
    telefono: "",
    correo: "",
    fechaIngreso: todayISO(),
    estado: true,
    observaciones: "",
  };
}

export function validarEmpleado(form, empleados, selectedId) {
  const errores = {};
  const nombre = String(form.nombre ?? "").trim();
  const documento = String(form.documento ?? "").trim();
  const telefono = String(form.telefono ?? "").trim();
  const correo = String(form.correo ?? "").trim().toLocaleLowerCase("es");
  const fechaIngreso = String(form.fechaIngreso ?? "").trim();
  const observaciones = String(form.observaciones ?? "").trim();
  const hoy = todayISO();

  if (!nombre) {
    errores.nombre = "El nombre es obligatorio.";
  } else if (nombre.length < 3) {
    errores.nombre = "El nombre debe tener al menos 3 caracteres.";
  } else if (nombre.length > 150) {
    errores.nombre = "El nombre no puede superar los 150 caracteres.";
  } else if (!/^[\p{L}\s'.-]+$/u.test(nombre)) {
    errores.nombre = "El nombre solo puede contener letras, espacios, apóstrofos o guiones.";
  }

  if (!documento) {
    errores.documento = "El documento es obligatorio.";
  } else if (!/^[\d.\-\s]{6,30}$/.test(documento)) {
    errores.documento = "Usa entre 6 y 30 caracteres: números, puntos, guiones o espacios.";
  } else if (
    empleados.some(
      (empleado) =>
        empleado.id !== selectedId &&
        normalizeEmployeeDocument(empleado.documento) ===
          normalizeEmployeeDocument(documento),
    )
  ) {
    errores.documento = "Ya existe un empleado con ese documento.";
  }

  if (!telefono) {
    errores.telefono = "El teléfono es obligatorio.";
  } else if (
    !/^\+?[\d\s().-]{7,20}$/.test(telefono) ||
    telefono.replace(/\D/g, "").length < 7
  ) {
    errores.telefono = "Ingresa un teléfono válido de 7 a 20 caracteres.";
  }

  if (!correo) {
    errores.correo = "El correo electrónico es obligatorio.";
  } else if (
    correo.length > 150 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)
  ) {
    errores.correo = "Ingresa un correo electrónico válido.";
  } else if (
    empleados.some(
      (empleado) =>
        empleado.id !== selectedId &&
        (empleado.usuario?.correo ?? "").toLocaleLowerCase("es") === correo,
    )
  ) {
    errores.correo = "Ya existe un empleado con ese correo electrónico.";
  }

  if (!fechaIngreso) {
    errores.fechaIngreso = "Selecciona la fecha de ingreso.";
  } else if (Number.isNaN(new Date(`${fechaIngreso}T00:00:00`).getTime())) {
    errores.fechaIngreso = "Selecciona una fecha válida.";
  } else if (fechaIngreso > hoy) {
    errores.fechaIngreso = "La fecha de ingreso no puede ser futura.";
  } else if (fechaIngreso < "1900-01-01") {
    errores.fechaIngreso = "La fecha de ingreso no puede ser anterior a 1900.";
  }

  if (!getCargoById(form.cargoId)) {
    errores.cargoId = "Selecciona un cargo válido.";
  }

  if (!getRoleById(form.rolId)) {
    errores.rolId = "Selecciona un rol de acceso válido.";
  }

  if (observaciones.length > 1000) {
    errores.observaciones = "Las observaciones no pueden superar los 1000 caracteres.";
  }

  return errores;
}

export default function useEmpleados() {
  const [empleados, setEmpleados] = useState(getInitialEmployees);
  const [searchTerm, setSearchTermState] = useState("");
  const [filterCargo, setFilterCargoState] = useState("Todos");
  const [filterStatus, setFilterStatusState] = useState("Todos");
  const [requestedPage, setRequestedPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(PAGE_SIZES[0]);
  const [modalMode, setModalMode] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [formData, setFormData] = useState(() => createEmptyForm());
  const [errores, setErrores] = useState({});
  const [notification, setNotification] = useState(null);

  const filteredEmployees = useMemo(() => {
    const search = searchTerm.trim().toLocaleLowerCase("es");
    const searchDocument = normalizeEmployeeDocument(searchTerm);

    return empleados.filter((empleado) => {
      const matchesSearch =
        [
          empleado.codigo,
          empleado.documento,
          empleado.usuario?.nombre,
          empleado.usuario?.correo,
          empleado.usuario?.telefono,
          empleado.cargo?.nombre,
        ].some((valor) =>
          String(valor ?? "").toLocaleLowerCase("es").includes(search),
        ) ||
        (searchDocument.length > 0 &&
          normalizeEmployeeDocument(empleado.documento).includes(searchDocument));

      const matchesCargo =
        filterCargo === "Todos" || String(empleado.cargoId) === String(filterCargo);
      const matchesStatus =
        filterStatus === "Todos" ||
        getEmployeeStatusLabel(empleado.estado) === filterStatus;

      return matchesSearch && matchesCargo && matchesStatus;
    });
  }, [empleados, searchTerm, filterCargo, filterStatus]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredEmployees.length / pageSize),
  );
  const currentPage = Math.min(requestedPage, pageCount);
  const paginatedEmployees = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredEmployees.slice(startIndex, startIndex + pageSize);
  }, [filteredEmployees, currentPage, pageSize]);

  const rangeStart =
    filteredEmployees.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, filteredEmployees.length);

  useEffect(() => {
    if (requestedPage !== currentPage) setRequestedPage(currentPage);
  }, [requestedPage, currentPage]);

  const setSearchTerm = (value) => {
    setSearchTermState(value);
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
    setSelectedEmployee(null);
    setErrores({});
  };

  const openCreate = () => {
    setFormData(createEmptyForm());
    setSelectedEmployee(null);
    setErrores({});
    setModalMode("create");
  };

  const openView = (empleado) => {
    setSelectedEmployee(empleado);
    setErrores({});
    setModalMode("view");
  };

  const openEdit = (empleado) => {
    setSelectedEmployee(empleado);
    setFormData({
      nombre: empleado.usuario?.nombre ?? "",
      documento: empleado.documento,
      cargoId: empleado.cargoId,
      rolId: empleado.usuario?.rolId ?? ROLES_USUARIO[0].id,
      telefono: empleado.usuario?.telefono ?? "",
      correo: empleado.usuario?.correo ?? "",
      fechaIngreso: empleado.fechaIngreso,
      estado: empleado.estado,
      observaciones: empleado.observaciones ?? "",
    });
    setErrores({});
    setModalMode("edit");
  };

  const openDelete = (empleado) => {
    setSelectedEmployee(empleado);
    setErrores({});
    setModalMode("delete");
  };

  const setFormField = (campo, valor) => {
    setFormData((prev) => ({ ...prev, [campo]: valor }));
    setErrores((prev) => {
      if (!prev[campo]) return prev;
      const copia = { ...prev };
      delete copia[campo];
      return copia;
    });
  };

  const saveEmployee = (event) => {
    event.preventDefault();

    const normalizedEmployee = {
      nombre: formData.nombre.trim(),
      documento: formData.documento.trim(),
      cargoId: Number(formData.cargoId),
      rolId: Number(formData.rolId),
      telefono: formData.telefono.trim(),
      correo: formData.correo.trim().toLocaleLowerCase("es"),
      fechaIngreso: formData.fechaIngreso,
      estado: formData.estado === true,
      observaciones: formData.observaciones.trim(),
    };

    const erroresEncontrados = validarEmpleado(
      normalizedEmployee,
      empleados,
      selectedEmployee?.id,
    );

    if (Object.keys(erroresEncontrados).length > 0) {
      setErrores(erroresEncontrados);
      notify("Revisa los campos marcados.", "error");
      return;
    }

    setErrores({});

    const now = new Date().toISOString();

    if (modalMode === "create") {
      const nextId =
        empleados.reduce((maxId, empleado) => Math.max(maxId, empleado.id), 0) + 1;
      const usuario = {
        id: getNextUserId(empleados),
        identificador: getNextUserIdentifier(normalizedEmployee.rolId, empleados),
        nombre: normalizedEmployee.nombre,
        correo: normalizedEmployee.correo,
        passwordHash: "mock",
        telefono: normalizedEmployee.telefono,
        rolId: normalizedEmployee.rolId,
        estado: normalizedEmployee.estado,
        createdAt: now,
        updatedAt: now,
      };

      const newEmployee = {
        id: nextId,
        usuarioId: usuario.id,
        codigo: getNextEmployeeCode(empleados),
        documento: normalizedEmployee.documento,
        cargoId: normalizedEmployee.cargoId,
        fechaIngreso: normalizedEmployee.fechaIngreso,
        observaciones: normalizedEmployee.observaciones,
        estado: normalizedEmployee.estado,
        usuario,
        cargo: getCargoById(normalizedEmployee.cargoId),
      };

      setEmpleados((current) => [newEmployee, ...current]);
      setRequestedPage(1);
      notify(`Empleado ${normalizedEmployee.nombre} registrado correctamente.`);
    } else if (modalMode === "edit" && selectedEmployee) {
      setEmpleados((current) =>
        current.map((empleado) =>
          empleado.id === selectedEmployee.id
            ? {
                ...empleado,
                documento: normalizedEmployee.documento,
                cargoId: normalizedEmployee.cargoId,
                fechaIngreso: normalizedEmployee.fechaIngreso,
                observaciones: normalizedEmployee.observaciones,
                estado: normalizedEmployee.estado,
                cargo: getCargoById(normalizedEmployee.cargoId),
                usuario: {
                  ...empleado.usuario,
                  nombre: normalizedEmployee.nombre,
                  correo: normalizedEmployee.correo,
                  telefono: normalizedEmployee.telefono,
                  rolId: normalizedEmployee.rolId,
                  estado: normalizedEmployee.estado,
                  updatedAt: now,
                },
              }
            : empleado,
        ),
      );
      notify(`Cambios guardados para ${normalizedEmployee.nombre}.`);
    }

    closeModal();
  };

  const updateEmployeeStatus = (empleado, estado) => {
    if (!empleado) return;

    const nextStatus = estado === "Activo";
    if (empleado.estado === nextStatus) return;

    const now = new Date().toISOString();

    setEmpleados((current) =>
      current.map((item) =>
        item.id === empleado.id
          ? {
              ...item,
              estado: nextStatus,
              usuario: {
                ...item.usuario,
                estado: nextStatus,
                updatedAt: now,
              },
            }
          : item,
      ),
    );

    notify(
      `Estado de ${empleado.usuario?.nombre ?? empleado.codigo} actualizado a ${
        nextStatus ? "Activo" : "Inactivo"
      }.`,
    );
  };

  const deleteEmployee = () => {
    if (!selectedEmployee) return;

    const nombre = selectedEmployee.usuario?.nombre ?? selectedEmployee.codigo;

    setEmpleados((current) =>
      current.filter((empleado) => empleado.id !== selectedEmployee.id),
    );
    setRequestedPage(1);
    notify(`Empleado ${nombre} eliminado correctamente.`);
    closeModal();
  };

  return {
    empleados,
    filteredEmployees,
    paginatedEmployees,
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
    filterCargo,
    setFilterCargo,
    filterStatus,
    setFilterStatus,
    modalMode,
    selectedEmployee,
    formData,
    errores,
    setFormData,
    setFormField,
    notification,
    clearNotification,
    openCreate,
    openView,
    openEdit,
    openDelete,
    closeModal,
    saveEmployee,
    updateEmployeeStatus,
    deleteEmployee,
  };

}
