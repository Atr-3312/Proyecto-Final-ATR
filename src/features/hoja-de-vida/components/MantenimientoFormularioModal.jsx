import { useId, useState } from "react";
import {
  FiActivity,
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiCloudSnow,
  FiCpu,
  FiFileText,
  FiZap,
} from "react-icons/fi";
import {
  ESTADOS_REPORTE,
  SECCIONES_COMPRESOR,
  SECCIONES_REPORTE,
  SERVICIOS_MANTENIMIENTO,
  TECNICOS_MANTENIMIENTO,
} from "../services/hojaDeVidaService";
import { Boton, Modal } from "@/shared/components";
import PasosFormularioComponent from "./PasosFormularioComponent";
import CampoAreaTexto from "./form/CampoAreaTexto";
import CampoBooleanoForm from "./form/CampoBooleanoForm";
import CampoSeleccion from "./form/CampoSeleccion";
import CampoTexto from "./form/CampoTexto";

const PASOS = [
  { key: "datos", label: "Datos del servicio", icon: FiCalendar },
  { key: "presiones", label: "Presiones", icon: FiActivity },
  { key: "operacion", label: "Operación", icon: FiZap },
  { key: "evaporador", label: "Evaporador", icon: FiCloudSnow },
  { key: "tablero", label: "Tablero", icon: FiCpu },
  { key: "cierre", label: "Cierre", icon: FiFileText },
];

const OPCIONES_ESTADO = ESTADOS_REPORTE.map((estado) => ({ value: estado, label: estado }));
const OPCIONES_TECNICO = TECNICOS_MANTENIMIENTO.map((tecnico) => ({
  value: String(tecnico.id),
  label: tecnico.nombre,
}));
const OPCIONES_SERVICIO = SERVICIOS_MANTENIMIENTO.map((servicio) => ({
  value: String(servicio.id),
  label: servicio.nombre,
}));

// Medidas que se capturan en tres inputs y se guardan como un solo texto en el
// reporte (por ejemplo "381/380/382 V").
const CAMPOS_DIVIDIDOS = {
  operacion: {
    voltajeRsRtSt: {
      etiqueta: "Voltaje",
      sufijo: "V",
      partes: [
        { key: "voltajeRs", label: "R-S" },
        { key: "voltajeRt", label: "R-T" },
        { key: "voltajeSt", label: "S-T" },
      ],
    },
    amperajeIrIsIt: {
      etiqueta: "Amperaje",
      sufijo: "A",
      partes: [
        { key: "amperajeIr", label: "I-R" },
        { key: "amperajeIs", label: "I-S" },
        { key: "amperajeIt", label: "I-T" },
      ],
    },
  },
};

function hoyISO() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

function crearSeccionInicial(seccionKey) {
  const seccion = SECCIONES_REPORTE.find((item) => item.key === seccionKey);
  if (!seccion) return {};

  return seccion.campos.reduce((valores, campo) => {
    const dividido = CAMPOS_DIVIDIDOS[seccionKey]?.[campo.key];

    if (dividido) {
      dividido.partes.forEach((parte) => {
        valores[parte.key] = "";
      });
      return valores;
    }

    valores[campo.key] = campo.tipo === "booleano" ? true : "";
    return valores;
  }, {});
}

function crearMedicionInicial() {
  return SECCIONES_COMPRESOR.reduce((acc, seccion) => {
    acc[seccion.key] = crearSeccionInicial(seccion.key);
    return acc;
  }, {});
}

function crearMedicionEvaporadorInicial() {
  return { evaporador: crearSeccionInicial("evaporador") };
}

function crearFormularioInicial(equipo) {
  const compresores = equipo?.compresores ?? [];
  const compresoresIds = compresores.map((compresor) => String(compresor.id));
  const mediciones = compresoresIds.reduce((acc, compresorId) => {
    acc[compresorId] = crearMedicionInicial();
    return acc;
  }, {});

  const evaporadores = equipo?.evaporadores ?? [];
  const evaporadoresIds = evaporadores.map((evaporador) => String(evaporador.id));
  const medicionesEvaporadores = evaporadoresIds.reduce((acc, evaporadorId) => {
    acc[evaporadorId] = crearMedicionEvaporadorInicial();
    return acc;
  }, {});

  return {
    fechaEjecucion: hoyISO(),
    tecnicoId: "",
    compresoresIds,
    mediciones,
    evaporadoresIds,
    medicionesEvaporadores,
    servicioId: String(SERVICIOS_MANTENIMIENTO[0].id),
    estado: ESTADOS_REPORTE[0],
    observacionesAgenda: "",
    observaciones: "",
    evidenciaUrl: "",
  };
}

