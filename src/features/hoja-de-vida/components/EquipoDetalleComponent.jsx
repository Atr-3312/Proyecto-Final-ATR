import { useState } from "react";
import {
  FiActivity,
  FiBriefcase,
  FiClock,
  FiCode,
  FiLayers,
  FiMapPin,
  FiUser,
} from "react-icons/fi";
import { CampoDato, ProgressBar, StatusBadge, Tarjeta } from "@/shared/components";
import TabsPartesComponent from "./TabsPartesComponent";
import CampoSeleccion from "./form/CampoSeleccion";
import EstadoEquipoSelect from "./EstadoEquipoSelect";

const PARTES = [
  { key: "especificaciones", label: "Especificaciones", icon: FiCode },
  { key: "componentes", label: "Componentes", icon: FiLayers },
  { key: "historial", label: "Historial", icon: FiClock },
  { key: "asignacion", label: "Asignación", icon: FiBriefcase },
  { key: "salud", label: "Salud", icon: FiActivity },
];

// Ficha del equipo por partes (pestañas), usada dentro de EquipoFichaModal.
export default function EquipoDetalleComponent({
  record,
  reportes,
  onVerReporte,
  onVerHistorial,
  onCambiarEstado,
  estados,
}) {
  const [indice, setIndice] = useState(0);

  const parte = PARTES[indice];
  const total = PARTES.length;
  const Icono = parte.icon;
  const { especificaciones, asignacion, salud } = record;

  const irA = (posicion) => setIndice(Math.min(Math.max(posicion, 0), total - 1));

  return (
    <div className="space-y-3">
      <header className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <EstadoEquipoSelect
            value={record.estado}
            onChange={onCambiarEstado}
            estados={estados}
            ariaLabel={`Cambiar estado de ${record.nombre}`}
          />
          <p className="text-xs font-semibold text-slate-500">ID: {record.id}</p>
        </div>

        <h2 className="mt-1 text-lg font-black tracking-tight text-slate-900 sm:text-xl">
          {record.nombre}
        </h2>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
          {record.descripcion}
        </p>
      </header>

      <TabsPartesComponent
        partes={PARTES}
        indice={indice}
        onChange={irA}
        ariaLabel="Partes de la ficha del equipo"
      />

      <div role="tabpanel" aria-label={parte.label} className="space-y-2">
        <div className="flex items-center gap-2">
          <Icono size={16} className="text-verde-oscuro" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900">{parte.label}</h3>
        </div>

        {parte.key === "especificaciones" && (
          <ContenidoEspecificaciones
            especificaciones={especificaciones}
            notasTecnicas={record.notasTecnicas}
          />
        )}
        {parte.key === "componentes" && (
          <ContenidoComponentes
            compresores={record.compresores}
            evaporadores={record.evaporadores}
            condensadores={record.condensadores}
            valvulas={record.valvulas}
            tableros={record.tableros}
          />
        )}
        {parte.key === "historial" && (
          <ContenidoHistorial
            reportes={reportes}
            onVerReporte={onVerReporte}
            onVerHistorial={onVerHistorial}
          />
        )}
        {parte.key === "asignacion" && <ContenidoAsignacion asignacion={asignacion} />}
        {parte.key === "salud" && <ContenidoSalud salud={salud} />}
      </div>
    </div>
  );
}

function ContenidoEspecificaciones({ especificaciones, notasTecnicas }) {
  return (
    <Tarjeta bodyClassName="p-3">
      <div className="grid gap-3 sm:grid-cols-4">
        <CampoDato label="Marca">{especificaciones.marca}</CampoDato>
        <CampoDato label="Modelo">{especificaciones.modelo}</CampoDato>
        <CampoDato label="Tipo de equipo">{especificaciones.tipoEquipo || "—"}</CampoDato>
        <CampoDato label="Número de serie">{especificaciones.numeroSerie}</CampoDato>
        <CampoDato label="Tipo de gas">{especificaciones.tipoGas}</CampoDato>
        <CampoDato label="Capacidad">{especificaciones.capacidad}</CampoDato>
        <CampoDato label="Voltaje">{especificaciones.voltaje}</CampoDato>
      </div>

      <div className="mt-3 border-t border-slate-200 pt-3">
        <p className="text-[10px] font-bold tracking-wider text-slate-400">
          Notas técnicas
        </p>
        <p className="mt-1.5 rounded-lg bg-verde-claro/60 p-3 text-xs leading-relaxed text-slate-700">
          {notasTecnicas}
        </p>
      </div>
    </Tarjeta>
  );
}

const FAMILIAS_COMPONENTES = [
  { key: "compresores", label: "Compresores", singular: "Compresor" },
  { key: "evaporadores", label: "Evaporadores", singular: "Evaporador" },
  { key: "condensadores", label: "Condensadores", singular: "Condensador" },
  { key: "valvulas", label: "Válvulas", singular: "Válvula" },
  { key: "tableros", label: "Tableros", singular: "Tablero" },
];

