import { useState } from "react";
import {
  FiActivity,
  FiCalendar,
  FiCloudSnow,
  FiCpu,
  FiFileText,
  FiLayers,
  FiZap,
} from "react-icons/fi";
import { CampoBooleano, CampoDato, StatusBadge, Tarjeta } from "@/shared/components";
import { SECCIONES_REPORTE } from "../services/hojaDeVidaService";
import TabsPartesComponent from "./TabsPartesComponent";
import CampoSeleccion from "./form/CampoSeleccion";

const ICONOS = {
  presiones: FiActivity,
  operacion: FiZap,
  evaporador: FiCloudSnow,
  tablero: FiCpu,
};

const CAMPOS_AGENDA = [
  ["Equipo", "equipo"],
  ["Cliente", "cliente"],
  ["Técnico", "tecnico"],
  ["Servicio", "servicio"],
  ["Fecha programada", "fechaProgramada"],
];

// Partes del reporte: agenda + componentes + las cuatro secciones de detalle + cierre.
const PARTES = [
  { key: "agenda", label: "Agenda", icon: FiCalendar },
  { key: "componentes", label: "Componentes", icon: FiLayers },
  ...SECCIONES_REPORTE.map((seccion) => ({
    key: seccion.key,
    label: seccion.label.replace("General ", ""),
    icon: ICONOS[seccion.key] ?? FiFileText,
  })),
  { key: "cierre", label: "Cierre", icon: FiFileText },
];

