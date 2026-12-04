import { useEffect, useMemo, useState } from "react";
import {
  ESTADOS_CATEGORIA,
  getInitialCategorias,
} from "../services/categoriaRespuestoService";

const PAGE_SIZES = [7, 10, 25];

const createEmptyForm = () => ({
  name: "",
  description: "",
});

export default function useCategoriaRespuesto() {
  const [categorias, setCategorias] = useState(getInitialCategorias);
  const [searchTerm, setSearchTermState] = useState("");
  const [filterStatus, setFilterStatusState] = useState("Todos");
  const [requestedPage, setRequestedPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(PAGE_SIZES[0]);
  const [modalMode, setModalMode] = useState(null);
  const [selectedCategoria, setSelectedCategoria] = useState(null);
  const [formData, setFormData] = useState(createEmptyForm);
  const [notification, setNotification] = useState(null);

  const filteredCategorias = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase();

    return categorias.filter((categoria) => {
      const matchesSearch = [categoria.name, categoria.description].some(
        (value) =>
          String(value ?? "").toLocaleLowerCase().includes(normalizedSearch),
      );
      const matchesStatus =
        filterStatus === "Todos" || categoria.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [categorias, searchTerm, filterStatus]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredCategorias.length / pageSize),
  );
  const currentPage = Math.min(requestedPage, pageCount);
  const paginatedCategorias = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredCategorias.slice(startIndex, startIndex + pageSize);
  }, [filteredCategorias, currentPage, pageSize]);

  useEffect(() => {
    if (requestedPage !== currentPage) setRequestedPage(currentPage);
  }, [requestedPage, currentPage]);

  const setSearchTerm = (value) => {
    setSearchTermState(value);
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

  const clearFilters = () => {
    setSearchTermState("");
    setFilterStatusState("Todos");
    setRequestedPage(1);
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedCategoria(null);
  };

  const openCreate = () => {
    setFormData(createEmptyForm());
    setSelectedCategoria(null);
    setModalMode("create");
  };

  const openView = (categoria) => {
    setSelectedCategoria(categoria);
    setModalMode("view");
  };

  const openEdit = (categoria) => {
    setSelectedCategoria(categoria);
    setFormData({
      name: categoria.name,
      description: categoria.description,
    });
    setModalMode("edit");
  };

  const openDelete = (categoria) => {
    setSelectedCategoria(categoria);
    setModalMode("delete");
  };

  const saveCategoria = (event) => {
    event.preventDefault();

    const normalizedCategoria = {
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
    };

    if (!normalizedCategoria.name) {
      return;
    }

    const duplicateName = categorias.some(
      (categoria) =>
        categoria.id !== selectedCategoria?.id &&
        categoria.name.toLocaleLowerCase() ===
          normalizedCategoria.name.toLocaleLowerCase(),
    );

    if (duplicateName) {
      setNotification({
        id: Date.now(),
        message: `La categoría "${normalizedCategoria.name}" ya existe.`,
        variant: "error",
      });
      return;
    }

    if (modalMode === "create") {
      const newCategoria = {
        id:
          categorias.reduce(
            (maxId, categoria) => Math.max(maxId, categoria.id),
            0,
          ) + 1,
        ...normalizedCategoria,
        status: "Activo",
      };

      setCategorias((currentCategorias) => [
        newCategoria,
        ...currentCategorias,
      ]);
      setRequestedPage(1);
      setNotification({
        id: Date.now(),
        message: `Categoría "${newCategoria.name}" creada correctamente.`,
        variant: "success",
      });
    } else if (modalMode === "edit" && selectedCategoria) {
      setCategorias((currentCategorias) =>
        currentCategorias.map((categoria) =>
          categoria.id === selectedCategoria.id
            ? { ...categoria, ...normalizedCategoria }
            : categoria,
        ),
      );
      setNotification({
        id: Date.now(),
        message: `Cambios guardados para "${normalizedCategoria.name}".`,
        variant: "success",
      });
    }

    closeModal();
  };

  const changeCategoriaStatus = (categoriaId, status) => {
    if (!ESTADOS_CATEGORIA.includes(status)) return;

    const categoria = categorias.find((item) => item.id === categoriaId);

    if (!categoria || categoria.status === status) return;

    setCategorias((currentCategorias) =>
      currentCategorias.map((item) =>
        item.id === categoriaId ? { ...item, status } : item,
      ),
    );
    setNotification({
      id: Date.now(),
      message: `Estado de "${categoria.name}" actualizado a "${status}".`,
      variant: "success",
    });
  };

  const deleteCategoria = () => {
    if (!selectedCategoria) return;

    setCategorias((currentCategorias) =>
      currentCategorias.filter(
        (categoria) => categoria.id !== selectedCategoria.id,
      ),
    );
    setNotification({
      id: Date.now(),
      message: `Categoría "${selectedCategoria.name}" eliminada.`,
      variant: "success",
    });
    closeModal();
  };

  return {
    categorias,
    filteredCategorias,
    paginatedCategorias,
    currentPage,
    pageCount,
    pageSize,
    pageSizes: PAGE_SIZES,
    setPageSize,
    categoriasPerPage: pageSize,
    setCurrentPage: setRequestedPage,
    searchTerm,
    setSearchTerm,
    filterStatus,
    setFilterStatus,
    clearFilters,
    modalMode,
    selectedCategoria,
    formData,
    setFormData,
    notification,
    clearNotification: () => setNotification(null),
    openCreate,
    openView,
    openEdit,
    openDelete,
    closeModal,
    saveCategoria,
    changeCategoriaStatus,
    deleteCategoria,
  };
}
