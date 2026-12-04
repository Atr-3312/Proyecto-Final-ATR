import { useEffect, useMemo, useState } from "react";
import {
  ESTADOS_USUARIO,
  getInitialUsers,
  getNextUserId,
  ROLES_USUARIO,
} from "../services/usuariosService";

const PAGE_SIZES = [7, 10, 25];

const createEmptyForm = () => ({
  name: "",
  email: "",
  role: "Técnico",
  temporaryPassword: "",
});

export default function useUsuarios() {
  const [users, setUsers] = useState(getInitialUsers);
  const [searchTerm, setSearchTermState] = useState("");
  const [filterStatus, setFilterStatusState] = useState("Todos");
  const [filterRole, setFilterRoleState] = useState("Todos");
  const [requestedPage, setRequestedPage] = useState(1);
  const [usersPerPage, setUsersPerPageState] = useState(PAGE_SIZES[0]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalMode, setModalMode] = useState(null);
  const [formData, setFormData] = useState(createEmptyForm);
  const [notification, setNotification] = useState("");

  const filteredUsers = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase();

    return users.filter((user) => {
      const matchesSearch = [user.name, user.email].some((value) =>
        value.toLocaleLowerCase().includes(normalizedSearch),
      );
      const matchesStatus =
        filterStatus === "Todos" || user.status === filterStatus;
      const matchesRole = filterRole === "Todos" || user.role === filterRole;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [users, searchTerm, filterStatus, filterRole]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredUsers.length / usersPerPage),
  );
  const currentPage = Math.min(requestedPage, pageCount);
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * usersPerPage;
    return filteredUsers.slice(startIndex, startIndex + usersPerPage);
  }, [filteredUsers, currentPage, usersPerPage]);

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

  const setFilterRole = (value) => {
    setFilterRoleState(value);
    setRequestedPage(1);
  };

  const setUsersPerPage = (value) => {
    setUsersPerPageState(Number(value));
    setRequestedPage(1);
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedUser(null);
  };

  const openCreate = () => {
    setFormData(createEmptyForm());
    setSelectedUser(null);
    setModalMode("create");
  };

  const openView = (user) => {
    setSelectedUser(user);
    setModalMode("view");
  };

  const openEdit = (user) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      temporaryPassword: "",
    });
    setModalMode("edit");
  };

  const openDelete = (user) => {
    setSelectedUser(user);
    setModalMode("delete");
  };

  const updateFormRole = (role) => {
    setFormData((currentForm) => ({ ...currentForm, role }));
  };

  const saveUser = (event) => {
    event.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const temporaryPassword = (formData.temporaryPassword ?? "").trim();
    const isCreate = modalMode === "create";
    const currentUser = selectedUser
      ? users.find((user) => user.id === selectedUser.id)
      : null;
    // El estado se administra desde la tabla; al editar se conserva el actual.
    const status = isCreate ? "Activo" : currentUser?.status;

    if (
      !name ||
      !email ||
      !ROLES_USUARIO.includes(formData.role) ||
      !ESTADOS_USUARIO.includes(status) ||
      (isCreate && temporaryPassword.length < 8)
    ) {
      return;
    }

    const normalizedUser = {
      name,
      email,
      role: formData.role,
      status,
    };

    if (isCreate) {
      const newUser = {
        id: getNextUserId(users),
        ...normalizedUser,
        temporaryPassword,
      };
      setUsers((currentUsers) => [newUser, ...currentUsers]);
      setRequestedPage(1);
      setNotification(`Usuario ${newUser.name} registrado.`);
    } else if (modalMode === "edit" && selectedUser) {
      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === selectedUser.id ? { ...user, ...normalizedUser } : user,
        ),
      );
      setNotification(`Cambios guardados para ${normalizedUser.name}.`);
    }

    closeModal();
  };

  const changeUserStatus = (userId, status) => {
    if (!ESTADOS_USUARIO.includes(status)) return;

    const targetUser = users.find((user) => user.id === userId);
    if (!targetUser || targetUser.status === status) return;

    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === userId ? { ...user, status } : user,
      ),
    );
    setNotification(
      `Estado de ${targetUser.name} actualizado a ${status.toLowerCase()}.`,
    );
  };

  const deleteUser = () => {
    if (!selectedUser) return;

    setUsers((currentUsers) =>
      currentUsers.filter((user) => user.id !== selectedUser.id),
    );
    setNotification(`Usuario ${selectedUser.name} eliminado.`);
    closeModal();
  };

  return {
    users,
    filteredUsers,
    paginatedUsers,
    currentPage,
    pageCount,
    usersPerPage,
    pageSizes: PAGE_SIZES,
    setUsersPerPage,
    setCurrentPage: setRequestedPage,
    searchTerm,
    setSearchTerm,
    filterStatus,
    setFilterStatus,
    filterRole,
    setFilterRole,
    selectedUser,
    modalMode,
    formData,
    setFormData,
    updateFormRole,
    notification,
    setNotification,
    openCreate,
    openView,
    openEdit,
    openDelete,
    closeModal,
    saveUser,
    deleteUser,
    changeUserStatus,
  };
}
