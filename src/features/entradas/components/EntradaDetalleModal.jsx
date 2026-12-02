import { useEffect, useState } from "react";
import { FiCheckCircle, FiChevronLeft, FiChevronRight, FiInfo, FiPackage } from "react-icons/fi";
import { CampoDato, ModalVer } from "../../../shared/components";
import EntradaEstadoBadge from "./EntradaEstadoBadge";
import TabsDetalleEntrada from "./TabsDetalleEntrada";
import {
  formatEntryDate,
  getCantidadTotal,
  getClienteLabel,
  getDetalleResumen,
  getEquipoLabel,
  getEntryOrigin,
  getEstadoFisicoLabel,
  getRepuestoLabel,
  getServicioLabel,
  getTipoEntradaLabel,
  getUsuarioLabel,
} from "../services/entradasService";

const PARTES = [
  { key: "resumen", label: "Resumen", icon: FiInfo },
  { key: "repuestos", label: "Repuestos", icon: FiPackage },
  { key: "recepcion", label: "Recepción", icon: FiCheckCircle },
];

const REPUESTOS_POR_PAGINA = 5;

export default function EntradaDetalleModal({ isOpen, entrada, onClose }) {
  const [indice, setIndice] = useState(0);
  const [paginaRepuestos, setPaginaRepuestos] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setIndice(0);
      setPaginaRepuestos(1);
    }
  }, [isOpen, entrada?.id]);

  const parte = PARTES[indice];
  const detalles = entrada?.detalles ?? [];
  const totalPaginasRepuestos = Math.max(
    1,
    Math.ceil(detalles.length / REPUESTOS_POR_PAGINA),
  );
  const paginaRepuestosActual = Math.min(paginaRepuestos, totalPaginasRepuestos);
  const inicioRepuestos = (paginaRepuestosActual - 1) * REPUESTOS_POR_PAGINA;
  const repuestosVisibles = detalles.slice(
    inicioRepuestos,
    inicioRepuestos + REPUESTOS_POR_PAGINA,
  );

  return (
    <ModalVer
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      noScroll
      title="Detalle de la entrada"
    >
      {entrada && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl bg-verde-claro/60 p-4">
            <div className="min-w-0">
              <p className="font-mono text-xs font-bold text-slate-500">
                {entrada.codigo}
              </p>
              <p className="mt-1 text-base font-bold text-slate-900">
                {getDetalleResumen(entrada)}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                {getTipoEntradaLabel(entrada.tipoEntrada)} · {getEntryOrigin(entrada)}
              </p>
            </div>
          </div>

          <TabsDetalleEntrada
            partes={PARTES}
            indice={indice}
            onChange={setIndice}
            ariaLabel="Secciones de la entrada"
          />

          <div role="tabpanel" aria-label={parte.label} className="space-y-4">
            {parte.key === "resumen" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <CampoDato label="Fecha de entrada">
                  {formatEntryDate(entrada.fechaEntrada)}
                </CampoDato>
                <CampoDato label="Tipo">
                  {getTipoEntradaLabel(entrada.tipoEntrada)}
                </CampoDato>
                <CampoDato label="Cliente de origen">
                  {getClienteLabel(entrada.clienteOrigenId) || "Sin cliente"}
                </CampoDato>
                <CampoDato label="Servicio asociado">
                  {getServicioLabel(entrada.servicioId)}
                </CampoDato>
                <CampoDato label="Equipo asociado">
                  {entrada.equipoId ? getEquipoLabel(entrada.equipoId) : "Sin equipo"}
                </CampoDato>
                <CampoDato label="Recibido por">
                  {getUsuarioLabel(entrada.usuarioId)}
                </CampoDato>
                <CampoDato label="Repuestos">
                  {detalles.length} línea{detalles.length === 1 ? "" : "s"} ·{" "}
                  {getCantidadTotal(entrada)} unidades
                </CampoDato>
                <CampoDato label="Estado">
                  <EntradaEstadoBadge estado={entrada.estado} />
                </CampoDato>
              </div>
            )}

            {parte.key === "repuestos" && (
              <div className="overflow-hidden rounded-xl border border-slate-200">
                {detalles.length === 0 ? (
                  <p className="bg-slate-50 p-4 text-sm text-slate-600">
                    Esta entrada no tiene repuestos asociados.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {repuestosVisibles.map((detalle, posicion) => (
                      <div
                        key={detalle.id ?? inicioRepuestos + posicion}
                        className="px-3 py-2.5"
                      >
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <p
                            className="min-w-0 flex-1 truncate text-xs font-semibold text-slate-800"
                            title={getRepuestoLabel(detalle)}
                          >
                            {getRepuestoLabel(detalle)}
                          </p>
                          <span className="text-[11px] font-medium text-slate-600">
                            {detalle.cantidadRequerida} und.
                          </span>
                          <span className="rounded-full bg-verde-claro px-2 py-0.5 text-[10px] font-semibold text-verde-oscuro">
                            {getEstadoFisicoLabel(detalle.estadoFisico)}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500">
                            {detalle.numeroSerie || "Sin serie"}
                          </span>
                          <span
                            className={`text-[10px] font-semibold ${
                              detalle.repuestoId ? "text-verde-oscuro" : "text-amber-700"
                            }`}
                          >
                            {detalle.repuestoId ? "Maestro" : "No registrado"}
                          </span>
                        </div>

                        {detalle.observaciones && (
                          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                            {detalle.observaciones}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {detalles.length > REPUESTOS_POR_PAGINA && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-500">
                    <span>
                      Mostrando {inicioRepuestos + 1}–
                      {Math.min(inicioRepuestos + repuestosVisibles.length, detalles.length)} de{" "}
                      {detalles.length} repuestos
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setPaginaRepuestos((actual) => Math.max(1, actual - 1))
                        }
                        disabled={paginaRepuestosActual === 1}
                        aria-label="Página anterior de repuestos"
                        className="rounded border border-slate-200 bg-white p-1 text-slate-600 hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <FiChevronLeft size={14} aria-hidden="true" />
                      </button>
                      <span className="px-1 font-bold text-slate-600">
                        Página {paginaRepuestosActual} de {totalPaginasRepuestos}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPaginaRepuestos((actual) =>
                            Math.min(totalPaginasRepuestos, actual + 1),
                          )
                        }
                        disabled={paginaRepuestosActual === totalPaginasRepuestos}
                        aria-label="Página siguiente de repuestos"
                        className="rounded border border-slate-200 bg-white p-1 text-slate-600 hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <FiChevronRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {parte.key === "recepcion" && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <CampoDato label="Recibido por">
                    {getUsuarioLabel(entrada.usuarioId)}
                  </CampoDato>
                  <CampoDato label="Estado de la entrada">
                    <EntradaEstadoBadge estado={entrada.estado} />
                  </CampoDato>
                  <CampoDato label="Evidencia" className="sm:col-span-2">
                    <span className="break-all text-xs">
                      {entrada.evidenciaUrl || "Sin evidencia cargada."}
                    </span>
                  </CampoDato>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <p className="text-[10px] font-bold tracking-wider text-slate-400">
                    Observaciones
                  </p>
                  <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                    {entrada.observaciones || "Sin observaciones registradas."}
                  </p>
                </div>
              </>
            )}

          </div>
        </div>
      )}
    </ModalVer>
  );
}
