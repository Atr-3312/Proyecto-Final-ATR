import { useState } from "react";
import {
  FiActivity,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiCloudSnow,
  FiCpu,
  FiFileText,
  FiLayers,
  FiZap,
} from "react-icons/fi";
import { CampoBooleano, CampoDato, StatusBadge, Tarjeta } from "@/shared/components";
import { SECCIONES_REPORTE, SECCION_ELECTRICO } from "../services/hojaDeVidaService";
import CampoSeleccion from "./form/CampoSeleccion";

const ICONOS = {
  presiones: FiActivity,
  operacion: FiZap,
  evaporador: FiCloudSnow,
  condensador: FiCloudSnow,
  valvula: FiZap,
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
  condensadores = [],
  valvulas = [],
  tableros = [],
}) {
  const { agenda } = reporte;
  const [indice, setIndice] = useState(0);
  const mediciones = reporte.mediciones ?? [];
  const medicionesEvaporadores = reporte.medicionesEvaporadores ?? [];
  const medicionesCondensadores = reporte.medicionesCondensadores ?? [];
  const medicionesValvulas = reporte.medicionesValvulas ?? [];
  const medicionesTableros = reporte.medicionesTableros ?? [];
  const [compresorActivoId, setCompresorActivoId] = useState(
    reporte.mediciones?.[0]?.compresorId ?? compresores[0]?.id ?? null,
  );
  const [evaporadorActivoId, setEvaporadorActivoId] = useState(
    reporte.medicionesEvaporadores?.[0]?.evaporadorId ?? evaporadores[0]?.id ?? null,
  );
  const [condensadorActivoId, setCondensadorActivoId] = useState(
    reporte.medicionesCondensadores?.[0]?.condensadorId ?? condensadores[0]?.id ?? null,
  );
  const [valvulaActivaId, setValvulaActivaId] = useState(
    reporte.medicionesValvulas?.[0]?.valvulaId ?? valvulas[0]?.id ?? null,
  );
  const [tableroActivoId, setTableroActivoId] = useState(
    reporte.medicionesTableros?.[0]?.tableroId ?? tableros[0]?.id ?? null,
  );
  const [familiaActiva, setFamiliaActiva] = useState("compresores");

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
  const medicionCondensadorSeleccionada =
    medicionesCondensadores.find(
      (medicion) => medicion.condensadorId === condensadorActivoId,
    ) ??
    medicionesCondensadores[0] ??
    null;
  const condensadorSeleccionado =
    condensadores.find((condensador) => condensador.id === condensadorActivoId) ??
    condensadores[0] ??
    null;
  const medicionValvulaSeleccionada =
    medicionesValvulas.find((medicion) => medicion.valvulaId === valvulaActivaId) ??
    medicionesValvulas[0] ??
    null;
  const valvulaSeleccionada =
    valvulas.find((valvula) => valvula.id === valvulaActivaId) ?? valvulas[0] ?? null;
  const medicionTableroSeleccionada =
    medicionesTableros.find((medicion) => medicion.tableroId === tableroActivoId) ??
    medicionesTableros[0] ??
    null;
  const tableroSeleccionado =
    tableros.find((tablero) => tablero.id === tableroActivoId) ?? tableros[0] ?? null;

  const irA = (posicion) => setIndice(Math.min(Math.max(posicion, 0), total - 1));

  const FAMILIAS = [
    {
      key: "compresores",
      label: "Compresores",
      singular: "Compresor",
      plural: "compresores",
      items: compresores,
      activoId: compresorActivoId,
      onActivo: setCompresorActivoId,
      intervenidoId: agenda.compresorId,
      intervenido: agenda.compresor,
      medidosIds: [
        ...(reporte.mediciones?.map((medicion) => medicion.compresorId) ?? []),
        ...(agenda.compresoresIds ?? []),
      ],
    },
    {
      key: "evaporadores",
      label: "Evaporadores",
      singular: "Evaporador",
      plural: "evaporadores",
      items: evaporadores,
      activoId: evaporadorActivoId,
      onActivo: setEvaporadorActivoId,
      intervenidoId: agenda.evaporadorId,
      intervenido: agenda.evaporador,
      medidosIds: [
        ...(reporte.medicionesEvaporadores?.map((medicion) => medicion.evaporadorId) ?? []),
        ...(agenda.evaporadoresIds ?? []),
      ],
    },
    {
      key: "condensadores",
      label: "Condensadores",
      singular: "Condensador",
      plural: "condensadores",
      items: condensadores,
      activoId: condensadorActivoId,
      onActivo: setCondensadorActivoId,
      intervenidoId: agenda.condensadorId,
      intervenido: agenda.condensador,
      medidosIds: [
        ...(reporte.medicionesCondensadores?.map((medicion) => medicion.condensadorId) ?? []),
        ...(agenda.condensadoresIds ?? []),
      ],
    },
    {
      key: "valvulas",
      label: "Válvulas",
      singular: "Válvula",
      plural: "válvulas",
      items: valvulas,
      activoId: valvulaActivaId,
      onActivo: setValvulaActivaId,
      intervenidoId: agenda.valvulaId,
      intervenido: agenda.valvula,
      medidosIds: [
        ...(reporte.medicionesValvulas?.map((medicion) => medicion.valvulaId) ?? []),
        ...(agenda.valvulasIds ?? []),
      ],
    },
    {
      key: "tableros",
      label: "Tableros",
      singular: "Tablero",
      plural: "tableros",
      tipo: "tablero",
      items: tableros,
      activoId: tableroActivoId,
      onActivo: setTableroActivoId,
      intervenidoId: agenda.tableroId,
      intervenido: agenda.tablero,
      medidosIds: [
        ...(reporte.medicionesTableros?.map((medicion) => medicion.tableroId) ?? []),
        ...(agenda.tablerosIds ?? []),
      ],
    },
  ];

  const familia = FAMILIAS.find((item) => item.key === familiaActiva) ?? FAMILIAS[0];
  const elementoFamilia =
    familia.items.find((item) => item.id === familia.activoId) ??
    familia.items[0] ??
    null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-500">
          {agenda.equipo} · {agenda.cliente}
        </p>
        <p className="text-[11px] font-bold tracking-wider text-slate-400">
          Parte {indice + 1} de {total}
        </p>
      </div>

      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={() => irA(indice - 1)}
          disabled={indice === 0}
          aria-label="Sección anterior"
          className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronLeft size={15} aria-hidden="true" />
        </button>

        <select
          value={indice}
          onChange={(event) => irA(Number(event.target.value))}
          aria-label="Sección del reporte"
          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20"
        >
          {PARTES.map(({ key, label }, posicion) => (
            <option key={key} value={posicion}>
              {posicion + 1}. {label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => irA(indice + 1)}
          disabled={indice === total - 1}
          aria-label="Sección siguiente"
          className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronRight size={15} aria-hidden="true" />
        </button>
      </div>

      <div role="tabpanel" aria-label={parte.label} className="space-y-3 overflow-hidden">
        <div className="flex items-center gap-2">
          <Icono size={16} className="text-verde-oscuro" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900">{parte.label}</h3>
        </div>

        {["presiones", "operacion", "electrico", "tablero"].includes(parte.key) &&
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

        {parte.key === "condensador" && medicionesCondensadores.length > 1 && (
          <CampoSeleccion
            id="condensador-medicion"
            label="Condensador a ver"
            value={
              medicionCondensadorSeleccionada
                ? String(medicionCondensadorSeleccionada.condensadorId)
                : ""
            }
            onChange={(valor) => setCondensadorActivoId(Number(valor))}
            opciones={medicionesCondensadores.map((medicion) => ({
              value: String(medicion.condensadorId),
              label: `Condensador ${medicion.condensadorId} · ${medicion.condensador}`,
            }))}
          />
        )}

        {parte.key === "valvula" && medicionesValvulas.length > 1 && (
          <CampoSeleccion
            id="valvula-medicion"
            label="Válvula a ver"
            value={medicionValvulaSeleccionada ? String(medicionValvulaSeleccionada.valvulaId) : ""}
            onChange={(valor) => setValvulaActivaId(Number(valor))}
            opciones={medicionesValvulas.map((medicion) => ({
              value: String(medicion.valvulaId),
              label: `Válvula ${medicion.valvulaId} · ${medicion.valvula}`,
            }))}
          />
        )}

        {parte.key === "tablero" && medicionesTableros.length > 1 && (
          <CampoSeleccion
            id="tablero-medicion"
            label="Tablero a ver"
            value={medicionTableroSeleccionada ? String(medicionTableroSeleccionada.tableroId) : ""}
            onChange={(valor) => setTableroActivoId(Number(valor))}
            opciones={medicionesTableros.map((medicion) => ({
              value: String(medicion.tableroId),
              label: `Tablero ${medicion.tableroId} · ${medicion.tablero}`,
            }))}
          />
        )}

        {parte.key === "agenda" && <ContenidoAgenda agenda={agenda} />}
        {parte.key === "componentes" && (
          <div className="min-h-0 flex-1 space-y-3">
            <CampoSeleccion
              id="familia-componente"
              label="Familia de componentes"
              value={familiaActiva}
              onChange={setFamiliaActiva}
              opciones={FAMILIAS.map(({ key, label, items }) => ({
                value: key,
                label: label + " (" + items.length + ")",
              }))}
            />

            {familia.items.length > 1 && (
              <CampoSeleccion
                id="elemento-familia"
                label={"Seleccionar " + familia.singular.toLowerCase()}
                value={familia.activoId === null ? "" : String(familia.activoId)}
                onChange={(valor) => familia.onActivo(Number(valor))}
                opciones={familia.items.map((item) => ({
                  value: String(item.id),
                  label:
                    familia.singular +
                    " " +
                    item.id +
                    " · " +
                    (item.nombre || item.marca || item.tipoValvula || "Sin nombre"),
                }))}
              />
            )}

            {familia.tipo === "tablero" ? (
              <ContenidoTableroComponente
                tableros={elementoFamilia ? [elementoFamilia] : []}
                intervenidoId={familia.intervenidoId}
                intervenido={familia.intervenido}
                medidosIds={familia.medidosIds}
              />
            ) : (
              <ContenidoComponentes
                componentes={elementoFamilia ? [elementoFamilia] : []}
                singular={familia.singular}
                plural={familia.plural}
                intervenidoId={familia.intervenidoId}
                intervenido={familia.intervenido}
                medidosIds={familia.medidosIds}
              />
            )}
          </div>
        )}
        {parte.key === "evaporador" && (
          <ContenidoEvaporador
            seccion={SECCIONES_REPORTE.find((seccion) => seccion.key === "evaporador")}
            datos={reporte.evaporador}
            medicion={medicionEvaporadorSeleccionada}
          />
        )}
        {parte.key === "condensador" && (
          <ContenidoCondensador
            seccion={SECCIONES_REPORTE.find((seccion) => seccion.key === "condensador")}
            datos={reporte.condensador}
            medicion={medicionCondensadorSeleccionada}
          />
        )}
        {parte.key === "valvula" && (
          <ContenidoValvula
            seccion={SECCIONES_REPORTE.find((seccion) => seccion.key === "valvula")}
            datos={reporte.valvula}
            medicion={medicionValvulaSeleccionada}
          />
        )}
        {parte.key === "tablero" && (
          <ContenidoTablero
            seccion={SECCIONES_REPORTE.find((seccion) => seccion.key === "tablero")}
            datos={reporte.tablero}
            medicion={medicionTableroSeleccionada}
          />
        )}
        {parte.key === "electrico" && (
          <ContenidoElectricoGeneral reporte={reporte} />
        )}
        {parte.key === "cierre" && <ContenidoCierre reporte={reporte} />}
        {parte.key !== "agenda" &&
          parte.key !== "componentes" &&
          parte.key !== "evaporador" &&
          parte.key !== "condensador" &&
          parte.key !== "valvula" &&
          parte.key !== "tablero" &&
          parte.key !== "electrico" &&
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

        {(agenda.condensadores?.length > 0 || agenda.condensador) && (
          <CampoDato label="Condensadores">
            {agenda.condensadores?.length > 0
              ? agenda.condensadores.join("; ")
              : agenda.condensador}
          </CampoDato>
        )}

        {(agenda.valvulas?.length > 0 || agenda.valvula) && (
          <CampoDato label="Válvulas">
            {agenda.valvulas?.length > 0 ? agenda.valvulas.join("; ") : agenda.valvula}
          </CampoDato>
        )}

        {(agenda.tableros?.length > 0 || agenda.tablero) && (
          <CampoDato label="Tableros">
            {agenda.tableros?.length > 0 ? agenda.tableros.join("; ") : agenda.tablero}
          </CampoDato>
        )}
      </div>

      {agenda.observaciones && (
        <div className="mt-5 border-t border-slate-200 pt-4">
          <p className="text-[10px] font-bold tracking-wider text-slate-400">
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

function ContenidoCondensador({ seccion, datos, medicion }) {
  if (!seccion) return null;

  if (medicion) {
    return (
      <Tarjeta title={`Condensador ${medicion.condensadorId} · ${medicion.condensador}`}>
        <CamposReporte seccion={seccion} datos={medicion.datos} />
      </Tarjeta>
    );
  }

  if (!datos || Object.keys(datos).length === 0) {
    return (
      <Tarjeta>
        <p className="py-6 text-center text-sm text-slate-500">
          Sin mediciones de condensador registradas.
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

function ContenidoValvula({ seccion, datos, medicion }) {
  if (!seccion) return null;

  if (medicion) {
    return (
      <Tarjeta title={`Válvula ${medicion.valvulaId} · ${medicion.valvula}`}>
        <CamposReporte seccion={seccion} datos={medicion.datos} />
      </Tarjeta>
    );
  }

  if (!datos || Object.keys(datos).length === 0) {
    return (
      <Tarjeta>
        <p className="py-6 text-center text-sm text-slate-500">
          Sin mediciones de válvula registradas.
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

function ContenidoTablero({ seccion, datos, medicion }) {
  if (!seccion) return null;

  if (medicion) {
    return (
      <Tarjeta title={`Tablero ${medicion.tableroId} · ${medicion.tablero}`}>
        <CamposReporte seccion={seccion} datos={medicion.datos} />
      </Tarjeta>
    );
  }

  if (!datos || Object.keys(datos).length === 0) {
    return (
      <Tarjeta>
        <p className="py-6 text-center text-sm text-slate-500">
          Sin revisión de tablero registrada.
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

const ETIQUETAS_ELECTRICAS = {
  compresor: "Compresor",
  evaporador: "Evaporador",
  condensador: "Condensador",
  valvula: "Válvula",
  tablero: "Tablero",
};

function ContenidoElectricoGeneral({ reporte }) {
  const [seleccionada, setSeleccionada] = useState(0);
  const mediciones =
    reporte.medicionesElectricas?.length > 0
      ? reporte.medicionesElectricas
      : reporte.electrico
        ? [
            {
              tipoElemento: "compresor",
              elementoId: reporte.agenda?.compresorId,
              ...reporte.electrico,
            },
          ]
        : [];

  if (!SECCION_ELECTRICO || mediciones.length === 0) {
    return (
      <Tarjeta>
        <p className="py-6 text-center text-sm text-slate-500">
          Sin mediciones eléctricas registradas.
        </p>
      </Tarjeta>
    );
  }

  const indiceActual = Math.min(seleccionada, mediciones.length - 1);
  const medicion = mediciones[indiceActual] ?? mediciones[0];

  return (
    <div className="space-y-3">
      {mediciones.length > 1 && (
        <CampoSeleccion
          id="medicion-electrica"
          label="Elemento eléctrico a ver"
          value={String(indiceActual)}
          onChange={(valor) => setSeleccionada(Number(valor))}
          opciones={mediciones.map((item, indice) => ({
            value: String(indice),
            label:
              (ETIQUETAS_ELECTRICAS[item.tipoElemento] ?? "Elemento") +
              " " +
              (item.elementoId ?? indice + 1),
          }))}
        />
      )}

      <Tarjeta
        title={
          (ETIQUETAS_ELECTRICAS[medicion.tipoElemento] ?? "Elemento") +
          " " +
          (medicion.elementoId ?? "")
        }
      >
        <CamposReporte seccion={SECCION_ELECTRICO} datos={medicion} />
      </Tarjeta>
    </div>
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

function ContenidoTableroComponente({
  tableros = [],
  intervenidoId,
  intervenido,
  medidosIds = [],
}) {
  if (tableros.length === 0) {
    return (
      <Tarjeta>
        <p className="py-6 text-center text-sm text-slate-500">
          {intervenido
            ? `Tablero intervenido: ${intervenido}`
            : "Este equipo no tiene tableros registrados."}
        </p>
      </Tarjeta>
    );
  }

  return (
    <div className="grid gap-3">
      {tableros.map((tablero) => {
        const esIntervenido =
          medidosIds.includes(tablero.id) || Number(intervenidoId) === Number(tablero.id);

        return (
          <Tarjeta
            key={tablero.id}
            className={esIntervenido ? "ring-2 ring-verde-oscuro/30" : ""}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900">
                  {tablero.nombre || `Tablero ${tablero.id}`}
                </p>
                <p className="text-[11px] font-semibold text-slate-500">
                  {tablero.tipo || "Sin tipo"} · {tablero.ubicacion || "Sin ubicación"}
                </p>
              </div>

              {esIntervenido && (
                <span className="shrink-0 rounded-full bg-verde-claro px-2 py-0.5 text-[10px] font-bold text-verde-oscuro">
                  Intervenido
                </span>
              )}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <CampoDato label="Estado">{tablero.estado || "—"}</CampoDato>
              <CampoDato label="Fecha de registro">{tablero.fechaRegistro || "—"}</CampoDato>
            </div>

            {tablero.observaciones && (
              <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                {tablero.observaciones}
              </p>
            )}
          </Tarjeta>
        );
      })}
    </div>
  );
}

function ContenidoCierre({ reporte }) {
  return (
    <Tarjeta>
      <p className="text-[10px] font-bold tracking-wider text-slate-400">
        Observaciones
      </p>
      <p className="mt-2 rounded-xl bg-verde-claro/60 p-4 text-sm leading-relaxed text-slate-700">
        {reporte.observaciones || "Sin observaciones registradas."}
      </p>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-slate-300 p-4">
        <FiFileText size={18} className="shrink-0 text-slate-400" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-wider text-slate-400">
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
