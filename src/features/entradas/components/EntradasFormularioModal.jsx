import { useEffect, useId, useState } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiLink,
  FiPackage,
} from "react-icons/fi";
import { Boton, Modal } from "../../../shared/components";
import PasosFormularioEntrada from "./PasosFormularioEntrada";
import {
  CLIENTES_ENTRADA,
  ESTADOS_ENTRADA,
  ESTADOS_FISICOS,
  TECNICOS_ENTRADA,
  TIPOS_ENTRADA,
  afectaInventario,
  getServiceOptions,
  requiereCliente,
  requiereProveedor,
} from "../services/entradasService";

const PASOS = [
  { key: "origen", label: "Origen", icon: FiCalendar },
  { key: "servicio", label: "Servicio y equipo", icon: FiLink },
  { key: "repuesto", label: "Repuesto", icon: FiPackage },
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
      {error && <p className="mt-1 text-[11px] font-semibold text-rose-600">{error}</p>}
    </div>
  );
}

const inputClassName =
  "w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-verde-oscuro";

function validarPaso(clave, form) {
  const errores = {};

  if (clave === "origen") {
    if (!form.fechaIngreso) errores.fechaIngreso = "Selecciona la fecha de entrada.";
    if (!form.tipo) errores.tipo = "Selecciona el tipo de entrada.";

    if (requiereCliente(form.tipo) && !form.cliente) {
      errores.cliente = "Selecciona el cliente que entrega.";
    }

    if (requiereProveedor(form.tipo) && !form.proveedor.trim()) {
      errores.proveedor = "Indica el proveedor.";
    }
  }

  if (clave === "repuesto") {
    if (!form.repuesto.trim()) {
      errores.repuesto = "Indica el repuesto o equipo recibido.";
    }

    const cantidad = Number(form.cantidad);
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      errores.cantidad = "La cantidad debe ser mayor que cero.";
    }

    if (!form.estadoFisico) {
      errores.estadoFisico = "Selecciona el estado físico.";
    }
  }

  if (clave === "recepcion") {
    if (!form.recibidoPor) errores.recibidoPor = "Selecciona quién recibe.";
    if (!form.estado) errores.estado = "Selecciona el estado.";
  }

  return errores;
}

