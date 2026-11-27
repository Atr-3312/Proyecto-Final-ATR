import { useState } from "react";
import {
  FiActivity,
  FiBriefcase,
  FiClock,
  FiCode,
  FiMapPin,
  FiUser,
} from "react-icons/fi";
import { CampoDato, ProgressBar, StatusBadge, Tarjeta } from "@/shared/components";
import TabsPartesComponent from "./TabsPartesComponent";
import CampoSeleccion from "./form/CampoSeleccion";

const PARTES = [
  { key: "especificaciones", label: "Especificaciones", icon: FiCode },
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
}) {
  const [indice, setIndice] = useState(0);

  const parte = PARTES[indice];
  const total = PARTES.length;
  const Icono = parte.icon;
  const { especificaciones, asignacion, salud } = record;

  const irA = (posicion) => setIndice(Math.min(Math.max(posicion, 0), total - 1));

  return (
    <div className="space-y-4">
      <header className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <StatusBadge status={record.estado} dot />
          <p className="text-xs font-semibold text-slate-500">ID: {record.id}</p>
        </div>

        <h2 className="mt-2 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
          {record.nombre}
        </h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
          {record.descripcion}
        </p>
      </header>

      <TabsPartesComponent
        partes={PARTES}
        indice={indice}
        onChange={irA}
        ariaLabel="Partes de la ficha del equipo"
      />

      <div role="tabpanel" aria-label={parte.label} className="space-y-4">
        <div className="flex items-center gap-2">
          <Icono size={16} className="text-verde-oscuro" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900">{parte.label}</h3>
        </div>

        {parte.key === "especificaciones" && (
          <ContenidoEspecificaciones
            especificaciones={especificaciones}
            compresores={record.compresores}
            evaporadores={record.evaporadores}
            notasTecnicas={record.notasTecnicas}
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

function ContenidoEspecificaciones({
  especificaciones,
  compresores = [],
  evaporadores = [],
  notasTecnicas,
}) {
  const listaCompresores =
    compresores.length > 0 ? compresores : [{ id: 1, ...especificaciones }];

  return (
    <Tarjeta>
      <div className="grid gap-5 sm:grid-cols-3">
        <CampoDato label="Marca">{especificaciones.marca}</CampoDato>
        <CampoDato label="Modelo">{especificaciones.modelo}</CampoDato>
        <CampoDato label="Número de serie">{especificaciones.numeroSerie}</CampoDato>
        <CampoDato label="Tipo de gas">{especificaciones.tipoGas}</CampoDato>
        <CampoDato label="Capacidad">{especificaciones.capacidad}</CampoDato>
        <CampoDato label="Voltaje">{especificaciones.voltaje}</CampoDato>
      </div>

      <div className="mt-5 border-t border-slate-200 pt-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Notas técnicas
        </p>
        <p className="mt-2 rounded-xl bg-verde-claro/60 p-4 text-sm leading-relaxed text-slate-700">
          {notasTecnicas}
        </p>
      </div>

      <ListaComponentesEquipo
        titulo="Compresores"
        singular="Compresor"
        componentes={listaCompresores}
      />

      <ListaComponentesEquipo
        titulo="Evaporadores"
        singular="Evaporador"
        componentes={evaporadores}
      />
    </Tarjeta>
  );
}

// Lista de compresores / evaporadores con selector cuando hay más de uno.
function ListaComponentesEquipo({ titulo, singular, componentes }) {
  const [activoId, setActivoId] = useState(componentes[0]?.id ?? null);
  const seleccionado =
    componentes.find((componente) => componente.id === activoId) ?? componentes[0] ?? null;

  return (
    <div className="mt-5 border-t border-slate-200 pt-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {titulo}
        </p>
        <span className="rounded-full bg-verde-claro px-2 py-0.5 text-[10px] font-bold text-verde-oscuro">
          {componentes.length}
        </span>
      </div>

      <div className="mt-3 space-y-2">
        {componentes.length > 1 && (
          <CampoSeleccion
            id={`${singular.toLowerCase()}-ficha`}
            label={`${singular} a ver`}
            value={seleccionado ? String(seleccionado.id) : ""}
            onChange={(valor) => setActivoId(Number(valor))}
            opciones={componentes.map((componente) => ({
              value: String(componente.id),
              label: `${singular} ${componente.id} · ${componente.marca} ${componente.modelo}`,
            }))}
          />
        )}

        {seleccionado ? (
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-800">
                {singular} {seleccionado.id} · {seleccionado.marca} {seleccionado.modelo}
              </p>
              <span className="text-[11px] font-semibold text-slate-500">
                {seleccionado.capacidad || "Sin capacidad"}
              </span>
            </div>

            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
              <span>
                Serie:{" "}
                <strong className="font-semibold text-slate-700">
                  {seleccionado.numeroSerie || "—"}
                </strong>
              </span>
              <span>
                Gas:{" "}
                <strong className="font-semibold text-slate-700">
                  {seleccionado.tipoGas || "—"}
                </strong>
              </span>
            </div>
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-slate-200 p-3 text-xs text-slate-500">
            Sin {titulo.toLowerCase()} registrados.
          </p>
        )}
      </div>
    </div>
  );
}

function ContenidoHistorial({ reportes, onVerReporte, onVerHistorial }) {
  const visibles = reportes.slice(0, 3);

  return (
    <Tarjeta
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
        <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <th scope="col" className="px-1 py-2">Fecha</th>
                <th scope="col" className="px-1 py-2">Servicio</th>
                <th scope="col" className="px-1 py-2">Técnico</th>
                <th scope="col" className="px-1 py-2">Estado</th>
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
                    <p className="text-sm font-semibold text-slate-700">
                      {reporte.fechaEjecucion}
                    </p>
                    <p className="font-mono text-[10px] font-bold text-slate-400">
                      Reporte #{reporte.id}
                    </p>
                  </td>
                  <td className="px-1 py-3 text-sm text-slate-700">{reporte.servicio}</td>
                  <td className="px-1 py-3 text-sm text-slate-700">{reporte.tecnico}</td>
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
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Ubicación
            </p>
            <p className="mt-0.5 text-sm text-slate-700">{asignacion.ubicacion}</p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <FiUser size={16} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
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
