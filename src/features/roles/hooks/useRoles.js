import { useState } from 'react';
import { createEmptyPermissions } from '../permissions';
import {
  ROLE_STATUSES,
  generateRoleId,
  getInitialRoles,
  getRoleActionBlockReason,
  getRoleLockReason,
  isActiveAdministratorRole,
  isSystemRole,
  validateRoleForm,
} from '../services/rolesService';

const createEmptyForm = () => ({
  name: '',
  description: '',
  status: ROLE_STATUSES[0],
});

function createDraftFromRole(role) {
  return {
    ...role,
    permissions: { ...createEmptyPermissions(), ...role.permissions },
  };
}

function haveSamePermissions(first = {}, second = {}) {
  const keys = new Set([
    ...Object.keys(first ?? {}),
    ...Object.keys(second ?? {}),
  ]);

  return [...keys].every(
    (key) => Boolean(first?.[key]) === Boolean(second?.[key]),
  );
}

export default function useRoles() {
  const [roles, setRoles] = useState(getInitialRoles);
  const [selectedRoleId, setSelectedRoleId] = useState(null);
  const [permissionDraft, setPermissionDraft] = useState(null);
  const [pendingPermissionChange, setPendingPermissionChange] = useState(null);
  const [modal, setModal] = useState(null);
  const [formData, setFormData] = useState(createEmptyForm);
  const [formErrors, setFormErrors] = useState({});
  const [notification, setNotification] = useState(null);

  const modalMode = modal?.mode ?? null;
  const modalRole = modal?.roleId
    ? (roles.find((role) => role.id === modal.roleId) ?? null)
    : null;

  function notify(message, variant = 'success') {
    setNotification({ id: Date.now(), message, variant });
  }

  function findRole(roleId) {
    return roles.find((role) => role.id === roleId);
  }

  function blockRoleAction(role, action, checkAdministrator = true) {
    const reason = checkAdministrator
      ? getRoleActionBlockReason(roles, role, action)
      : getRoleLockReason(role, action);

    if (!reason) return false;

    notify(reason, 'error');
    return true;
  }

  function hasUnsavedPermissionChanges() {
    if (!permissionDraft) return false;

    const savedRole = findRole(permissionDraft.id);
    if (!savedRole) return false;

    return (
      permissionDraft.status !== savedRole.status ||
      !haveSamePermissions(permissionDraft.permissions, savedRole.permissions)
    );
  }

  function applyRoleSelection(roleId) {
    if (selectedRoleId === roleId) {
      setSelectedRoleId(null);
      setPermissionDraft(null);
      return;
    }

    const role = findRole(roleId);
    if (!role) return;

    setSelectedRoleId(role.id);
    setPermissionDraft(createDraftFromRole(role));
  }

  function selectRole(roleId) {
    if (hasUnsavedPermissionChanges()) {
      const targetRole = findRole(roleId);

      setPendingPermissionChange({
        type: selectedRoleId === roleId ? 'collapse' : 'select',
        roleId,
        roleName: permissionDraft.name,
        targetRoleName:
          selectedRoleId === roleId ? null : (targetRole?.name ?? null),
      });
      return;
    }

    applyRoleSelection(roleId);
  }

  function confirmDiscardPermissionChanges() {
    const action = pendingPermissionChange;
    if (!action) return;

    setPendingPermissionChange(null);

    if (action.type === 'lock') {
      const target = findRole(action.roleId);
      if (target) applyRoleLock(target, { discardDraft: true });
      return;
    }

    applyRoleSelection(action.roleId);
  }

  function cancelDiscardPermissionChanges() {
    setPendingPermissionChange(null);
  }

  function togglePermission(permissionKey) {
    setPermissionDraft((draft) => {
      if (!draft || draft.locked) return draft;

      return {
        ...draft,
        permissions: {
          ...draft.permissions,
          [permissionKey]: !draft.permissions[permissionKey],
        },
      };
    });
  }

  function saveRoleChanges(roleId = selectedRoleId) {
    if (!permissionDraft || permissionDraft.id !== roleId) return;

    const target = findRole(roleId);
    if (!target || blockRoleAction(target, 'save', false)) return;

    const updatedRole = {
      ...target,
      status: permissionDraft.status,
      permissions: { ...permissionDraft.permissions },
    };

    if (
      !isActiveAdministratorRole(updatedRole) &&
      blockRoleAction(target, 'permissions')
    ) {
      return;
    }

    setRoles((currentRoles) =>
      currentRoles.map((role) => (role.id === roleId ? updatedRole : role)),
    );
    setPermissionDraft(createDraftFromRole(updatedRole));
    notify(`Cambios guardados para ${updatedRole.name}.`);
  }

  function updateRoleStatus(roleId, nextStatus) {
    const target = findRole(roleId);

    if (!target || target.status === nextStatus) return;
    if (!ROLE_STATUSES.includes(nextStatus)) return;
    if (blockRoleAction(target, 'status')) return;

    setRoles((currentRoles) =>
      currentRoles.map((role) =>
        role.id === roleId ? { ...role, status: nextStatus } : role,
      ),
    );
    setPermissionDraft((draft) =>
      draft?.id === roleId ? { ...draft, status: nextStatus } : draft,
    );
    notify(`${target.name} ahora está ${nextStatus.toLowerCase()}.`);
  }

  function applyRoleLock(target, { discardDraft = false } = {}) {
    const updatedRole = { ...target, locked: !target.locked };

    setRoles((currentRoles) =>
      currentRoles.map((role) =>
        role.id === target.id ? updatedRole : role,
      ),
    );

    if (selectedRoleId === target.id) {
      setPermissionDraft((draft) => {
        if (draft?.id !== target.id) return draft;

        const baseDraft = createDraftFromRole(updatedRole);
        return discardDraft
          ? baseDraft
          : { ...baseDraft, permissions: { ...draft.permissions } };
      });
    }

    notify(
      updatedRole.locked
        ? `Rol "${target.name}" bloqueado. Ya no se puede editar, desactivar ni eliminar.`
        : isSystemRole(target)
          ? `Rol del sistema "${target.name}" desbloqueado. Modifícalo con cuidado.`
          : `Rol "${target.name}" desbloqueado.`,
      'info',
    );
  }

  function toggleRoleLock(roleId) {
    const target = findRole(roleId);
    if (!target) return;

    if (
      !target.locked &&
      selectedRoleId === roleId &&
      hasUnsavedPermissionChanges()
    ) {
      setPendingPermissionChange({
        type: 'lock',
        roleId,
        roleName: target.name,
        targetRoleName: null,
      });
      return;
    }

    applyRoleLock(target);
  }

  function closeModal() {
    setModal(null);
    setFormErrors({});
  }

  function openCreate() {
    setFormData(createEmptyForm());
    setFormErrors({});
    setModal({ mode: 'create' });
  }

  function openView(role) {
    setModal({ mode: 'view', roleId: role.id });
  }

  function openEdit(role) {
    if (blockRoleAction(role, 'edit')) return;

    setFormData({
      name: role.name,
      description: role.description ?? '',
      status: role.status,
    });
    setFormErrors({});
    setModal({ mode: 'edit', roleId: role.id });
  }

  function openDelete(role) {
    if (blockRoleAction(role, 'delete')) return;

    setModal({ mode: 'delete', roleId: role.id });
  }

  function updateFormField(field, value) {
    setFormData((currentForm) => ({ ...currentForm, [field]: value }));
    setFormErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors;

      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
  }

  function saveRole(event) {
    event.preventDefault();

    const errors = validateRoleForm({
      roles,
      formData,
      roleId: modal?.roleId,
    });

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      notify(Object.values(errors)[0], 'error');
      return;
    }

    setFormErrors({});

    const normalizedName = formData.name.trim();
    const normalizedDescription = formData.description.trim();

    if (modalMode === 'create') {
      const newRole = {
        id: generateRoleId(roles),
        name: normalizedName,
        description: normalizedDescription,
        status: formData.status,
        permissions: createEmptyPermissions(),
        isSystem: false,
        locked: false,
      };

      setRoles((currentRoles) => [newRole, ...currentRoles]);
      notify(`Rol "${newRole.name}" creado correctamente.`);
      closeModal();
      return;
    }

    if (modalMode !== 'edit' || !modal?.roleId) {
      closeModal();
      return;
    }

    const target = findRole(modal.roleId);

    if (!target) {
      closeModal();
      return;
    }

    if (blockRoleAction(target, 'edit')) {
      closeModal();
      return;
    }

    if (formData.status === 'INACTIVO' && blockRoleAction(target, 'status')) {
      return;
    }

    const updatedRole = {
      ...target,
      name: normalizedName,
      description: normalizedDescription,
      status: formData.status,
    };
    const hasPendingPermissions =
      permissionDraft?.id === target.id &&
      !haveSamePermissions(permissionDraft.permissions, target.permissions);

    setRoles((currentRoles) =>
      currentRoles.map((role) =>
        role.id === target.id ? updatedRole : role,
      ),
    );
    setPermissionDraft((draft) => {
      if (draft?.id !== target.id) return draft;

      return {
        ...updatedRole,
        permissions: { ...draft.permissions },
      };
    });
    notify(
      hasPendingPermissions
        ? `Datos de "${updatedRole.name}" actualizados. Los cambios de permisos siguen sin guardar.`
        : `Cambios guardados para ${updatedRole.name}.`,
      hasPendingPermissions ? 'info' : 'success',
    );
    closeModal();
  }

  function deleteRole() {
    if (!modal?.roleId) return;

    const target = findRole(modal.roleId);

    if (!target) {
      closeModal();
      return;
    }

    if (blockRoleAction(target, 'delete')) {
      closeModal();
      return;
    }

    setRoles((currentRoles) =>
      currentRoles.filter((role) => role.id !== target.id),
    );

    if (selectedRoleId === target.id) {
      setSelectedRoleId(null);
      setPermissionDraft(null);
    }

    notify(`Rol "${target.name}" eliminado correctamente.`);
    closeModal();
  }

  return {
    roles,
    selectedRoleId,
    selectedRole: permissionDraft,
    hasUnsavedChanges: hasUnsavedPermissionChanges(),
    pendingPermissionChange,
    modalMode,
    selectedRoleModal: modalRole,
    formData,
    formErrors,
    notification,
    clearNotification: () => setNotification(null),
    selectRole,
    togglePermission,
    saveRoleChanges,
    updateRoleStatus,
    toggleRoleLock,
    confirmDiscardPermissionChanges,
    cancelDiscardPermissionChanges,
    openCreate,
    openView,
    openEdit,
    openDelete,
    closeModal,
    updateFormField,
    saveRole,
    deleteRole,
  };
}