// Cuerpo del reporte técnico por partes (pestañas), sin scroll dentro del modal.
export default function ReporteTecnicoComponent({
  reporte,
  compresores = [],
  evaporadores = [],
}) {
  const { agenda } = reporte;
  const [indice, setIndice] = useState(0);
  const mediciones = reporte.mediciones ?? [];
  const medicionesEvaporadores = reporte.medicionesEvaporadores ?? [];
  const [compresorActivoId, setCompresorActivoId] = useState(
    reporte.mediciones?.[0]?.compresorId ?? compresores[0]?.id ?? null,
  );
  const [evaporadorActivoId, setEvaporadorActivoId] = useState(
    reporte.medicionesEvaporadores?.[0]?.evaporadorId ?? evaporadores[0]?.id ?? null,
  );

  const parte = PARTES[indice];
  const total = PARTES.length;
  const Icono = parte.icon;
  const medicionSeleccionada =
    mediciones.find((medicion) => medicion.compresorId === compresorActivoId) ??
    mediciones[0] ??
    null;
  const compresorSeleccionado =
    compresores.find((compresor) => compresor.id === compresorActivoId) ??
    compresores[0] ??
    null;
  const medicionEvaporadorSeleccionada =
    medicionesEvaporadores.find(
      (medicion) => medicion.evaporadorId === evaporadorActivoId,
    ) ??
    medicionesEvaporadores[0] ??
    null;
  const evaporadorSeleccionado =
    evaporadores.find((evaporador) => evaporador.id === evaporadorActivoId) ??
    evaporadores[0] ??
    null;

  const irA = (posicion) => setIndice(Math.min(Math.max(posicion, 0), total - 1));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-500">
          {agenda.equipo} · {agenda.cliente}
        </p>
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Parte {indice + 1} de {total}
        </p>
      </div>

      <TabsPartesComponent
        partes={PARTES}
        indice={indice}
        onChange={irA}
        ariaLabel="Partes del reporte técnico"
      />

      <div role="tabpanel" aria-label={parte.label} className="space-y-4">
        <div className="flex items-center gap-2">
          <Icono size={16} className="text-verde-oscuro" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900">{parte.label}</h3>
        </div>

        {["presiones", "operacion", "tablero"].includes(parte.key) &&
          mediciones.length > 1 && (
            <CampoSeleccion
              id="compresor-medicion"
              label="Compresor a ver"
              value={
                medicionSeleccionada ? String(medicionSeleccionada.compresorId) : ""
              }
              onChange={(valor) => setCompresorActivoId(Number(valor))}
              opciones={mediciones.map((medicion) => ({
                value: String(medicion.compresorId),
                label: `Compresor ${medicion.compresorId} · ${medicion.compresor}`,
              }))}
            />
          )}

        {parte.key === "evaporador" && medicionesEvaporadores.length > 1 && (
          <CampoSeleccion
            id="evaporador-medicion"
            label="Evaporador a ver"
            value={
              medicionEvaporadorSeleccionada
                ? String(medicionEvaporadorSeleccionada.evaporadorId)
                : ""
            }
            onChange={(valor) => setEvaporadorActivoId(Number(valor))}
            opciones={medicionesEvaporadores.map((medicion) => ({
              value: String(medicion.evaporadorId),
              label: `Evaporador ${medicion.evaporadorId} · ${medicion.evaporador}`,
            }))}
          />
        )}

        {parte.key === "agenda" && <ContenidoAgenda agenda={agenda} />}
        {parte.key === "componentes" && (
          <div className="grid items-start gap-4 lg:grid-cols-2">
            <section className="min-w-0">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Compresores
                </p>
                <span className="rounded-full bg-verde-claro px-2 py-0.5 text-[10px] font-bold text-verde-oscuro">
                  {compresores.length}
                </span>
              </div>

              {compresores.length > 1 && (
                <div className="mb-3">
                  <CampoSeleccion
                    id="compresor-ficha"
                    label="Compresor a ver"
                    value={compresorSeleccionado ? String(compresorSeleccionado.id) : ""}
                    onChange={(valor) => setCompresorActivoId(Number(valor))}
                    opciones={compresores.map((compresor) => ({
                      value: String(compresor.id),
                      label: `Compresor ${compresor.id} · ${compresor.marca} ${compresor.modelo}`,
                    }))}
                  />
                </div>
              )}

              <ContenidoComponentes
                componentes={compresorSeleccionado ? [compresorSeleccionado] : []}
                singular="Compresor"
                plural="compresores"
                intervenidoId={agenda.compresorId}
                intervenido={agenda.compresor}
                medidosIds={[
                  ...(reporte.mediciones?.map((medicion) => medicion.compresorId) ?? []),
                  ...(agenda.compresoresIds ?? []),
                ]}
              />
            </section>

            <section className="min-w-0 border-t border-slate-200 pt-4 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Evaporadores
                </p>
                <span className="rounded-full bg-verde-claro px-2 py-0.5 text-[10px] font-bold text-verde-oscuro">
                  {evaporadores.length}
                </span>
              </div>

              {evaporadores.length > 1 && (
                <div className="mb-3">
                  <CampoSeleccion
                    id="evaporador-ficha"
                    label="Evaporador a ver"
                    value={evaporadorSeleccionado ? String(evaporadorSeleccionado.id) : ""}
                    onChange={(valor) => setEvaporadorActivoId(Number(valor))}
                    opciones={evaporadores.map((evaporador) => ({
                      value: String(evaporador.id),
                      label: `Evaporador ${evaporador.id} · ${evaporador.marca} ${evaporador.modelo}`,
                    }))}
                  />
                </div>
              )}

              <ContenidoComponentes
                componentes={evaporadorSeleccionado ? [evaporadorSeleccionado] : []}
                singular="Evaporador"
                plural="evaporadores"
                intervenidoId={agenda.evaporadorId}
                intervenido={agenda.evaporador}
                medidosIds={[
                  ...(reporte.medicionesEvaporadores?.map(
                    (medicion) => medicion.evaporadorId,
                  ) ?? []),
                  ...(agenda.evaporadoresIds ?? []),
                ]}
              />
            </section>
          </div>
        )}
        {parte.key === "evaporador" && (
          <ContenidoEvaporador
            seccion={SECCIONES_REPORTE.find((seccion) => seccion.key === "evaporador")}
            datos={reporte.evaporador}
            medicion={medicionEvaporadorSeleccionada}
          />
        )}
        {parte.key === "cierre" && <ContenidoCierre reporte={reporte} />}
        {parte.key !== "agenda" &&
          parte.key !== "componentes" &&
          parte.key !== "evaporador" &&
          parte.key !== "cierre" && (
            <ContenidoSeccion
              seccion={SECCIONES_REPORTE.find((seccion) => seccion.key === parte.key)}
              datos={reporte[parte.key]}
              medicion={medicionSeleccionada}
            />
          )}
      </div>
    </div>
  );
}

function ContenidoAgenda({ agenda }) {
  return (
    <Tarjeta>
      <div className="grid gap-5 sm:grid-cols-3">
        {CAMPOS_AGENDA.map(([label, key]) => (
          <CampoDato key={key} label={label}>
            {agenda[key]}
          </CampoDato>
        ))}
        <CampoDato label="Estado">
          <StatusBadge status={agenda.estado} dot />
        </CampoDato>

        {(agenda.compresores?.length > 0 || agenda.compresor) && (
          <CampoDato label="Compresores">
            {agenda.compresores?.length > 0
              ? agenda.compresores.join("; ")
              : agenda.compresor}
          </CampoDato>
        )}

        {(agenda.evaporadores?.length > 0 || agenda.evaporador) && (
          <CampoDato label="Evaporadores">
            {agenda.evaporadores?.length > 0
              ? agenda.evaporadores.join("; ")
              : agenda.evaporador}
          </CampoDato>
        )}
      </div>

      {agenda.observaciones && (
        <div className="mt-5 border-t border-slate-200 pt-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Observaciones de la agenda
          </p>
          <p className="mt-2 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
            {agenda.observaciones}
          </p>
        </div>
      )}
    </Tarjeta>
  );
}