// Pestaña independiente de componentes: un tipo y un elemento a la vez
// para que la ficha quepa completa dentro del modal, sin scroll interno.
function ContenidoComponentes({
  compresores = [],
  evaporadores = [],
  condensadores = [],
  valvulas = [],
  tableros = [],
}) {
  const familias = [
    { ...FAMILIAS_COMPONENTES[0], componentes: compresores },
    { ...FAMILIAS_COMPONENTES[1], componentes: evaporadores },
    { ...FAMILIAS_COMPONENTES[2], componentes: condensadores },
    { ...FAMILIAS_COMPONENTES[3], componentes: valvulas },
    { ...FAMILIAS_COMPONENTES[4], componentes: tableros },
  ];

  const [familiaKey, setFamiliaKey] = useState(familias[0].key);
  const familia = familias.find((item) => item.key === familiaKey) ?? familias[0];
  const [activoId, setActivoId] = useState(familia.componentes[0]?.id ?? null);
  const seleccionado =
    familia.componentes.find(
      (componente) => String(componente.id) === String(activoId),
    ) ??
    familia.componentes[0] ??
    null;

  const cambiarFamilia = (key) => {
    const nueva = familias.find((item) => item.key === key) ?? familias[0];
    setFamiliaKey(nueva.key);
    setActivoId(nueva.componentes[0]?.id ?? null);
  };

  return (
    <Tarjeta bodyClassName="p-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <CampoSeleccion
          id="familia-componente-ficha"
          label="Tipo de componente"
          value={familia.key}
          onChange={cambiarFamilia}
          opciones={familias.map(({ key, label, componentes }) => ({
            value: key,
            label: `${label} (${componentes.length})`,
          }))}
          placeholder="Selecciona un tipo"
        />

        <CampoSeleccion
          id={`componente-${familia.key}-ficha`}
          label={`${familia.singular} a ver`}
          value={seleccionado ? String(seleccionado.id) : ""}
          onChange={(valor) => setActivoId(valor)}
          opciones={familia.componentes.map((componente) => ({
            value: String(componente.id),
            label:
              familia.key === "tableros"
                ? `Tablero ${componente.id} · ${componente.nombre || "Sin nombre"}`
                : `${familia.singular} ${componente.id} · ${
                    [componente.marca, componente.modelo].filter(Boolean).join(" ") ||
                    "Sin marca/modelo"
                  }`,
          }))}
          placeholder={`Sin ${familia.label.toLowerCase()} registrados`}
        />
      </div>

      <div className="mt-3">
        {seleccionado ? (
          <DetalleComponente familia={familia} componente={seleccionado} />
        ) : (
          <p className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500">
            Sin {familia.label.toLowerCase()} registrados para este equipo.
          </p>
        )}
      </div>
    </Tarjeta>
  );
}

