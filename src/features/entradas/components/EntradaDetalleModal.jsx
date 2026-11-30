import { useEffect, useState } from "react";
import { FiCheckCircle, FiInfo, FiPackage } from "react-icons/fi";
import { CampoDato, ModalVer } from "../../../shared/components";
import EntradaEstadoBadge from "./EntradaEstadoBadge";
import TabsDetalleEntrada from "./TabsDetalleEntrada";
import {
  afectaInventario,
  formatEntryDate,
  getEntryOrigin,
  getServiceLabel,
} from "../services/entradasService";

const PARTES = [
  { key: "resumen", label: "Resumen", icon: FiInfo },
  { key: "repuesto", label: "Repuesto", icon: FiPackage },
  { key: "recepcion", label: "Recepción", icon: FiCheckCircle },
];

export default function EntradaDetalleModal({ isOpen, entrada, onClose }) {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    if (isOpen) setIndice(0);
  }, [isOpen, entrada?.id]);

  const parte = PARTES[indice];

  return (
    <ModalVer
      isOpen={isOpen}
      onClose={onClose}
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
                {entrada.repuesto}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                {entrada.tipo} · {getEntryOrigin(entrada)}
              </p>
            </div>
            <EntradaEstadoBadge estado={entrada.estado} />
          </div>

          <TabsDetalleEntrada
            partes={PARTES}
            indice={indice}
            onChange={setIndice}
            ariaLabel="Secciones de la entrada"
          />

          <div role="tabpanel" aria-label={parte.label} className="space-y-4">
            {parte.key === "resumen" && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <CampoDato label="Fecha de entrada">
                    {formatEntryDate(entrada.fechaIngreso)}
                  </CampoDato>
                  <CampoDato label="Tipo">{entrada.tipo}</CampoDato>
                  {entrada.cliente && (
                    <CampoDato label="Cliente">{entrada.cliente}</CampoDato>
                  )}
                  {entrada.proveedor && (
                    <CampoDato label="Proveedor">{entrada.proveedor}</CampoDato>
                  )}
                  <CampoDato label="Servicio asociado">
                    {getServiceLabel(entrada.servicioId)}
                  </CampoDato>
                  <CampoDato label="Equipo o área">
                    {entrada.equipo || "Sin registrar"}
                  </CampoDato>
                  <CampoDato label="Inventario">
                    {afectaInventario(entrada.tipo)
                      ? "Sí, entra al inventario"
                      : "No afecta inventario"}
                  </CampoDato>
                </div>

                {!afectaInventario(entrada.tipo) && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                    <strong>No afecta inventario:</strong> este elemento ingresa para
                    custodia y trazabilidad; no aumenta el stock propio de ATR.
                  </div>
                )}
              </>
            )}

            {parte.key === "repuesto" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <CampoDato label="Repuesto o equipo" className="sm:col-span-2">
                  {entrada.repuesto}
                </CampoDato>
                <CampoDato label="Marca">{entrada.marca || "—"}</CampoDato>
                <CampoDato label="Modelo">{entrada.modelo || "—"}</CampoDato>
                <CampoDato label="N.º de serie">
                  {entrada.numeroSerie || "—"}
                </CampoDato>
                <CampoDato label="Cantidad">{entrada.cantidad}</CampoDato>
                <CampoDato label="Estado físico">
                  {entrada.estadoFisico}
                </CampoDato>
              </div>
            )}

            {parte.key === "recepcion" && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <CampoDato label="Recibido por">
                    {entrada.recibidoPor}
                  </CampoDato>
                  <CampoDato label="Estado de la entrada">
                    <EntradaEstadoBadge estado={entrada.estado} />
                  </CampoDato>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Observaciones
                  </p>
                  <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                    {entrada.observaciones || "Sin observaciones registradas."}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Evidencia
                  </p>
                  <p className="mt-2 truncate font-mono text-xs text-slate-600">
                    {entrada.evidencia || "Sin evidencia cargada."}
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