export default function EntradasFormularioModal({
  modalMode,
  formData,
  setFormField,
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
  const mostrarCliente = formData.tipo !== "Compra a proveedor";
  const mostrarProveedor = requiereProveedor(formData.tipo);
  const opcionesServicio =
    mostrarCliente && formData.cliente ? getServiceOptions(formData.cliente) : [];
  const entradaAfectaInventario = afectaInventario(formData.tipo);

  const actualizarCampo = (campo, valor) => {
    setFormField(campo, valor);
    setErrores((prev) => {
      const copia = { ...prev };
      delete copia[campo];
      if (campo === "tipo") {
        delete copia.cliente;
        delete copia.proveedor;
      }
      return copia;
    });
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
      description="Recepción de repuestos y equipos · ATR"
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

      <form id={formId} onSubmit={enviar} className="mt-5 space-y-5">
        {parte.key === "origen" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Identifica de dónde viene la entrada y a qué cliente o proveedor pertenece.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="entrada-codigo" label="Código">
                <input
                  id="entrada-codigo"
                  type="text"
                  disabled
                  value={formData.codigo}
                  className={`${inputClassName} cursor-not-allowed bg-slate-100 font-mono text-slate-500 disabled:opacity-100`}
                />
              </FormField>

              <FormField
                id="entrada-fecha"
                label="Fecha de entrada"
                required
                error={errores.fechaIngreso}
              >
                <input
                  id="entrada-fecha"
                  type="date"
                  value={formData.fechaIngreso}
                  onChange={(event) => actualizarCampo("fechaIngreso", event.target.value)}
                  className={inputClassName}
                />
              </FormField>

              <FormField
                id="entrada-tipo"
                label="Tipo de entrada"
                required
                className="sm:col-span-2"
                error={errores.tipo}
                hint={
                  entradaAfectaInventario
                    ? "Esta compra puede afectar el inventario de repuestos."
                    : "No aumenta el inventario de ATR; se registra para custodia y trazabilidad."
                }
              >
                <select
                  id="entrada-tipo"
                  value={formData.tipo}
                  onChange={(event) => actualizarCampo("tipo", event.target.value)}
                  className={inputClassName}
                >
                  {TIPOS_ENTRADA.map((tipo) => (
                    <option key={tipo} value={tipo}>
                      {tipo}
                    </option>
                  ))}
                </select>
              </FormField>

              {mostrarCliente && (
                <FormField
                  id="entrada-cliente"
                  label="Cliente"
                  required={requiereCliente(formData.tipo)}
                  error={errores.cliente}
                >
                  <select
                    id="entrada-cliente"
                    value={formData.cliente}
                    onChange={(event) => actualizarCampo("cliente", event.target.value)}
                    className={inputClassName}
                  >
                    <option value="">Selecciona un cliente</option>
                    {CLIENTES_ENTRADA.map((cliente) => (
                      <option key={cliente} value={cliente}>
                        {cliente}
                      </option>
                    ))}
                  </select>
                </FormField>
              )}

              {mostrarProveedor && (
                <FormField
                  id="entrada-proveedor"
                  label="Proveedor"
                  required
                  error={errores.proveedor}
                >
                  <input
                    id="entrada-proveedor"
                    type="text"
                    value={formData.proveedor}
                    onChange={(event) => actualizarCampo("proveedor", event.target.value)}
                    placeholder="Ej. Refrigeración Total S.A.S."
                    className={inputClassName}
                  />
                </FormField>
              )}
            </div>
          </>
        )}

        {parte.key === "servicio" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Asocia la entrada con el servicio o el equipo que se está atendiendo.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {mostrarCliente ? (
                <FormField
                  id="entrada-servicio"
                  label="Servicio asociado (opcional)"
                  className="sm:col-span-2"
                  hint={
                    formData.cliente
                      ? "Solo se muestran los servicios del cliente seleccionado."
                      : "Selecciona un cliente en el paso anterior para filtrar los servicios."
                  }
                >
                  <select
                    id="entrada-servicio"
                    value={formData.servicioId}
                    onChange={(event) => actualizarCampo("servicioId", event.target.value)}
                    disabled={!formData.cliente}
                    className={`${inputClassName} disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500`}
                  >
                    <option value="">Sin servicio asociado</option>
                    {opcionesServicio.map((servicio) => (
                      <option key={servicio.value} value={servicio.value}>
                        {servicio.label}
                      </option>
                    ))}
                  </select>
                </FormField>
              ) : (
                <p className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 sm:col-span-2">
                  Esta es una compra a proveedor, por lo que no se asocia a un cliente ni
                  a un servicio.
                </p>
              )}

              <FormField id="entrada-equipo" label="Equipo o área" className="sm:col-span-2">
                <input
                  id="entrada-equipo"
                  type="text"
                  value={formData.equipo}
                  onChange={(event) => actualizarCampo("equipo", event.target.value)}
                  placeholder="Ej. Cámara de congelación 1"
                  className={inputClassName}
                />
              </FormField>
            </div>
          </>
        )}

        {parte.key === "repuesto" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Registra la placa o identificación del repuesto o equipo recibido.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                id="entrada-repuesto"
                label="Repuesto o equipo recibido"
                required
                className="sm:col-span-2"
                error={errores.repuesto}
              >
                <input
                  id="entrada-repuesto"
                  type="text"
                  value={formData.repuesto}
                  onChange={(event) => actualizarCampo("repuesto", event.target.value)}
                  placeholder="Ej. Compresor scroll Copeland ZB114"
                  className={inputClassName}
                />
              </FormField>

              <FormField id="entrada-marca" label="Marca">
                <input
                  id="entrada-marca"
                  type="text"
                  value={formData.marca}
                  onChange={(event) => actualizarCampo("marca", event.target.value)}
                  placeholder="Ej. Copeland"
                  className={inputClassName}
                />
              </FormField>

              <FormField id="entrada-modelo" label="Modelo">
                <input
                  id="entrada-modelo"
                  type="text"
                  value={formData.modelo}
                  onChange={(event) => actualizarCampo("modelo", event.target.value)}
                  placeholder="Ej. ZB114KCE-TFD"
                  className={inputClassName}
                />
              </FormField>

              <FormField id="entrada-serie" label="N.º de serie">
                <input
                  id="entrada-serie"
                  type="text"
                  value={formData.numeroSerie}
                  onChange={(event) => actualizarCampo("numeroSerie", event.target.value)}
                  placeholder="Serie o identificación"
                  className={inputClassName}
                />
              </FormField>

              <FormField
                id="entrada-cantidad"
                label="Cantidad"
                required
                error={errores.cantidad}
              >
                <input
                  id="entrada-cantidad"
                  type="number"
                  min="1"
                  step="1"
                  value={formData.cantidad}
                  onChange={(event) => actualizarCampo("cantidad", event.target.value)}
                  className={inputClassName}
                />
              </FormField>

              <FormField
                id="entrada-estado-fisico"
                label="Estado físico"
                required
                error={errores.estadoFisico}
              >
                <select
                  id="entrada-estado-fisico"
                  value={formData.estadoFisico}
                  onChange={(event) => actualizarCampo("estadoFisico", event.target.value)}
                  className={inputClassName}
                >
                  {ESTADOS_FISICOS.map((estado) => (
                    <option key={estado} value={estado}>
                      {estado}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>
          </>
        )}

        {parte.key === "recepcion" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Cierra la recepción indicando quién recibe, el estado y las evidencias.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                id="entrada-recibido-por"
                label="Recibido por"
                required
                error={errores.recibidoPor}
              >
                <select
                  id="entrada-recibido-por"
                  value={formData.recibidoPor}
                  onChange={(event) => actualizarCampo("recibidoPor", event.target.value)}
                  className={inputClassName}
                >
                  <option value="">Selecciona un responsable</option>
                  {TECNICOS_ENTRADA.map((tecnico) => (
                    <option key={tecnico} value={tecnico}>
                      {tecnico}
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
                  className={inputClassName}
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
                label="Evidencia (opcional)"
                className="sm:col-span-2"
              >
                <input
                  id="entrada-evidencia"
                  type="text"
                  value={formData.evidencia}
                  onChange={(event) => actualizarCampo("evidencia", event.target.value)}
                  placeholder="Ruta o URL de la foto o documento"
                  className={inputClassName}
                />
              </FormField>

              <FormField
                id="entrada-observaciones"
                label="Observaciones (opcional)"
                className="sm:col-span-2"
              >
                <textarea
                  id="entrada-observaciones"
                  rows={3}
                  value={formData.observaciones}
                  onChange={(event) => actualizarCampo("observaciones", event.target.value)}
                  placeholder="Condición del repuesto, acuerdos con el cliente, pendientes..."
                  className={`${inputClassName} resize-y`}
                />
              </FormField>
            </div>

            <div
              className={`rounded-xl p-3 text-xs leading-5 ${
                entradaAfectaInventario
                  ? "bg-blue-50 text-blue-800"
                  : "border border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {entradaAfectaInventario ? (
                <>
                  <strong>Inventario:</strong> esta compra a proveedor puede aumentar el
                  stock de repuestos.
                </>
              ) : (
                <>
                  <strong>Inventario:</strong> esta entrada no aumenta el stock de ATR.
                  Queda registrada para custodia y trazabilidad.
                </>
              )}
            </div>
          </>
        )}
      </form>
    </Modal>
  );
}