function DetalleComponente({ familia, componente }) {
  const esTablero = familia.key === "tableros";
  const titulo = esTablero
    ? componente.nombre || `Tablero ${componente.id}`
    : `${familia.singular} ${componente.id}`;
  const subtitulo = esTablero
    ? [componente.tipo, componente.ubicacion].filter(Boolean).join(" · ") ||
      "Sin tipo ni ubicación"
    : [componente.marca, componente.modelo].filter(Boolean).join(" ") ||
      "Sin marca ni modelo";

  return (
    <div className="rounded-xl border border-slate-200 p-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-900">{titulo}</p>
          <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-500">
            {subtitulo}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-verde-claro px-2 py-0.5 text-[10px] font-bold text-verde-oscuro">
          {esTablero
            ? componente.estado || "Sin estado"
            : componente.capacidad || "Sin capacidad"}
        </span>
      </div>

      {esTablero ? (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <CampoDato label="Tipo">{componente.tipo || "—"}</CampoDato>
            <CampoDato label="Ubicación">{componente.ubicacion || "—"}</CampoDato>
            <CampoDato label="Estado">{componente.estado || "—"}</CampoDato>
            <CampoDato label="Fecha de registro" className="sm:col-span-3">
              {componente.fechaRegistro || "—"}
            </CampoDato>
          </div>

          {componente.observaciones && (
            <p className="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
              {componente.observaciones}
            </p>
          )}
        </>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <CampoDato label="Marca">{componente.marca || "—"}</CampoDato>
          <CampoDato label="Modelo">{componente.modelo || "—"}</CampoDato>
          <CampoDato label="N.º de serie">{componente.numeroSerie || "—"}</CampoDato>
          <CampoDato label="Tipo de gas">{componente.tipoGas || "—"}</CampoDato>
          <CampoDato label="Capacidad">{componente.capacidad || "—"}</CampoDato>

          {familia.key === "valvulas" && (
            <CampoDato label="Tipo de válvula">
              {componente.tipoValvula || "—"}
            </CampoDato>
          )}

          {familia.key === "condensadores" && (
            <>
              <CampoDato label="Tipo de ventilador">
                {componente.tipoVentilador || "—"}
              </CampoDato>
              <CampoDato label="N.º de ventiladores">
                {componente.numeroVentiladores || "—"}
              </CampoDato>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function ContenidoHistorial({ reportes, onVerReporte, onVerHistorial }) {
  const visibles = reportes.slice(0, 3);

  return (
    <Tarjeta
      bodyClassName="p-3"
      description={`${reportes.length} reporte${reportes.length === 1 ? "" : "s"} técnico${
        reportes.length === 1 ? "" : "s"
      }`}
      actions={
        reportes.length > 0 ? (
          <button
            type="button"
            onClick={onVerHistorial}
            className="shrink-0 text-xs font-bold text-verde-oscuro transition-colors hover:text-verde-trans"
          >
            Ver más ({reportes.length})
          </button>
        ) : null
      }
    >
      {reportes.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">
          Aún no hay reportes técnicos para este equipo.
        </p>
      ) : (
        <div>
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] font-bold tracking-wider text-slate-400">
                <th scope="col" className="w-[30%] px-1 py-2">Fecha</th>
                <th scope="col" className="w-[28%] px-1 py-2">Servicio</th>
                <th scope="col" className="w-[25%] px-1 py-2">Técnico</th>
                <th scope="col" className="w-[17%] px-1 py-2">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibles.map((reporte) => (
                <tr
                  key={reporte.id}
                  tabIndex={0}
                  onClick={() => onVerReporte(reporte.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onVerReporte(reporte.id);
                    }
                  }}
                  className="cursor-pointer transition-colors hover:bg-verde-claro/50 focus:bg-verde-claro/50 focus:outline-none"
                >
                  <td className="px-1 py-3">
                    <p className="truncate text-sm font-semibold text-slate-700">
                      {reporte.fechaEjecucion}
                    </p>
                    <p className="truncate font-mono text-[10px] font-bold text-slate-400">
                      Reporte #{reporte.id}
                    </p>
                  </td>
                  <td className="truncate px-1 py-3 text-sm text-slate-700">
                    {reporte.servicio}
                  </td>
                  <td className="truncate px-1 py-3 text-sm text-slate-700">
                    {reporte.tecnico}
                  </td>
                  <td className="px-1 py-3">
                    <StatusBadge status={reporte.estado} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Tarjeta>
  );
}

function ContenidoAsignacion({ asignacion }) {
  return (
    <Tarjeta>
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-verde-claro text-verde-oscuro">
          <FiBriefcase size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-900">{asignacion.empresa}</p>
          <p className="truncate text-xs text-slate-500">{asignacion.planta}</p>
        </div>
      </div>

      <div className="mt-4 space-y-3.5 border-t border-slate-200 pt-4">
        <div className="flex gap-2.5">
          <FiMapPin size={16} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-wider text-slate-400">
              Ubicación
            </p>
            <p className="mt-0.5 text-sm text-slate-700">{asignacion.ubicacion}</p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <FiUser size={16} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-wider text-slate-400">
              Contacto en planta
            </p>
            <p className="mt-0.5 text-sm text-slate-700">{asignacion.contacto.nombre}</p>
            <a
              href={`tel:${asignacion.contacto.telefono.replace(/\s+/g, "")}`}
              className="text-xs font-semibold text-verde-oscuro transition-colors hover:text-verde-trans hover:underline"
            >
              {asignacion.contacto.telefono}
            </a>
          </div>
        </div>
      </div>
    </Tarjeta>
  );
}

function ContenidoSalud({ salud }) {
  const toneVida = salud.vidaUtil >= 50 ? "verde" : "rose";
  const vencido = salud.proximoMantenimiento.etiqueta === "Vencido";
  const toneProximo = vencido
    ? "rose"
    : salud.proximoMantenimiento.porcentaje >= 60
      ? "amber"
      : "verde";

  return (
    <Tarjeta>
      <div className="space-y-4">
        <ProgressBar
          label="Vida útil estimada"
          value={salud.vidaUtil}
          tone={toneVida}
          hint={`${salud.vidaUtil}%`}
        />
        <ProgressBar
          label="Próximo mantenimiento"
          value={salud.proximoMantenimiento.porcentaje}
          tone={toneProximo}
          hint={salud.proximoMantenimiento.etiqueta}
        />
      </div>

      <p className="mt-4 rounded-xl bg-verde-claro/60 p-4 text-xs leading-relaxed text-slate-700">
        {salud.observacion}
      </p>
    </Tarjeta>
  );
}