function ContenidoSeccion({ seccion, datos, medicion }) {
  if (!seccion) return null;

  if (medicion) {
    return (
      <Tarjeta title={`Compresor ${medicion.compresorId} · ${medicion.compresor}`}>
        <CamposReporte seccion={seccion} datos={medicion[seccion.key]} />
      </Tarjeta>
    );
  }

  return (
    <Tarjeta>
      <CamposReporte seccion={seccion} datos={datos} />
    </Tarjeta>
  );
}

function CamposReporte({ seccion, datos }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {seccion.campos.map((campo) => (
        <CampoDato key={campo.key} label={campo.label}>
          {campo.tipo === "booleano" ? (
            <CampoBooleano valor={datos?.[campo.key]} positivo={campo.positivo} />
          ) : (
            `${datos?.[campo.key] ?? "Sin dato"}${campo.sufijo ?? ""}`
          )}
        </CampoDato>
      ))}
    </div>
  );
}

function ContenidoEvaporador({ seccion, datos, medicion }) {
  if (!seccion) return null;

  if (medicion) {
    return (
      <Tarjeta title={`Evaporador ${medicion.evaporadorId} · ${medicion.evaporador}`}>
        <CamposReporte seccion={seccion} datos={medicion.datos} />
      </Tarjeta>
    );
  }

  if (!datos || Object.keys(datos).length === 0) {
    return (
      <Tarjeta>
        <p className="py-6 text-center text-sm text-slate-500">
          Sin mediciones de evaporador registradas.
        </p>
      </Tarjeta>
    );
  }

  return (
    <Tarjeta>
      <CamposReporte seccion={seccion} datos={datos} />
    </Tarjeta>
  );
}

function ContenidoComponentes({
  componentes = [],
  singular,
  plural,
  intervenidoId,
  intervenido,
  medidosIds = [],
}) {
  if (componentes.length === 0) {
    return (
      <Tarjeta>
        <p className="py-6 text-center text-sm text-slate-500">
          {intervenido
            ? `${singular} intervenido: ${intervenido}`
            : `Este equipo no tiene ${plural} registrados.`}
        </p>
      </Tarjeta>
    );
  }

  return (
    <div className="grid gap-3">
      {componentes.map((componente) => {
        const esIntervenido =
          medidosIds.includes(componente.id) ||
          Number(intervenidoId) === Number(componente.id);

        return (
          <Tarjeta
            key={componente.id}
            className={esIntervenido ? "ring-2 ring-verde-oscuro/30" : ""}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900">
                  {componente.marca} {componente.modelo}
                </p>
                <p className="text-[11px] font-semibold text-slate-500">
                  {singular} {componente.id}
                </p>
              </div>

              {esIntervenido && (
                <span className="shrink-0 rounded-full bg-verde-claro px-2 py-0.5 text-[10px] font-bold text-verde-oscuro">
                  Intervenido
                </span>
              )}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <CampoDato label="N.º de serie">{componente.numeroSerie || "—"}</CampoDato>
              <CampoDato label="Capacidad">{componente.capacidad || "—"}</CampoDato>
              <CampoDato label="Gas refrigerante" className="sm:col-span-2">
                {componente.tipoGas || "—"}
              </CampoDato>
            </div>
          </Tarjeta>
        );
      })}
    </div>
  );
}

function ContenidoCierre({ reporte }) {
  return (
    <Tarjeta>
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        Observaciones
      </p>
      <p className="mt-2 rounded-xl bg-verde-claro/60 p-4 text-sm leading-relaxed text-slate-700">
        {reporte.observaciones || "Sin observaciones registradas."}
      </p>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-slate-300 p-4">
        <FiFileText size={18} className="shrink-0 text-slate-400" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Evidencia
          </p>
          <p className="truncate font-mono text-xs text-slate-600">
            {reporte.evidenciaUrl || "Sin evidencia cargada"}
          </p>
        </div>
      </div>
    </Tarjeta>
  );
}
