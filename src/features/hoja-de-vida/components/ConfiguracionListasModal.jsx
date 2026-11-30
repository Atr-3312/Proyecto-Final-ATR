import { useState } from "react";
import {
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiPlus,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { Boton, Modal, StatusBadge } from "@/shared/components";

const POR_PAGINA = 6;

const TABS = [
  { key: "estados", label: "Estados de equipo" },
  { key: "tipos", label: "Tipos de equipo" },
];

const INPUT_CLASS =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 transition-colors placeholder:text-slate-400 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

// Administra los catálogos propios de la hoja de vida: estados y tipos de equipo.
export default function ConfiguracionListasModal({
  isOpen,
  onClose,
  estados = [],
  tiposEquipo = [],
  usosEstados = {},
  usosTipos = {},
  onAgregarEstado,
  onEditarEstado,
  onEliminarEstado,
  onAgregarTipo,
  onEditarTipo,
  onEliminarTipo,
}) {
  const [tab, setTab] = useState("estados");
  const [pagina, setPagina] = useState(1);
  const [nuevo, setNuevo] = useState("");
  const [editando, setEditando] = useState(null);
  const [textoEdicion, setTextoEdicion] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const esEstados = tab === "estados";
  const items = esEstados ? estados : tiposEquipo;
  const usos = esEstados ? usosEstados : usosTipos;
  const onAgregar = esEstados ? onAgregarEstado : onAgregarTipo;
  const onEditar = esEstados ? onEditarEstado : onEditarTipo;
  const onEliminar = esEstados ? onEliminarEstado : onEliminarTipo;
  const singular = esEstados ? "estado" : "tipo de equipo";

  const totalPaginas = Math.max(1, Math.ceil(items.length / POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const visibles = items.slice(
    (paginaActual - 1) * POR_PAGINA,
    paginaActual * POR_PAGINA,
  );

  const cambiarTab = (nueva) => {
    setTab(nueva);
    setPagina(1);
    setNuevo("");
    setEditando(null);
    setError("");
  };

  const agregar = () => {
    const resultado = onAgregar(nuevo);

    if (!resultado?.ok) {
      setError(resultado?.message ?? `No fue posible agregar el ${singular}.`);
      return;
    }

    setNuevo("");
    setError("");
    setPagina(Math.max(1, Math.ceil((items.length + 1) / POR_PAGINA)));
  };

  const iniciarEdicion = (valor) => {
    setEditando(valor);
    setTextoEdicion(valor);
    setError("");
  };

  const guardarEdicion = () => {
    if (!editando) return;

    const resultado = onEditar(editando, textoEdicion);

    if (!resultado?.ok) {
      setError(resultado?.message ?? `No fue posible editar el ${singular}.`);
      return;
    }

    setEditando(null);
    setTextoEdicion("");
    setError("");
  };

  const eliminar = (valor) => {
    const resultado = onEliminar(valor);

    if (!resultado?.ok) {
      setError(resultado?.message ?? `No fue posible eliminar el ${singular}.`);
      return;
    }

    setError("");
    setPagina(1);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="Configurar listas"
      description="Administra los estados y tipos propios de la hoja de vida."
      noScroll
      footer={
        <div className="flex w-full items-center justify-between gap-3">
          <p className="text-[11px] font-semibold text-slate-500">
            {items.length} {esEstados ? "estado" : "tipo"}
            {items.length === 1 ? "" : "s"} registrado{items.length === 1 ? "" : "s"}
          </p>
          <Boton variant="secundario" onClick={onClose}>
            Cerrar
          </Boton>
        </div>
      }
    >
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="Catálogos de la hoja de vida"
          className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"
        >
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => cambiarTab(item.key)}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                tab === item.key
                  ? "bg-white text-verde-oscuro shadow-sm"
                  : "text-slate-600 hover:text-verde-oscuro"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200">
          <div className="divide-y divide-slate-100">
            {visibles.length === 0 ? (
              <p className="px-4 py-6 text-center text-sm text-slate-500">
                No hay {esEstados ? "estados" : "tipos de equipo"} registrados.
              </p>
            ) : (
              visibles.map((valor) => {
                const enUso = (usos[valor] ?? 0) > 0;
                const estaEditando = editando === valor;

                return (
                  <div
                    key={valor}
                    className="flex min-h-[52px] items-center gap-2 px-3 py-2.5"
                  >

                    {estaEditando ? (
                      <>
                        <input
                          type="text"
                          value={textoEdicion}
                          onChange={(event) => setTextoEdicion(event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") {
                              event.preventDefault();
                              guardarEdicion();
                            }
                            if (event.key === "Escape") {
                              setEditando(null);
                              setError("");
                            }
                          }}
                          aria-label={`Editar ${singular}`}
                          className={`${INPUT_CLASS} py-1.5`}
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={guardarEdicion}
                          aria-label="Guardar cambio"
                          title="Guardar cambio"
                          className="rounded-lg p-1.5 text-verde-oscuro transition-colors hover:bg-verde-claro"
                        >
                          <FiCheck size={16} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditando(null);
                            setError("");
                          }}
                          aria-label="Cancelar edición"
                          title="Cancelar edición"
                          className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100"
                        >
                          <FiX size={16} aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="min-w-0 flex-1">
                          {esEstados ? (
                            <StatusBadge status={valor} dot />
                          ) : (
                            <span className="text-sm font-semibold text-slate-800">
                              {valor}
                            </span>
                          )}
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            enUso
                              ? "bg-amber-50 text-amber-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {enUso
                            ? `${usos[valor]} equipo${usos[valor] === 1 ? "" : "s"}`
                            : "Sin uso"}
                        </span>

                        <button
                          type="button"
                          onClick={() => iniciarEdicion(valor)}
                          disabled={enUso}
                          aria-label={`Editar ${singular} ${valor}`}
                          title={
                            enUso
                              ? "No se puede editar porque está en uso"
                              : "Editar"
                          }
                          className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <FiEdit2 size={15} aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => eliminar(valor)}
                          disabled={enUso}
                          aria-label={`Eliminar ${singular} ${valor}`}
                          title={
                            enUso
                              ? "No se puede eliminar porque está en uso"
                              : "Eliminar"
                          }
                          className="rounded-lg p-1.5 text-rose-600 transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <FiTrash2 size={15} aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {totalPaginas > 1 && (
            <div className="flex items-center justify-between gap-2 border-t border-slate-200 px-3 py-2">
              <button
                type="button"
                onClick={() => setPagina((actual) => Math.max(1, actual - 1))}
                disabled={paginaActual === 1}
                aria-label="Página anterior"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft size={15} aria-hidden="true" />
              </button>
              <span className="text-[11px] font-bold text-slate-500">
                {paginaActual} de {totalPaginas}
              </span>
              <button
                type="button"
                onClick={() =>
                  setPagina((actual) => Math.min(totalPaginas, actual + 1))
                }
                disabled={paginaActual === totalPaginas}
                aria-label="Página siguiente"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>


        <div>
          <label
            htmlFor="configuracion-lista-nueva"
            className="mb-1 block text-[11px] font-bold text-slate-700"
          >
            Agregar {singular}
          </label>
          <div className="flex gap-2">
            <input
              id="configuracion-lista-nueva"
              type="text"
              value={nuevo}
              onChange={(event) => {
                setNuevo(event.target.value);
                if (error) setError("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  agregar();
                }
              }}
              placeholder={
                esEstados ? "Ej.: En revisión" : "Ej.: Equipo de proceso"
              }
              className={INPUT_CLASS}
            />
            <Boton
              type="button"
              onClick={agregar}
              className="shrink-0 px-3 py-2 text-xs"
            >
              <FiPlus className="mr-1" aria-hidden="true" />
              Agregar
            </Boton>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700"
          >
            {error}
          </p>
        )}
      </div>
    </Modal>
  );
}