// Valida solo el paso actual: datos, medidas numéricas o cierre.
function validarPaso(clave, form, compresores = [], evaporadores = []) {
  const errores = {};

  if (clave === "datos") {
    if (!form.fechaEjecucion) errores.fechaEjecucion = "Selecciona la fecha de ejecución.";
    if (!form.tecnicoId) errores.tecnicoId = "Selecciona el técnico responsable.";
    if (!form.servicioId) errores.servicioId = "Selecciona el servicio realizado.";
    if (compresores.length > 0 && (form.compresoresIds ?? []).length === 0) {
      errores.compresoresIds = "Selecciona al menos un compresor medido.";
    }
    if (evaporadores.length > 0 && (form.evaporadoresIds ?? []).length === 0) {
      errores.evaporadoresIds = "Selecciona al menos un evaporador medido.";
    }
    return errores;
  }

  if (clave === "cierre") {
    const observaciones = form.observaciones.trim();

    if (!observaciones) errores.observaciones = "Describe el trabajo realizado.";
    else if (observaciones.length < 20) errores.observaciones = "Usa al menos 20 caracteres.";
    return errores;
  }

  // Los chequeos del evaporador son booleanos y un texto libre: sin rangos numéricos.
  if (clave === "evaporador") return errores;

  const seccion = SECCIONES_REPORTE.find((item) => item.key === clave);
  if (!seccion) return errores;

  const compresoresSeleccionados = (form.compresoresIds ?? []).map(String);

  compresoresSeleccionados.forEach((compresorId) => {
    const medicion = form.mediciones?.[compresorId] ?? {};

    seccion.campos.forEach((campo) => {
      if (campo.tipo === "booleano" || !campo.sufijo) return;

      const valor = medicion[clave]?.[campo.key];
      if (valor === "" || valor === null || valor === undefined) return;

      const numero = Number(valor);
      const llave = `mediciones-${compresorId}-${clave}-${campo.key}`;

      if (!Number.isFinite(numero)) errores[llave] = "Usa un valor numérico.";
      else if (numero < 0) errores[llave] = "No puede ser negativo.";
    });

    // Grupos de tres medidas (voltaje y amperaje): las tres o ninguna.
    Object.values(CAMPOS_DIVIDIDOS[clave] ?? {}).forEach((campoDividido) => {
      const valores = campoDividido.partes.map((parte) =>
        String(medicion[clave]?.[parte.key] ?? "").trim(),
      );
      const llenas = valores.filter((valor) => valor !== "");

      if (llenas.length === 0) return;

      if (llenas.length < valores.length) {
        errores[`mediciones-${compresorId}-${clave}-${campoDividido.partes[0].key}`] =
          "Completa las tres medidas o deja el grupo vacío.";
        return;
      }

      valores.forEach((valor, posicion) => {
        const llave = `mediciones-${compresorId}-${clave}-${campoDividido.partes[posicion].key}`;
        const numero = Number(valor);

        if (!Number.isFinite(numero)) errores[llave] = "Usa un valor numérico.";
        else if (numero < 0) errores[llave] = "No puede ser negativo.";
      });
    });
  });

  return errores;
}

