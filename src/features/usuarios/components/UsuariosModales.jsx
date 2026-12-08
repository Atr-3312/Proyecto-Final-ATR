import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import {
  CampoDato,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
  StatusBadge,
} from "../../../shared/components";
import { getUserInitials, ROLES_USUARIO } from "../services/usuariosService";

function FormField({ id, label, required = false, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-semibold text-slate-700"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-rose-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

const inputClassName =
  "w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-verde-oscuro";

function PasswordInput({ id, value, onChange }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        type={isVisible ? "text" : "password"}
        required
        aria-required="true"
        minLength={8}
        autoComplete="new-password"
        value={value}
        onChange={onChange}
        placeholder="Mínimo 8 caracteres"
        className={`${inputClassName} pr-12`}
      />
      <button
        type="button"
        onClick={() => setIsVisible((currentValue) => !currentValue)}
        aria-label={isVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
        aria-pressed={isVisible}
        title={isVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
        className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-verde-oscuro transition-colors hover:bg-verde-claro focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
      >
        {isVisible ? (
          <FiEyeOff aria-hidden="true" className="h-4 w-4" />
        ) : (
          <FiEye aria-hidden="true" className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}

function UserViewDetails({ user }) {
  const [showTemporaryPassword, setShowTemporaryPassword] = useState(false);
  const hasTemporaryPassword = Boolean(user.temporaryPassword);
  const userCode = `USR-${String(user.id).padStart(4, "0")}`;

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-4 rounded-2xl bg-verde-claro/60 p-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-verde-oscuro text-lg font-bold text-white">
          {getUserInitials(user.name)}
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-base font-bold text-slate-900">{user.name}</p>
            <StatusBadge status={user.status} dot />
          </div>
          <p className="font-mono text-xs text-slate-500">{userCode}</p>
          <p className="mt-1 text-xs font-semibold text-slate-600">{user.role}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <CampoDato label="Correo electrónico" className="sm:col-span-2">
          <span className="break-all">{user.email}</span>
        </CampoDato>
        <CampoDato label="Rol de acceso">{user.role}</CampoDato>
        <CampoDato label="Identificador de usuario">{userCode}</CampoDato>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <p className="text-[10px] font-bold tracking-wider text-slate-400">
          Contraseña temporal
        </p>
        <div className="mt-2 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
          {hasTemporaryPassword ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono tracking-wider">
                {showTemporaryPassword ? user.temporaryPassword : "••••••••"}
              </span>
              <button
                type="button"
                onClick={() =>
                  setShowTemporaryPassword((currentValue) => !currentValue)
                }
                aria-label={
                  showTemporaryPassword
                    ? "Ocultar contraseña temporal"
                    : "Mostrar contraseña temporal"
                }
                className="rounded-lg px-2 py-1 text-xs font-semibold text-verde-oscuro underline-offset-2 transition-colors hover:bg-verde-claro hover:underline focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20"
              >
                {showTemporaryPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>
          ) : (
            "No aplica"
          )}
        </div>
        {hasTemporaryPassword && (
          <p className="mt-2 text-xs leading-5 text-amber-700">
            Comparte esta contraseña con el usuario.
          </p>
        )}
      </div>
    </div>
  );
}

export default function UsuariosModales({
  modalMode,
  selectedUser,
  formData,
  setFormData,
  onRoleChange,
  onClose,
  onSave,
  onDelete,
}) {
  const isFormOpen = modalMode === "create" || modalMode === "edit";

  return (
    <>
      <ModalFormulario
        isOpen={isFormOpen}
        onClose={onClose}
        onSubmit={onSave}
        title={modalMode === "create" ? "Crear usuario" : "Editar usuario"}
      >
        <p className="text-xs text-slate-500">
          Los campos marcados con{" "}
          <span className="font-semibold text-rose-600">*</span> son
          obligatorios.
        </p>
        <FormField id="usuario-nombre" label="Nombre completo" required>
          <input
            id="usuario-nombre"
            type="text"
            required
            aria-required="true"
            autoComplete="name"
            value={formData.name}
            onChange={(event) =>
              setFormData({ ...formData, name: event.target.value })
            }
            placeholder="Ej. Ana Pérez"
            className={inputClassName}
          />
        </FormField>
        <FormField id="usuario-correo" label="Correo empresarial" required>
          <input
            id="usuario-correo"
            type="email"
            required
            aria-required="true"
            autoComplete="email"
            value={formData.email}
            onChange={(event) =>
              setFormData({ ...formData, email: event.target.value })
            }
            placeholder="ana.p@artefrio.com"
            className={inputClassName}
          />
        </FormField>
        <FormField id="usuario-rol" label="Rol asignado" required>
          <select
            id="usuario-rol"
            value={formData.role}
            required
            aria-required="true"
            onChange={(event) => onRoleChange(event.target.value)}
            className={`${inputClassName} cursor-pointer`}
          >
            {ROLES_USUARIO.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </FormField>
        {modalMode === "create" && (
          <FormField id="usuario-password" label="Contraseña" required>
            <PasswordInput
              id="usuario-password"
              value={formData.temporaryPassword}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  temporaryPassword: event.target.value,
                })
              }
            />
          </FormField>
        )}
      </ModalFormulario>

      <ModalVer
        isOpen={modalMode === "view" && Boolean(selectedUser)}
        onClose={onClose}
        title="Ficha del usuario"
      >
        {selectedUser && <UserViewDetails user={selectedUser} />}
      </ModalVer>

      <ModalEliminar
        isOpen={modalMode === "delete" && Boolean(selectedUser)}
        onClose={onClose}
        onConfirm={onDelete}
        title="¿Eliminar usuario?"
      >
        {selectedUser && (
          <p className="text-sm leading-6 text-slate-600">
            Estás a punto de eliminar a{" "}
            <strong className="text-slate-800">{selectedUser.name}</strong> del
            sistema. Esta acción no se puede deshacer.
          </p>
        )}
      </ModalEliminar>
    </>
  );
}
