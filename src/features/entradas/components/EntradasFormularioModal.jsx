import { useEffect, useId, useState } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiLink,
  FiPackage,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import { Boton, Modal } from "../../../shared/components";
import PasosFormularioEntrada from "./PasosFormularioEntrada";
import {
  CLIENTES_ENTRADA,
  EQUIPOS_ENTRADA,
  ESTADOS_ENTRADA,
  ESTADOS_FISICOS,
  REPUESTOS_ENTRADA,
  TIPOS_ENTRADA,
  USUARIOS_ENTRADA,
  getServiceOptions,
  requiereCliente,
  requiereEquipo,
  requiereObservaciones,
} from "../services/entradasService";

const PASOS = [
  { key: "origen", label: "Origen", icon: FiCalendar },
  { key: "servicio", label: "Servicio y equipo", icon: FiLink },
  { key: "repuesto", label: "Repuestos", icon: FiPackage },
  { key: "recepcion", label: "Recepción", icon: FiCheckCircle },
];

function FormField({ id, label, required = false, className = "", hint, error, children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-slate-700">
        {label}
        {required && (
          <span className="ml-1 text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && <p className="mt-1 text-[11px] text-slate-500">{hint}</p>}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 text-[11px] font-semibold text-rose-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2";

function inputClass(error) {
  return `${inputBase} ${
    error
      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
      : "border-slate-200 focus:border-verde-oscuro focus:ring-verde-oscuro/20"
  }`;
}

function validarPaso(clave, form) {
  const errores = {};

  if (clave === "origen") {
    if (!form.fechaEntrada) errores.fechaEntrada = "Selecciona la fecha de entrada.";
    if (!form.tipoEntrada) errores.tipoEntrada = "Selecciona el tipo de entrada.";
    if (
      requiereCliente(form.tipoEntrada) &&
      !form.clienteOrigenId
    ) {
      errores.clienteOrigenId = "Selecciona el cliente que entrega el repuesto.";
    }
  }

  if (clave === "servicio") {
    if (requiereEquipo(form.tipoEntrada) && !form.equipoId) {
      errores.equipoId = "Selecciona el equipo recibido.";
    }
  }

  if (clave === "repuesto" && form.tipoEntrada !== "equipo_recibido") {
    const detalles = form.detalles ?? [];

    if (detalles.length === 0) {
      errores.detalles = "Agrega al menos un repuesto.";
    }

    detalles.forEach((detalle, indice) => {
      if (!String(detalle.repuestoNombre ?? "").trim()) {
        errores[`detalle-${indice}-repuesto`] = "Indica el repuesto.";
      }

      const cantidad = Number(detalle.cantidadRequerida);
      if (!Number.isInteger(cantidad) || cantidad <= 0) {
        errores[`detalle-${indice}-cantidad`] = "Cantidad mayor que cero.";
      }

      if (!ESTADOS_FISICOS.some((estado) => estado.value === detalle.estadoFisico)) {
        errores[`detalle-${indice}-estadoFisico`] = "Selecciona el estado físico.";
      }
    });
  }

  if (clave === "recepcion") {
    if (!form.usuarioId) errores.usuarioId = "Selecciona quién recibe.";
    if (!form.estado) errores.estado = "Selecciona el estado de la entrada.";
    if (
      requiereObservaciones(form.tipoEntrada) &&
      !String(form.observaciones ?? "").trim()
    ) {
      errores.observaciones =
        "Para el tipo Otro debes indicar el origen o detalle en observaciones.";
    }
  }

  return errores;
}

export default function EntradasFormularioModal({
  modalMode,
  formData,
  setFormField,
  setDetalle,
  agregarDetalle,
  quitarDetalle,
  onClose,
  onSave,
}) {
  const formId = useId();
  const [indice, setIndice] = useState(0);
  const [errores, setErrores] = useState({});
  const isOpen = modalMode === "create" || modalMode === "edit";

  useEffect(() => {
    if (isOpen) {
      setIndice(0);
      setErrores({});
    }
  }, [isOpen, modalMode]);

  const parte = PASOS[indice];
  const total = PASOS.length;
  const esUltimo = indice === total - 1;
  const mostrarCliente = formData.tipoEntrada !== "compra_proveedor";
  const mostrarServicio = formData.tipoEntrada !== "compra_proveedor";
  const opcionesServicio = mostrarServicio
    ? getServiceOptions(formData.clienteOrigenId)
    : [];
  const detalles = formData.detalles ?? [];
  const fieldClass = (campo) => inputClass(errores[campo]);

  const actualizarCampo = (campo, valor) => {
    setFormField(campo, valor);
    setErrores({});
  };

  const actualizarDetalle = (posicion, campo, valor) => {
    setDetalle(posicion, campo, valor);
    setErrores({});
  };

  const agregar = () => {
    agregarDetalle();
    setErrores({});
  };

  const quitar = (posicion) => {
    quitarDetalle(posicion);
    setErrores({});
  };

  const irA = (posicion) => {
    setIndice(Math.min(Math.max(posicion, 0), total - 1));
    setErrores({});
  };

  const siguiente = () => {
    const encontrados = validarPaso(parte.key, formData);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    setIndice((prev) => Math.min(prev + 1, total - 1));
  };

  const anterior = () => {
    setErrores({});
    setIndice((prev) => Math.max(prev - 1, 0));
  };

  const enviar = (event) => {
    event.preventDefault();

    const invalido = PASOS.findIndex(
      (paso) => Object.keys(validarPaso(paso.key, formData)).length > 0,
    );

    if (invalido >= 0) {
      setIndice(invalido);
      setErrores(validarPaso(PASOS[invalido].key, formData));
      return;
    }

    onSave(event);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      title={modalMode === "create" ? "Registrar entrada" : "Editar entrada"}
      description="Cabecera de la entrada y detalle de repuestos · ATR"
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={anterior}
            disabled={indice === 0}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition-colors hover:text-verde-oscuro disabled:cursor-not-allowed disabled:text-slate-300"
          >
            <FiArrowLeft size={14} aria-hidden="true" />
            Anterior
          </button>

          <div className="flex items-center gap-2">
            <Boton variant="secundario" onClick={onClose}>
              Cancelar
            </Boton>

            {esUltimo ? (
              <Boton type="submit" form={formId}>
                {modalMode === "create" ? "Registrar entrada" : "Guardar cambios"}
              </Boton>
            ) : (
              <Boton type="button" onClick={siguiente}>
                Siguiente
                <FiArrowRight className="ml-1" aria-hidden="true" />
              </Boton>
            )}
          </div>
        </div>
      }
    >
      <PasosFormularioEntrada pasos={PASOS} indice={indice} onIr={irA} />

      <form id={formId} onSubmit={enviar} noValidate className="mt-5 space-y-5">
        <datalist id="repuestos-maestro">
          {REPUESTOS_ENTRADA.map((repuesto) => (
            <option key={repuesto.id} value={repuesto.nombre}>
              {repuesto.referencia} · {repuesto.categoria}
            </option>
          ))}
        </datalist>

        {parte.key === "origen" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Identifica la procedencia de la entrada. El proveedor no se detalla:
              el tipo Compra a proveedor funciona como origen genérico.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="entrada-codigo" label="Código">
                <input
                  id="entrada-codigo"
                  type="text"
                  disabled
                  value={formData.codigo}
                  className={`${inputClass()} cursor-not-allowed bg-slate-100 font-mono text-slate-500 disabled:opacity-100`}
                />
              </FormField>

              <FormField
                id="entrada-fecha"
                label="Fecha de entrada"
                required
                error={errores.fechaEntrada}
              >
                <input
                  id="entrada-fecha"
                  type="date"
                  value={formData.fechaEntrada}
                  onChange={(event) => actualizarCampo("fechaEntrada", event.target.value)}
                  aria-invalid={Boolean(errores.fechaEntrada)}
                  className={fieldClass("fechaEntrada")}
                />
              </FormField>

              <FormField
                id="entrada-tipo"
                label="Tipo de entrada"
                required
                className="sm:col-span-2"
                error={errores.tipoEntrada}
                hint={
                  formData.tipoEntrada === "compra_proveedor"
                    ? "Compra genérica a proveedor; no se solicita un proveedor específico."
                    : formData.tipoEntrada === "otro"
                      ? "Para Otro debes explicar el origen en las observaciones."
                      : undefined
                }
              >
                <select
                  id="entrada-tipo"
                  value={formData.tipoEntrada}
                  onChange={(event) => actualizarCampo("tipoEntrada", event.target.value)}
                  className={fieldClass("tipoEntrada")}
                >
                  {TIPOS_ENTRADA.map((tipo) => (
                    <option key={tipo.value} value={tipo.value}>
                      {tipo.label}
                    </option>
                  ))}
                </select>
              </FormField>

              {mostrarCliente && (
                <FormField
                  id="entrada-cliente"
                  label="Cliente de origen"
                  required={requiereCliente(formData.tipoEntrada)}
                  className="sm:col-span-2"
                  error={errores.clienteOrigenId}
                  hint="Opcional salvo para repuestos suministrados por el cliente."
                >
                  <select
                    id="entrada-cliente"
                    value={formData.clienteOrigenId}
                    onChange={(event) =>
                      actualizarCampo("clienteOrigenId", event.target.value)
                    }
                    className={fieldClass("clienteOrigenId")}
                  >
                    <option value="">Sin cliente</option>
                    {CLIENTES_ENTRADA.map((cliente) => (
                      <option key={cliente.id} value={cliente.id}>
                        {cliente.nombre}
                      </option>
                    ))}
                  </select>
                </FormField>
              )}
            </div>
          </>
        )}

        {parte.key === "servicio" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Asocia la entrada con el servicio y el equipo cuando aplique.
            </p>

            {mostrarServicio ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  id="entrada-servicio"
                  label="Servicio asociado (opcional)"
                  className="sm:col-span-2"
                  hint={
                    formData.clienteOrigenId
                      ? "Se muestran los servicios del cliente seleccionado."
                      : "Puedes seleccionar cualquier servicio del catálogo."
                  }
                >
                  <select
                    id="entrada-servicio"
                    value={formData.servicioId}
                    onChange={(event) => actualizarCampo("servicioId", event.target.value)}
                    className={inputClass()}
                  >
                    <option value="">Sin servicio asociado</option>
                    {opcionesServicio.map((servicio) => (
                      <option key={servicio.value} value={servicio.value}>
                        {servicio.label}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  id="entrada-equipo"
                  label="Equipo asociado"
                  required={requiereEquipo(formData.tipoEntrada)}
                  className="sm:col-span-2"
                  error={errores.equipoId}
                  hint={
                    requiereEquipo(formData.tipoEntrada)
                      ? "Para Equipo recibido debes seleccionar el equipo."
                      : "Opcional. Puedes dejarlo sin equipo si la entrada es para almacén."
                  }
                >
                  <select
                    id="entrada-equipo"
                    value={formData.equipoId}
                    onChange={(event) => actualizarCampo("equipoId", event.target.value)}
                    className={fieldClass("equipoId")}
                  >
                    <option value="">Sin equipo asociado</option>
                    {EQUIPOS_ENTRADA.map((equipo) => (
                      <option key={equipo.id} value={equipo.id}>
                        {equipo.nombre} · {equipo.empresa}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>
            ) : (
              <p className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                Compra genérica a proveedor: no requiere cliente, servicio ni equipo.
              </p>
            )}
          </>
        )}

        {parte.key === "repuesto" && (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-slate-800">
                  {formData.tipoEntrada === "equipo_recibido"
                    ? "Equipo recibido"
                    : "Repuestos de la entrada"}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {formData.tipoEntrada === "equipo_recibido"
                    ? "Este tipo de entrada se registra con el equipo asociado y no requiere detalle de repuestos."
                    : "Puedes elegir un repuesto del maestro o escribir uno no registrado, por ejemplo uno suministrado por el cliente."}
                </p>
              </div>

              {formData.tipoEntrada !== "equipo_recibido" && (
                <Boton variant="secundario" type="button" onClick={agregar}>
                  <FiPlus className="mr-2" aria-hidden="true" />
                  Agregar repuesto
                </Boton>
              )}
            </div>

            {errores.detalles && (
              <p role="alert" className="text-[11px] font-semibold text-rose-600">
                {errores.detalles}
              </p>
            )}

            {formData.tipoEntrada !== "equipo_recibido" && (
              <div className="space-y-3">
                {detalles.map((detalle, posicion) => (
                  <div
                    key={detalle.id}
                    className="rounded-xl border border-slate-200 bg-white p-3"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <p className="text-[11px] font-bold text-slate-700">
                        Repuesto {posicion + 1}
                      </p>
                      <button
                        type="button"
                        onClick={() => quitar(posicion)}
                        aria-label={`Quitar repuesto ${posicion + 1}`}
                        className="rounded-lg p-1.5 text-rose-600 transition-colors hover:bg-rose-50"
                      >
                        <FiTrash2 size={15} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <FormField
                        id={`entrada-detalle-${posicion}-repuesto`}
                        label="Repuesto"
                        required
                        className="sm:col-span-2"
                        error={errores[`detalle-${posicion}-repuesto`]}
                        hint="Sugerencias del maestro. También puedes escribir un repuesto no registrado."
                      >
                        <input
                          id={`entrada-detalle-${posicion}-repuesto`}
                          type="text"
                          list="repuestos-maestro"
                          value={detalle.repuestoNombre}
                          onChange={(event) =>
                            actualizarDetalle(posicion, "repuestoNombre", event.target.value)
                          }
                          placeholder="Ej. Compresor Scroll 5HP"
                          aria-invalid={Boolean(errores[`detalle-${posicion}-repuesto`])}
                          className={inputClass(errores[`detalle-${posicion}-repuesto`])}
                        />
                      </FormField>

                      <FormField
                        id={`entrada-detalle-${posicion}-cantidad`}
                        label="Cantidad requerida"
                        required
                        error={errores[`detalle-${posicion}-cantidad`]}
                      >
                        <input
                          id={`entrada-detalle-${posicion}-cantidad`}
                          type="number"
                          min="1"
                          step="1"
                          value={detalle.cantidadRequerida}
                          onChange={(event) =>
                            actualizarDetalle(posicion, "cantidadRequerida", event.target.value)
                          }
                          aria-invalid={Boolean(errores[`detalle-${posicion}-cantidad`])}
                          className={inputClass(errores[`detalle-${posicion}-cantidad`])}
                        />
                      </FormField>

                      <FormField
                        id={`entrada-detalle-${posicion}-estado`}
                        label="Estado físico"
                        required
                        error={errores[`detalle-${posicion}-estadoFisico`]}
                      >
                        <select
                          id={`entrada-detalle-${posicion}-estado`}
                          value={detalle.estadoFisico}
                          onChange={(event) =>
                            actualizarDetalle(posicion, "estadoFisico", event.target.value)
                          }
                          aria-invalid={Boolean(errores[`detalle-${posicion}-estadoFisico`])}
                          className={inputClass(errores[`detalle-${posicion}-estadoFisico`])}
                        >
                          {ESTADOS_FISICOS.map((estado) => (
                            <option key={estado.value} value={estado.value}>
                              {estado.label}
                            </option>
                          ))}
                        </select>
                      </FormField>

                      <FormField
                        id={`entrada-detalle-${posicion}-serie`}
                        label="N.º de serie (opcional)"
                      >
                        <input
                          id={`entrada-detalle-${posicion}-serie`}
                          type="text"
                          value={detalle.numeroSerie}
                          onChange={(event) =>
                            actualizarDetalle(posicion, "numeroSerie", event.target.value)
                          }
                          placeholder="Serie o identificación"
                          className={inputClass()}
                        />
                      </FormField>

                      <FormField
                        id={`entrada-detalle-${posicion}-observaciones`}
                        label="Observaciones del repuesto (opcional)"
                      >
                        <input
                          id={`entrada-detalle-${posicion}-observaciones`}
                          type="text"
                          value={detalle.observaciones}
                          onChange={(event) =>
                            actualizarDetalle(posicion, "observaciones", event.target.value)
                          }
                          placeholder="Condición, procedencia o pendientes"
                          className={inputClass()}
                        />
                      </FormField>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {parte.key === "recepcion" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Registra quién recibe, el estado de la entrada y la evidencia.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                id="entrada-usuario"
                label="Recibido por"
                required
                error={errores.usuarioId}
              >
                <select
                  id="entrada-usuario"
                  value={String(formData.usuarioId)}
                  onChange={(event) =>
                    actualizarCampo("usuarioId", Number(event.target.value))
                  }
                  aria-invalid={Boolean(errores.usuarioId)}
                  className={fieldClass("usuarioId")}
                >
                  <option value="">Selecciona un usuario</option>
                  {USUARIOS_ENTRADA.map((usuario) => (
                    <option key={usuario.id} value={usuario.id}>
                      {usuario.nombre} · {usuario.codigo}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                id="entrada-estado"
                label="Estado de la entrada"
                required
                error={errores.estado}
              >
                <select
                  id="entrada-estado"
                  value={formData.estado}
                  onChange={(event) => actualizarCampo("estado", event.target.value)}
                  aria-invalid={Boolean(errores.estado)}
                  className={fieldClass("estado")}
                >
                  {ESTADOS_ENTRADA.map((estado) => (
                    <option key={estado} value={estado}>
                      {estado}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                id="entrada-evidencia"
                label="Evidencia (URL o ruta, opcional)"
                className="sm:col-span-2"
              >
                <input
                  id="entrada-evidencia"
                  type="text"
                  value={formData.evidenciaUrl}
                  onChange={(event) => actualizarCampo("evidenciaUrl", event.target.value)}
                  placeholder="Ej. evidencias/ENT-2026-001.jpg"
                  className={inputClass()}
                />
              </FormField>

              <FormField
                id="entrada-observaciones"
                label={
                  requiereObservaciones(formData.tipoEntrada)
                    ? "Observaciones"
                    : "Observaciones (opcional)"
                }
                required={requiereObservaciones(formData.tipoEntrada)}
                className="sm:col-span-2"
                error={errores.observaciones}
                hint={
                  requiereObservaciones(formData.tipoEntrada)
                    ? "Para el tipo Otro debes explicar el origen de la entrada."
                    : undefined
                }
              >
                <textarea
                  id="entrada-observaciones"
                  rows={3}
                  value={formData.observaciones}
                  onChange={(event) => actualizarCampo("observaciones", event.target.value)}
                  placeholder="Condición, acuerdos, procedencia o pendientes"
                  aria-invalid={Boolean(errores.observaciones)}
                  className={`${inputClass(errores.observaciones)} resize-y`}
                />
              </FormField>
            </div>
          </>
        )}

      </form>
    </Modal>
  );

}
