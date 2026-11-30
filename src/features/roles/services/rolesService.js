import { createDefaultPermissions } from '../permissions';

export const ROLE_STATUSES = ['ACTIVO', 'INACTIVO'];

export const SYSTEM_ROLE_IDS = ['role-admin', 'role-technician'];

export const ADMIN_PERMISSION_KEYS = [
  'roles.view',
  'roles.create',
  'roles.edit',
  'roles.deactivate',
];

export const initialRoles = [
  {
    id: 'role-admin',
    name: 'Administrador',
    description: 'Control total del sistema y usuarios.',
    status: 'ACTIVO',
    permissions: createDefaultPermissions('Administrador'),
    isSystem: true,
    locked: true,
  },
  {
    id: 'role-technician',
    name: 'Técnico',
    description: 'Acceso a los módulos y tareas operativas.',
    status: 'ACTIVO',
    permissions: createDefaultPermissions('Técnico'),
    isSystem: true,
    locked: true,
  },
];

export function normalizeRoleName(name = '') {
  return name
    .trim()
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function isSystemRole(role) {
  if (!role) return false;

  return Boolean(role.isSystem) || SYSTEM_ROLE_IDS.includes(role.id);
}

export function hasAdministratorPermissions(role) {
  if (!role?.permissions) return false;

  return ADMIN_PERMISSION_KEYS.every((key) => Boolean(role.permissions[key]));
}

export function isActiveAdministratorRole(role) {
  return role?.status === 'ACTIVO' && hasAdministratorPermissions(role);
}

export function hasOtherActiveAdministrator(roles = [], roleId) {
  return roles.some(
    (role) => role.id !== roleId && isActiveAdministratorRole(role),
  );
}

export function isLastActiveAdministrator(roles = [], roleId) {
  const target = roles.find((role) => role.id === roleId);

  return (
    isActiveAdministratorRole(target) &&
    !hasOtherActiveAdministrator(roles, roleId)
  );
}

const LOCKED_ACTION_LABELS = {
  edit: 'editarlo',
  delete: 'eliminarlo',
  status: 'cambiar su estado',
  save: 'guardar cambios',
  permissions: 'guardar cambios',
};

const ADMIN_GUARD_MESSAGES = {
  delete: 'No puedes eliminar el último rol administrador activo.',
  status: 'No puedes desactivar el último rol administrador activo.',
  permissions:
    'No puedes quitar los permisos de administración ni desactivar el último rol administrador activo.',
};

export function getRoleLockReason(role, action = 'edit') {
  const actionLabel = LOCKED_ACTION_LABELS[action];

  if (!role?.locked || !actionLabel) return null;

  return `El rol "${role.name}" está bloqueado. Desbloquéalo para ${actionLabel}.`;
}

export function getRoleAdministratorGuardReason(
  roles = [],
  role,
  action = 'delete',
) {
  const guardMessage = ADMIN_GUARD_MESSAGES[action];

  if (!guardMessage || !isLastActiveAdministrator(roles, role?.id)) {
    return null;
  }

  return guardMessage;
}

export function getRoleActionBlockReason(roles = [], role, action = 'edit') {
  return (
    getRoleLockReason(role, action) ??
    getRoleAdministratorGuardReason(roles, role, action)
  );
}

export function isRoleNameTaken(roles = [], name, excludeRoleId = null) {
  const normalizedName = normalizeRoleName(name);

  return roles.some(
    (role) =>
      role.id !== excludeRoleId &&
      normalizeRoleName(role.name) === normalizedName,
  );
}

export function validateRoleForm({ roles = [], formData = {}, roleId = null }) {
  const errors = {};
  const name = (formData.name ?? '').trim();
  const description = (formData.description ?? '').trim();

  if (!name) {
    errors.name = 'El nombre del rol es obligatorio.';
  } else if (name.length > 60) {
    errors.name = 'El nombre del rol no puede superar los 60 caracteres.';
  } else if (isRoleNameTaken(roles, name, roleId)) {
    errors.name = `Ya existe un rol llamado "${name}".`;
  }

  if (description.length > 200) {
    errors.description = 'La descripción no puede superar los 200 caracteres.';
  }

  if (!ROLE_STATUSES.includes(formData.status)) {
    errors.status = 'Selecciona un estado válido.';
  }

  return errors;
}

export function generateRoleId(roles = []) {
  const usedIds = new Set(roles.map((role) => role.id));
  let counter = roles.length + 1;
  let id = `role-${counter}`;

  while (usedIds.has(id)) {
    counter += 1;
    id = `role-${counter}`;
  }

  return id;
}

export function getInitialRoles() {
  return initialRoles.map((role) => ({
    ...role,
    permissions: { ...role.permissions },
  }));
}
