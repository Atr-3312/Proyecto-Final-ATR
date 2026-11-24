import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import {
  ModalEliminar,
  ModalFormulario,
  ModalVer,
} from "../../../shared/components";
import { ESTADOS_USUARIO, ROLES_USUARIO } from "../services/usuariosService";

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

function DetailCard({ label, className = "", valueClassName = "", children }) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 shadow-sm ${className}`}
    >
      <dt className="text-sm font-semibold text-slate-700">{label}</dt>
      <dd className={`mt-1 text-sm text-slate-800 ${valueClassName}`}>
        {children}
      </dd>
    </div>
  );
}

function UserViewDetails({ user }) {
  const [showTemporaryPassword, setShowTemporaryPassword] = useState(false);
  const hasTemporaryPassword = Boolean(user.temporaryPassword);
  const isActive = user.status === "Activo";

  return (
    <div className="space-y-3 text-sm text-slate-700">
      <dl className="grid gap-2 sm:grid-cols-2">
        <DetailCard label="Nombre" valueClassName="font-semibold">
          {user.name}
        </DetailCard>
        <DetailCard label="Correo" className="sm:col-span-2">
          <span className="break-all">{user.email}</span>
        </DetailCard>
        <DetailCard label="Rol">{user.role}</DetailCard>
        <DetailCard label="Estado">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-semibold ${
              isActive
                ? "bg-green-100 text-green-800"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isActive ? "bg-green-700" : "bg-slate-400"
              }`}
            />
            {user.status}
          </span>
        </DetailCard>
        <DetailCard label="Contraseña" className="sm:col-span-2">
          {hasTemporaryPassword ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono tracking-wider">
                {showTemporaryPassword
                  ? user.temporaryPassword
                  : "••••••••"}
              </span>
              <button
                type="button"
                onClick={() =>
                  setShowTemporaryPassword((currentValue) => !currentValue)
                }
                className="cursor-pointer rounded text-xs font-semibold text-verde-oscuro underline-offset-2 hover:underline focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              >
                {showTemporaryPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>
          ) : (
            "No aplica"
          )}
        </DetailCard>
      </dl>

      {hasTemporaryPassword && (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-800">
          Comparte esta contraseña con el usuario.
        </p>
      )}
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
        {modalMode === "edit" && (
          <FormField id="usuario-estado" label="Estado" required>
            <select
              id="usuario-estado"
              value={formData.status}
              required
              aria-required="true"
              onChange={(event) =>
                setFormData({ ...formData, status: event.target.value })
              }
              className={`${inputClassName} cursor-pointer`}
            >
              {ESTADOS_USUARIO.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </FormField>
        )}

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
        title="Detalles del usuario"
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