export default function MantenimientoFormularioModal({
  equipo,
  onClose,
  onRegistrar,
  onNotify,
}) {
  const [form, setForm] = useState(() => crearFormularioInicial(equipo));
  const [indice, setIndice] = useState(0);
  const [errores, setErrores] = useState({});
  const formId = useId();

  const compresores = equipo.compresores ?? [];
  const compresoresSeleccionados = compresores.filter((compresor) =>
    (form.compresoresIds ?? []).includes(String(compresor.id)),
  );

  const evaporadores = equipo.evaporadores ?? [];
  const evaporadoresSeleccionados = evaporadores.filter((evaporador) =>
    (form.evaporadoresIds ?? []).includes(String(evaporador.id)),
  );

  const parte = PASOS[indice];
  const total = PASOS.length;
  const esUltimo = indice === total - 1;

  const setCampo = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setErrores((prev) => {
      if (!prev[campo]) return prev;
      const copia = { ...prev };
      delete copia[campo];
      return copia;
    });
  };

  const setSeccion = (compresorId, seccion, campo, valor) => {
    const llave = `mediciones-${compresorId}-${seccion}-${campo}`;

    setForm((prev) => ({
      ...prev,
      mediciones: {
        ...prev.mediciones,
        [compresorId]: {
          ...prev.mediciones[compresorId],
          [seccion]: {
            ...prev.mediciones[compresorId]?.[seccion],
            [campo]: valor,
          },
        },
      },
    }));

    setErrores((prev) => {
      if (!prev[llave]) return prev;
      const copia = { ...prev };
      delete copia[llave];
      return copia;
    });
  };

  const toggleCompresor = (compresorId) => {
    setForm((prev) => {
      const activos = prev.compresoresIds ?? [];
      const compresoresIds = activos.includes(compresorId)
        ? activos.filter((id) => id !== compresorId)
        : [...activos, compresorId];

      return { ...prev, compresoresIds };
    });

    setErrores((prev) => {
      if (!prev.compresoresIds) return prev;
      const copia = { ...prev };
      delete copia.compresoresIds;
      return copia;
    });
  };

  const setSeccionEvaporador = (evaporadorId, campo, valor) => {
    const llave = `evaporadores-${evaporadorId}-${campo}`;

    setForm((prev) => ({
      ...prev,
      medicionesEvaporadores: {
        ...prev.medicionesEvaporadores,
        [evaporadorId]: {
          ...prev.medicionesEvaporadores?.[evaporadorId],
          evaporador: {
            ...prev.medicionesEvaporadores?.[evaporadorId]?.evaporador,
            [campo]: valor,
          },
        },
      },
    }));

    setErrores((prev) => {
      if (!prev[llave]) return prev;
      const copia = { ...prev };
      delete copia[llave];
      return copia;
    });
  };

  const toggleEvaporador = (evaporadorId) => {
    setForm((prev) => {
      const activos = prev.evaporadoresIds ?? [];
      const evaporadoresIds = activos.includes(evaporadorId)
        ? activos.filter((id) => id !== evaporadorId)
        : [...activos, evaporadorId];

      return { ...prev, evaporadoresIds };
    });

    setErrores((prev) => {
      if (!prev.evaporadoresIds) return prev;
      const copia = { ...prev };
      delete copia.evaporadoresIds;
      return copia;
    });
  };

  const irA = (posicion) => {
    setIndice(Math.min(Math.max(posicion, 0), total - 1));
    setErrores({});
  };

  const siguiente = () => {
    const encontrados = validarPaso(parte.key, form, compresores, evaporadores);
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
      (paso) => Object.keys(validarPaso(paso.key, form, compresores, evaporadores)).length > 0,
    );

    if (invalido >= 0) {
      setIndice(invalido);
      setErrores(validarPaso(PASOS[invalido].key, form, compresores, evaporadores));
      return;
    }

    const mediciones = Object.entries(form.mediciones ?? {}).reduce(
      (acc, [compresorId, medicion]) => {
        acc[compresorId] = SECCIONES_COMPRESOR.reduce((secciones, seccion) => {
          secciones[seccion.key] = seccion.campos.reduce((valores, campo) => {
            const dividido = CAMPOS_DIVIDIDOS[seccion.key]?.[campo.key];

            if (dividido) {
              const partes = dividido.partes.map((parte) =>
                String(medicion[seccion.key]?.[parte.key] ?? "").trim(),
              );

              valores[campo.key] = partes.every((valor) => valor === "")
                ? ""
                : `${partes.join("/")} ${dividido.sufijo}`;
              return valores;
            }

            valores[campo.key] = medicion[seccion.key]?.[campo.key];
            return valores;
          }, {});

          return secciones;
        }, {});

        return acc;
      },
      {},
    );

    const medicionesEvaporadores = Object.entries(
      form.medicionesEvaporadores ?? {},
    ).reduce((acc, [evaporadorId, medicion]) => {
      acc[evaporadorId] = { evaporador: { ...medicion.evaporador } };
      return acc;
    }, {});

    const datos = {
      fechaEjecucion: form.fechaEjecucion,
      tecnicoId: Number(form.tecnicoId),
      compresoresIds: form.compresoresIds,
      mediciones,
      evaporadoresIds: form.evaporadoresIds,
      medicionesEvaporadores,
      servicioId: Number(form.servicioId),
      estado: form.estado,
      observaciones: form.observaciones,
      evidenciaUrl: form.evidenciaUrl,
      observacionesAgenda: form.observacionesAgenda,
    };

    const nuevo = onRegistrar(equipo, datos);
    onNotify(
      nuevo
        ? `Reporte técnico #${nuevo.id} registrado para ${equipo.nombre}.`
        : "No fue posible registrar el mantenimiento.",
    );
    onClose();
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="3xl"
      title="Registrar mantenimiento"
      description={`${equipo.nombre} · ${equipo.id}`}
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
                Registrar reporte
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
      <PasosFormularioComponent pasos={PASOS} indice={indice} onIr={irA} />

      <form id={formId} onSubmit={enviar} className="mt-5 space-y-5">
        {parte.key === "datos" && (
          <>
            <div className="rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-inset ring-slate-200/70">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Equipo intervenido
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">{equipo.nombre}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                {equipo.id} · {equipo.asignacion.empresa} · {equipo.asignacion.planta}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoTexto id="fecha-ejecucion" label="Fecha de ejecución" type="date" requerido value={form.fechaEjecucion} onChange={(v) => setCampo("fechaEjecucion", v)} error={errores.fechaEjecucion} />
              <CampoSeleccion id="estado-reporte" label="Estado del reporte" value={form.estado} onChange={(v) => setCampo("estado", v)} opciones={OPCIONES_ESTADO} />
              <CampoSeleccion id="tecnico" label="Técnico responsable" requerido value={form.tecnicoId} onChange={(v) => setCampo("tecnicoId", v)} opciones={OPCIONES_TECNICO} error={errores.tecnicoId} />
              <CampoSeleccion id="servicio" label="Servicio realizado" requerido value={form.servicioId} onChange={(v) => setCampo("servicioId", v)} opciones={OPCIONES_SERVICIO} error={errores.servicioId} />
            </div>

            <SelectorComponentes
              titulo="Compresores medidos"
              singular="Compresor"
              componentes={compresores}
              seleccionados={form.compresoresIds ?? []}
              onToggle={toggleCompresor}
              error={errores.compresoresIds}
            />

            <SelectorComponentes
              titulo="Evaporadores medidos"
              singular="Evaporador"
              componentes={evaporadores}
              seleccionados={form.evaporadoresIds ?? []}
              onToggle={toggleEvaporador}
              error={errores.evaporadoresIds}
            />

            <CampoAreaTexto id="observaciones-agenda" label="Observaciones de la visita (opcional)" rows={2} value={form.observacionesAgenda} onChange={(v) => setCampo("observacionesAgenda", v)} placeholder="Condiciones de acceso, horario, hallazgos previos…" />
          </>
        )}

        {parte.key !== "datos" && parte.key !== "cierre" && (
          <div className="space-y-4">
            {parte.key === "evaporador" ? (
              <>
                {evaporadoresSeleccionados.length === 0 && (
                  <p className="rounded-xl bg-amber-50 p-3 text-xs font-semibold text-amber-700">
                    {evaporadores.length === 0
                      ? "El equipo no tiene evaporadores registrados."
                      : "Selecciona al menos un evaporador en el paso “Datos del servicio”."}
                  </p>
                )}

                {evaporadoresSeleccionados.map((evaporador) => (
                  <div key={evaporador.id} className="rounded-xl border border-slate-200 p-3">
                    <p className="mb-3 text-[11px] font-bold text-slate-700">
                      Evaporador {evaporador.id} · {evaporador.marca} {evaporador.modelo}
                      <span className="ml-2 font-normal text-slate-500">
                        {evaporador.numeroSerie}
                      </span>
                    </p>

                    <CamposSeccion
                      prefijo={`evaporadores-${evaporador.id}`}
                      seccionKey="evaporador"
                      medicion={form.medicionesEvaporadores?.[String(evaporador.id)]}
                      errores={errores}
                      onSeccion={(_seccion, campo, valor) =>
                        setSeccionEvaporador(String(evaporador.id), campo, valor)
                      }
                    />
                  </div>
                ))}
              </>
            ) : (
              <>
                {compresoresSeleccionados.length === 0 && (
                  <p className="rounded-xl bg-amber-50 p-3 text-xs font-semibold text-amber-700">
                    Selecciona al menos un compresor en el paso “Datos del servicio”.
                  </p>
                )}

                {compresoresSeleccionados.map((compresor) => (
                  <div key={compresor.id} className="rounded-xl border border-slate-200 p-3">
                    <p className="mb-3 text-[11px] font-bold text-slate-700">
                      Compresor {compresor.id} · {compresor.marca} {compresor.modelo}
                      <span className="ml-2 font-normal text-slate-500">
                        {compresor.numeroSerie}
                      </span>
                    </p>

                    <CamposSeccion
                      prefijo={`mediciones-${compresor.id}-${parte.key}`}
                      seccionKey={parte.key}
                      medicion={form.mediciones?.[String(compresor.id)]}
                      errores={errores}
                      onSeccion={(seccion, campo, valor) =>
                        setSeccion(String(compresor.id), seccion, campo, valor)
                      }
                    />
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {parte.key === "cierre" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Describe el trabajo realizado y adjunta la evidencia si la tienes. Al registrar, el reporte quedará en el historial del equipo.
            </p>

            <CampoAreaTexto id="observaciones" label="Observaciones y recomendaciones" requerido rows={4} value={form.observaciones} onChange={(v) => setCampo("observaciones", v)} placeholder="Describe el trabajo realizado, hallazgos y recomendaciones para el cliente…" error={errores.observaciones} />

            <CampoTexto id="evidencia" label="Evidencia fotográfica (opcional)" value={form.evidenciaUrl} onChange={(v) => setCampo("evidenciaUrl", v)} placeholder="https://… o evidencias/reporte.jpg" />
          </>
        )}
      </form>
    </Modal>
  );
}

// Selector múltiple de compresores / evaporadores intervenidos.
function SelectorComponentes({ titulo, singular, componentes, seleccionados, onToggle, error }) {
  if (componentes.length === 0) return null;

  return (
    <div>
      <p className="mb-1 text-[11px] font-bold text-slate-700">
        {titulo}{" "}
        <span className="text-rose-500" aria-hidden="true">
          *
        </span>
      </p>

      <div className="grid gap-2 sm:grid-cols-2">
        {componentes.map((componente) => {
          const activo = seleccionados.includes(String(componente.id));

          return (
            <button
              key={componente.id}
              type="button"
              onClick={() => onToggle(String(componente.id))}
              aria-pressed={activo}
              className={`flex items-start gap-2 rounded-xl border p-3 text-left transition-colors ${
                activo
                  ? "border-verde-oscuro/30 bg-verde-claro/60"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                  activo
                    ? "border-verde-oscuro bg-verde-oscuro text-white"
                    : "border-slate-300 text-transparent"
                }`}
              >
                <FiCheck size={11} aria-hidden="true" />
              </span>

              <span className="min-w-0">
                <span className="block text-xs font-bold text-slate-800">
                  {singular} {componente.id} · {componente.marca} {componente.modelo}
                </span>
                <span className="block text-[11px] text-slate-500">
                  {componente.numeroSerie} · {componente.capacidad}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {error && <p className="mt-1 text-[11px] font-semibold text-rose-600">{error}</p>}
    </div>
  );
}

function CamposSeccion({ prefijo, seccionKey, medicion, errores, onSeccion }) {
  const seccion = SECCIONES_REPORTE.find((item) => item.key === seccionKey);
  if (!seccion) return null;

  const valores = medicion?.[seccionKey] ?? {};

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {seccion.campos.map((campo) => {
        const id = `${prefijo}-${campo.key}`;
        const dividido = CAMPOS_DIVIDIDOS[seccionKey]?.[campo.key];

        if (dividido) {
          return (
            <div key={campo.key}>
              <p className="mb-1 text-[11px] font-bold text-slate-700">
                {dividido.etiqueta}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {dividido.partes.map((parte) => (
                  <CampoTexto
                    key={parte.key}
                    id={`${prefijo}-${parte.key}`}
                    label={parte.label}
                    type="number"
                    sufijo={dividido.sufijo}
                    value={valores[parte.key] ?? ""}
                    onChange={(nuevo) => onSeccion(seccionKey, parte.key, nuevo)}
                    placeholder="0"
                    error={errores[`${prefijo}-${parte.key}`]}
                  />
                ))}
              </div>
            </div>
          );
        }

        if (campo.tipo === "booleano") {
          return (
            <CampoBooleanoForm
              key={id}
              id={id}
              label={campo.label}
              value={Boolean(valores[campo.key])}
              onChange={(nuevo) => onSeccion(seccionKey, campo.key, nuevo)}
            />
          );
        }

        return (
          <CampoTexto
            key={id}
            id={id}
            label={campo.label}
            sufijo={campo.sufijo}
            type={campo.sufijo ? "number" : "text"}
            value={valores[campo.key] ?? ""}
            onChange={(nuevo) => onSeccion(seccionKey, campo.key, nuevo)}
            placeholder={campo.sufijo ? "0" : "Sin dato"}
            error={errores[id]}
          />
        );
      })}
    </div>
  );
}
