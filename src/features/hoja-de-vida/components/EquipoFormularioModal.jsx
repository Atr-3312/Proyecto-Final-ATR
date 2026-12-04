import { useId, useState } from "react";
import {
  FiActivity,
  FiArrowLeft,
  FiArrowRight,
  FiBriefcase,
  FiPlus,
  FiSliders,
  FiTag,
  FiTrash2,
} from "react-icons/fi";
import {
  ESTADOS_EQUIPO,
  ESTADOS_PROXIMO_MANTENIMIENTO,
  TIPOS_EQUIPO,
} from "../services/hojaDeVidaService";
import { Boton, Modal } from "@/shared/components";
import PasosFormularioComponent from "./PasosFormularioComponent";
import CampoAreaTexto from "./form/CampoAreaTexto";
import CampoSeleccion from "./form/CampoSeleccion";
import CampoTexto from "./form/CampoTexto";

const FORMATO_ID = /^ART-\d{4}-\d{4}$/;

const PASOS = [
  { key: "identificacion", label: "Identificación", icon: FiTag },
  { key: "especificaciones", label: "Especificaciones", icon: FiSliders },
  { key: "asignacion", label: "Asignación", icon: FiBriefcase },
  { key: "salud", label: "Salud inicial", icon: FiActivity },
];

const CAMPOS_REQUERIDOS = {
  especificaciones: ["marca", "modelo", "numeroSerie", "tipoGas", "capacidad", "voltaje"],
  asignacion: ["empresa", "planta", "ubicacion", "contactoNombre", "contactoTelefono"],
  salud: ["observacionSalud"],
};

const OPCIONES_ETIQUETA = ESTADOS_PROXIMO_MANTENIMIENTO.map((etiqueta) => ({
  value: etiqueta,
  label: etiqueta,
}));

function crearCompresorInicial() {
  return {
    marca: "",
    modelo: "",
    numeroSerie: "",
    capacidad: "",
    tipoGas: "",
  };
}

function crearEvaporadorInicial() {
  return {
    marca: "",
    modelo: "",
    numeroSerie: "",
    capacidad: "",
    tipoGas: "",
  };
}

function crearCondensadorInicial() {
  return {
    marca: "",
    modelo: "",
    numeroSerie: "",
    capacidad: "",
    tipoGas: "",
    tipoVentilador: "",
    numeroVentiladores: "",
  };
}

function crearValvulaInicial() {
  return {
    tipoValvula: "",
    marca: "",
    modelo: "",
    numeroSerie: "",
    capacidad: "",
    tipoGas: "",
  };
}

function crearTableroInicial() {
  return {
    nombre: "",
    tipo: "",
    ubicacion: "",
    estado: "Operativo",
    fechaRegistro: "",
    observaciones: "",
  };
}

function crearFormularioInicial() {
  return {
    id: "",
    nombre: "",
    descripcion: "",
    estado: ESTADOS_EQUIPO[0],
    tipoEquipo: "",
    marca: "",
    modelo: "",
    numeroSerie: "",
    tipoGas: "",
    capacidad: "",
    voltaje: "",
    compresores: [crearCompresorInicial()],
    evaporadores: [crearEvaporadorInicial()],
    condensadores: [crearCondensadorInicial()],
    valvulas: [crearValvulaInicial()],
    tableros: [crearTableroInicial()],
    notasTecnicas: "",
    empresa: "",
    planta: "",
    ubicacion: "",
    contactoNombre: "",
    contactoTelefono: "",
    vidaUtil: "100",
    proximoMantenimientoPorcentaje: "100",
    etiquetaProximoMantenimiento: ESTADOS_PROXIMO_MANTENIMIENTO[0],
    observacionSalud: "",
  };
}

function normalizarListaFormulario(lista, crearInicial) {
  if (!Array.isArray(lista) || lista.length === 0) return [];
  return lista.map((item) => ({ ...crearInicial(), ...item }));
}

function formularioDesdeEquipo(equipo) {
  const inicial = crearFormularioInicial();
  const especificaciones = equipo.especificaciones ?? {};
  const asignacion = equipo.asignacion ?? {};
  const salud = equipo.salud ?? {};
  const etiqueta = salud.proximoMantenimiento?.etiqueta;

  return {
    ...inicial,
    id: equipo.id ?? "",
    nombre: equipo.nombre ?? "",
    descripcion: equipo.descripcion ?? "",
    estado: equipo.estado ?? ESTADOS_EQUIPO[0],
    tipoEquipo: especificaciones.tipoEquipo ?? "",
    marca: especificaciones.marca ?? "",
    modelo: especificaciones.modelo ?? "",
    numeroSerie: especificaciones.numeroSerie ?? "",
    tipoGas: especificaciones.tipoGas ?? "",
    capacidad: especificaciones.capacidad ?? "",
    voltaje: especificaciones.voltaje ?? "",
    compresores: normalizarListaFormulario(equipo.compresores, crearCompresorInicial),
    evaporadores: normalizarListaFormulario(equipo.evaporadores, crearEvaporadorInicial),
    condensadores: normalizarListaFormulario(equipo.condensadores, crearCondensadorInicial),
    valvulas: normalizarListaFormulario(equipo.valvulas, crearValvulaInicial),
    tableros: normalizarListaFormulario(equipo.tableros, crearTableroInicial),
    notasTecnicas: equipo.notasTecnicas ?? "",
    empresa: asignacion.empresa ?? "",
    planta: asignacion.planta ?? "",
    ubicacion: asignacion.ubicacion ?? "",
    contactoNombre: asignacion.contacto?.nombre ?? "",
    contactoTelefono: asignacion.contacto?.telefono ?? "",
    vidaUtil: String(salud.vidaUtil ?? 100),
    proximoMantenimientoPorcentaje: String(
      salud.proximoMantenimiento?.porcentaje ?? 100,
    ),
    etiquetaProximoMantenimiento: ESTADOS_PROXIMO_MANTENIMIENTO.includes(etiqueta)
      ? etiqueta
      : ESTADOS_PROXIMO_MANTENIMIENTO[0],
    observacionSalud: salud.observacion ?? "",
  };
}

// Valida solo el paso actual (o el paso indicado).
function validarPaso(clave, form, idsExistentes, esEdicion = false) {
  const errores = {};

  if (clave === "identificacion") {
    const id = form.id.trim().toUpperCase();

    if (!id) errores.id = "Escribe el código del equipo.";
    else if (!FORMATO_ID.test(id)) errores.id = "Usa el formato ART-AAAA-0000.";
    else if (idsExistentes.some((existente) => existente.toUpperCase() === id)) {
      errores.id = "Ya existe un equipo con ese código.";
    }

    if (!form.nombre.trim()) errores.nombre = "Este campo es obligatorio.";
  }

  (CAMPOS_REQUERIDOS[clave] ?? []).forEach((campo) => {
    if (!String(form[campo] ?? "").trim()) errores[campo] = "Este campo es obligatorio.";
  });

  if (clave === "salud") {
    [
      ["vidaUtil", "la vida útil"],
      ["proximoMantenimientoPorcentaje", "el avance del mantenimiento"],
    ].forEach(([campo, etiqueta]) => {
      const texto = String(form[campo] ?? "").trim();
      const numero = Number(texto);

      if (texto === "") errores[campo] = `Indica ${etiqueta} (0-100).`;
      else if (!Number.isFinite(numero)) errores[campo] = "Usa un valor numérico.";
      else if (numero < 0 || numero > 100) errores[campo] = "El valor debe estar entre 0 y 100.";
    });
  }

  if (clave === "especificaciones") {
    validarComponentes(form.compresores ?? [], "compresores", errores, "compresor", esEdicion);
    validarComponentes(form.evaporadores ?? [], "evaporadores", errores, "evaporador", esEdicion);
    validarComponentes(form.condensadores ?? [], "condensadores", errores, "condensador", esEdicion);
    validarComponentes(form.valvulas ?? [], "valvulas", errores, "válvula", esEdicion);
    validarTableros(form.tableros ?? [], errores, esEdicion);
  }

  return errores;
}

// Valida la placa de cada compresor/evaporador (al menos uno y campos completos).
function validarComponentes(componentes, prefijo, errores, etiqueta, esEdicion = false) {
  if (componentes.length === 0) {
    if (!esEdicion) errores[prefijo] = `Agrega al menos un ${etiqueta}.`;
    return;
  }

  componentes.forEach((componente, indice) => {
    ["marca", "modelo", "numeroSerie", "capacidad"].forEach((campo) => {
      if (!String(componente[campo] ?? "").trim()) {
        errores[`${prefijo}-${indice}-${campo}`] = "Este campo es obligatorio.";
      }
    });

    if (!String(componente.tipoGas ?? "").trim()) {
      errores[`${prefijo}-${indice}-tipoGas`] = "Indica el gas refrigerante.";
    }
  });
}

// Lista repetible de tableros del formulario de alta.
function validarTableros(tableros, errores, esEdicion = false) {
  if (tableros.length === 0) {
    if (!esEdicion) errores.tableros = "Agrega al menos un tablero.";
    return;
  }

  tableros.forEach((tablero, indice) => {
    if (!String(tablero.nombre ?? "").trim()) {
      errores[`tableros-${indice}-nombre`] = "Indica el nombre o identificador.";
    }
  });
}

// Lista repetible de compresores / evaporadores del formulario de alta.
function ListaComponentesFormulario({
  titulo,
  singular,
  plural,
  componentes,
  errores,
  onAgregar,
  onQuitar,
  onCambiar,
}) {
  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold text-slate-700">{titulo}</p>
          <p className="text-[11px] text-slate-500">Registra la placa de cada {singular}.</p>
        </div>
        <Boton variant="secundario" type="button" onClick={onAgregar}>
          <FiPlus className="mr-2" aria-hidden="true" />
          Agregar {singular}
        </Boton>
      </div>

      {errores[plural] && (
        <p className="text-[11px] font-semibold text-rose-600">{errores[plural]}</p>
      )}

      {componentes.map((componente, indice) => (
        <div key={indice} className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold text-slate-700">
              {singular[0].toUpperCase() + singular.slice(1)} {indice + 1}
            </p>

            {componentes.length > 1 && (
              <button
                type="button"
                onClick={() => onQuitar(indice)}
                aria-label={`Quitar ${singular} ${indice + 1}`}
                className="rounded-lg p-1.5 text-rose-600 transition-colors hover:bg-rose-50"
              >
                <FiTrash2 size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <CampoTexto
              id={`${plural}-${indice}-marca`}
              label="Marca"
              requerido
              value={componente.marca}
              onChange={(valor) => onCambiar(indice, "marca", valor)}
              placeholder={singular === "compresor" ? "Bitzer" : "Bohn"}
              error={errores[`${plural}-${indice}-marca`]}
            />
            <CampoTexto
              id={`${plural}-${indice}-modelo`}
              label="Modelo"
              requerido
              value={componente.modelo}
              onChange={(valor) => onCambiar(indice, "modelo", valor)}
              placeholder={singular === "compresor" ? "4FC-3.2Y" : "ADT-104"}
              error={errores[`${plural}-${indice}-modelo`]}
            />
            <CampoTexto
              id={`${plural}-${indice}-serie`}
              label="N.º de serie"
              requerido
              value={componente.numeroSerie}
              onChange={(valor) => onCambiar(indice, "numeroSerie", valor)}
              placeholder={singular === "compresor" ? "BZ5521087-1" : "BHADT-104"}
              error={errores[`${plural}-${indice}-numeroSerie`]}
            />
            <CampoTexto
              id={`${plural}-${indice}-capacidad`}
              label="Capacidad"
              requerido
              value={componente.capacidad}
              onChange={(valor) => onCambiar(indice, "capacidad", valor)}
              placeholder="5 HP"
              error={errores[`${plural}-${indice}-capacidad`]}
            />
            <CampoTexto
              id={`${plural}-${indice}-gas`}
              label="Gas refrigerante"
              requerido
              value={componente.tipoGas}
              onChange={(valor) => onCambiar(indice, "tipoGas", valor)}
              placeholder="R-449A"
              error={errores[`${plural}-${indice}-tipoGas`]}
            />
            {singular === "condensador" && (
              <>
                <CampoTexto
                  id={`${plural}-${indice}-tipo-ventilador`}
                  label="Tipo de ventilador"
                  value={componente.tipoVentilador}
                  onChange={(valor) => onCambiar(indice, "tipoVentilador", valor)}
                  placeholder="Axial"
                />
                <CampoTexto
                  id={`${plural}-${indice}-numero-ventiladores`}
                  label="Número de ventiladores"
                  type="number"
                  value={componente.numeroVentiladores}
                  onChange={(valor) => onCambiar(indice, "numeroVentiladores", valor)}
                  placeholder="2"
                />
              </>
            )}
            {singular === "valvula" && (
              <CampoTexto
                id={`${plural}-${indice}-tipo-valvula`}
                label="Tipo de válvula"
                value={componente.tipoValvula}
                onChange={(valor) => onCambiar(indice, "tipoValvula", valor)}
                placeholder="Expansión termostática"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function ListaTablerosFormulario({
  tableros,
  errores,
  onAgregar,
  onQuitar,
  onCambiar,
}) {
  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold text-slate-700">Tableros eléctricos</p>
          <p className="text-[11px] text-slate-500">Registra cada tablero asociado al equipo.</p>
        </div>
        <Boton variant="secundario" type="button" onClick={onAgregar}>
          <FiPlus className="mr-2" aria-hidden="true" />
          Agregar tablero
        </Boton>
      </div>

      {errores.tableros && (
        <p className="text-[11px] font-semibold text-rose-600">{errores.tableros}</p>
      )}

      {tableros.map((tablero, indice) => (
        <div key={indice} className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold text-slate-700">Tablero {indice + 1}</p>

            {tableros.length > 1 && (
              <button
                type="button"
                onClick={() => onQuitar(indice)}
                aria-label={`Quitar tablero ${indice + 1}`}
                className="rounded-lg p-1.5 text-rose-600 transition-colors hover:bg-rose-50"
              >
                <FiTrash2 size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <CampoTexto
              id={`tableros-${indice}-nombre`}
              label="Nombre o identificador"
              requerido
              value={tablero.nombre}
              onChange={(valor) => onCambiar(indice, "nombre", valor)}
              placeholder="Tablero de fuerza principal"
              error={errores[`tableros-${indice}-nombre`]}
            />
            <CampoTexto
              id={`tableros-${indice}-tipo`}
              label="Tipo"
              value={tablero.tipo}
              onChange={(valor) => onCambiar(indice, "tipo", valor)}
              placeholder="Fuerza, control..."
            />
            <CampoTexto
              id={`tableros-${indice}-ubicacion`}
              label="Ubicación"
              value={tablero.ubicacion}
              onChange={(valor) => onCambiar(indice, "ubicacion", valor)}
              placeholder="Cuarto técnico"
            />
            <CampoTexto
              id={`tableros-${indice}-estado`}
              label="Estado"
              value={tablero.estado}
              onChange={(valor) => onCambiar(indice, "estado", valor)}
              placeholder="Operativo"
            />
            <CampoTexto
              id={`tableros-${indice}-fecha`}
              label="Fecha de registro"
              type="date"
              value={tablero.fechaRegistro}
              onChange={(valor) => onCambiar(indice, "fechaRegistro", valor)}
            />
            <CampoAreaTexto
              id={`tableros-${indice}-observaciones`}
              label="Observaciones"
              rows={2}
              value={tablero.observaciones}
              onChange={(valor) => onCambiar(indice, "observaciones", valor)}
              placeholder="Notas del tablero"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EquipoFormularioModal({
  idsExistentes = [],
  estados = ESTADOS_EQUIPO,
  tiposEquipo = TIPOS_EQUIPO,
  equipo = null,
  onClose,
  onRegistrar,
  onNotify,
}) {
  const esEdicion = Boolean(equipo);
  const [form, setForm] = useState(() =>
    equipo ? formularioDesdeEquipo(equipo) : crearFormularioInicial(),
  );
  const [indice, setIndice] = useState(0);
  const [errores, setErrores] = useState({});
  const formId = useId();
  const opcionesEstado = estados.map((estado) => ({ value: estado, label: estado }));
  const opcionesTipoEquipo = tiposEquipo.map((tipo) => ({ value: tipo, label: tipo }));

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

  const setCompresor = (indiceCompresor, campo, valor) => {
    setForm((prev) => ({
      ...prev,
      compresores: prev.compresores.map((compresor, posicion) =>
        posicion === indiceCompresor ? { ...compresor, [campo]: valor } : compresor,
      ),
    }));

    const llave = `compresores-${indiceCompresor}-${campo}`;
    setErrores((prev) => {
      if (!prev[llave]) return prev;
      const copia = { ...prev };
      delete copia[llave];
      return copia;
    });
  };

  const agregarCompresor = () => {
    setForm((prev) => ({
      ...prev,
      compresores: [...prev.compresores, crearCompresorInicial()],
    }));
    setErrores((prev) => {
      if (!prev.compresores) return prev;
      const copia = { ...prev };
      delete copia.compresores;
      return copia;
    });
  };

  const quitarCompresor = (indiceCompresor) => {
    setForm((prev) => ({
      ...prev,
      compresores: prev.compresores.filter((_, posicion) => posicion !== indiceCompresor),
    }));
    setErrores({});
  };

  const setEvaporador = (indiceEvaporador, campo, valor) => {
    setForm((prev) => ({
      ...prev,
      evaporadores: prev.evaporadores.map((evaporador, posicion) =>
        posicion === indiceEvaporador ? { ...evaporador, [campo]: valor } : evaporador,
      ),
    }));

    const llave = `evaporadores-${indiceEvaporador}-${campo}`;
    setErrores((prev) => {
      if (!prev[llave]) return prev;
      const copia = { ...prev };
      delete copia[llave];
      return copia;
    });
  };

  const agregarEvaporador = () => {
    setForm((prev) => ({
      ...prev,
      evaporadores: [...prev.evaporadores, crearEvaporadorInicial()],
    }));
    setErrores((prev) => {
      if (!prev.evaporadores) return prev;
      const copia = { ...prev };
      delete copia.evaporadores;
      return copia;
    });
  };

  const quitarEvaporador = (indiceEvaporador) => {
    setForm((prev) => ({
      ...prev,
      evaporadores: prev.evaporadores.filter((_, posicion) => posicion !== indiceEvaporador),
    }));
    setErrores({});
  };

  const setCondensador = (indiceCondensador, campo, valor) => {
    setForm((prev) => ({
      ...prev,
      condensadores: prev.condensadores.map((condensador, posicion) =>
        posicion === indiceCondensador ? { ...condensador, [campo]: valor } : condensador,
      ),
    }));

    const llave = `condensadores-${indiceCondensador}-${campo}`;
    setErrores((prev) => {
      if (!prev[llave]) return prev;
      const copia = { ...prev };
      delete copia[llave];
      return copia;
    });
  };

  const agregarCondensador = () => {
    setForm((prev) => ({
      ...prev,
      condensadores: [...prev.condensadores, crearCondensadorInicial()],
    }));
    setErrores((prev) => {
      if (!prev.condensadores) return prev;
      const copia = { ...prev };
      delete copia.condensadores;
      return copia;
    });
  };

  const quitarCondensador = (indiceCondensador) => {
    setForm((prev) => ({
      ...prev,
      condensadores: prev.condensadores.filter((_, posicion) => posicion !== indiceCondensador),
    }));
    setErrores({});
  };

  const setValvula = (indiceValvula, campo, valor) => {
    setForm((prev) => ({
      ...prev,
      valvulas: prev.valvulas.map((valvula, posicion) =>
        posicion === indiceValvula ? { ...valvula, [campo]: valor } : valvula,
      ),
    }));

    const llave = `valvulas-${indiceValvula}-${campo}`;
    setErrores((prev) => {
      if (!prev[llave]) return prev;
      const copia = { ...prev };
      delete copia[llave];
      return copia;
    });
  };

  const agregarValvula = () => {
    setForm((prev) => ({
      ...prev,
      valvulas: [...prev.valvulas, crearValvulaInicial()],
    }));
    setErrores((prev) => {
      if (!prev.valvulas) return prev;
      const copia = { ...prev };
      delete copia.valvulas;
      return copia;
    });
  };

  const quitarValvula = (indiceValvula) => {
    setForm((prev) => ({
      ...prev,
      valvulas: prev.valvulas.filter((_, posicion) => posicion !== indiceValvula),
    }));
    setErrores({});
  };

  const setTablero = (indiceTablero, campo, valor) => {
    setForm((prev) => ({
      ...prev,
      tableros: prev.tableros.map((tablero, posicion) =>
        posicion === indiceTablero ? { ...tablero, [campo]: valor } : tablero,
      ),
    }));

    const llave = `tableros-${indiceTablero}-${campo}`;
    setErrores((prev) => {
      if (!prev[llave]) return prev;
      const copia = { ...prev };
      delete copia[llave];
      return copia;
    });
  };

  const agregarTablero = () => {
    setForm((prev) => ({
      ...prev,
      tableros: [...prev.tableros, crearTableroInicial()],
    }));
    setErrores((prev) => {
      if (!prev.tableros) return prev;
      const copia = { ...prev };
      delete copia.tableros;
      return copia;
    });
  };

  const quitarTablero = (indiceTablero) => {
    setForm((prev) => ({
      ...prev,
      tableros: prev.tableros.filter((_, posicion) => posicion !== indiceTablero),
    }));
    setErrores({});
  };

  const irA = (posicion) => {
    setIndice(Math.min(Math.max(posicion, 0), total - 1));
    setErrores({});
  };

  const siguiente = () => {
    const encontrados = validarPaso(parte.key, form, idsExistentes, esEdicion);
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
      (paso) => Object.keys(validarPaso(paso.key, form, idsExistentes, esEdicion)).length > 0,
    );

    if (invalido >= 0) {
      setIndice(invalido);
      setErrores(validarPaso(PASOS[invalido].key, form, idsExistentes, esEdicion));
      return;
    }

    const nuevo = onRegistrar({
      ...form,
      id: form.id.trim().toUpperCase(),
      vidaUtil: Number(form.vidaUtil),
      proximoMantenimientoPorcentaje: Number(form.proximoMantenimientoPorcentaje),
    });

    onNotify(
      nuevo
        ? esEdicion
          ? `Equipo ${nuevo.id} actualizado en la hoja de vida.`
          : `Equipo ${nuevo.id} registrado en la hoja de vida.`
        : esEdicion
          ? "No fue posible actualizar el equipo."
          : "No fue posible registrar el equipo.",
    );
    onClose();
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="3xl"
      title={esEdicion ? "Editar equipo" : "Registrar nuevo equipo"}
      description={esEdicion ? "Actualiza la hoja de vida del equipo · ATR" : "Hoja de vida del equipo · ATR"}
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
                {esEdicion ? "Guardar cambios" : "Registrar equipo"}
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
        {parte.key === "identificacion" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Identifica el equipo con el código interno del área técnica: formato{" "}
              <span className="font-mono font-bold text-slate-700">ART-AAAA-0000</span>.
            </p>

            <div className={esEdicion ? "" : "grid gap-4 sm:grid-cols-2"}>
              {!esEdicion && (
                <CampoTexto id="equipo-id" label="Código del equipo" requerido value={form.id} onChange={(v) => setCampo("id", v)} placeholder="ART-2024-1180" error={errores.id} />
              )}
              <CampoSeleccion id="equipo-estado" label="Estado" requerido value={form.estado} onChange={(v) => setCampo("estado", v)} opciones={opcionesEstado} error={errores.estado} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoSeleccion id="equipo-tipo" label="Tipo de equipo" value={form.tipoEquipo} onChange={(v) => setCampo("tipoEquipo", v)} opciones={opcionesTipoEquipo} placeholder="Selecciona un tipo" />
              <CampoTexto id="equipo-nombre" label="Nombre del equipo" requerido value={form.nombre} onChange={(v) => setCampo("nombre", v)} placeholder="Compresor Scroll Copeland ZB114" error={errores.nombre} />
            </div>

            <CampoAreaTexto id="equipo-descripcion" label="Descripción (opcional)" rows={2} value={form.descripcion} onChange={(v) => setCampo("descripcion", v)} placeholder="Función del equipo dentro del proceso…" />
          </>
        )}

        {parte.key === "especificaciones" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Copia los datos de la placa del equipo y registra la placa de cada compresor y evaporador. Se muestran en la ficha de la hoja de vida.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoTexto id="equipo-marca" label="Marca" requerido value={form.marca} onChange={(v) => setCampo("marca", v)} placeholder="Copeland" error={errores.marca} />
              <CampoTexto id="equipo-modelo" label="Modelo" requerido value={form.modelo} onChange={(v) => setCampo("modelo", v)} placeholder="ZB114KCE-TFD" error={errores.modelo} />
              <CampoTexto id="equipo-serie" label="Número de serie" requerido value={form.numeroSerie} onChange={(v) => setCampo("numeroSerie", v)} placeholder="19C245678" error={errores.numeroSerie} />
              <CampoTexto id="equipo-gas" label="Gas refrigerante" requerido value={form.tipoGas} onChange={(v) => setCampo("tipoGas", v)} placeholder="R-404A" error={errores.tipoGas} />
              <CampoTexto id="equipo-capacidad" label="Capacidad frigorífica" requerido value={form.capacidad} onChange={(v) => setCampo("capacidad", v)} placeholder="15 HP" error={errores.capacidad} />
              <CampoTexto id="equipo-voltaje" label="Voltaje" requerido value={form.voltaje} onChange={(v) => setCampo("voltaje", v)} placeholder="380-420V / 3Ph / 50Hz" error={errores.voltaje} />
            </div>

            <CampoAreaTexto id="equipo-notas" label="Notas técnicas (opcional)" rows={2} value={form.notasTecnicas} onChange={(v) => setCampo("notasTecnicas", v)} placeholder="Requerimientos de aceite, frecuencia de revisión…" />

            <ListaComponentesFormulario
              titulo="Compresores"
              singular="compresor"
              plural="compresores"
              componentes={form.compresores}
              errores={errores}
              onAgregar={agregarCompresor}
              onQuitar={quitarCompresor}
              onCambiar={setCompresor}
            />

            <ListaComponentesFormulario
              titulo="Evaporadores"
              singular="evaporador"
              plural="evaporadores"
              componentes={form.evaporadores}
              errores={errores}
              onAgregar={agregarEvaporador}
              onQuitar={quitarEvaporador}
              onCambiar={setEvaporador}
            />

            <ListaComponentesFormulario
              titulo="Condensadores"
              singular="condensador"
              plural="condensadores"
              componentes={form.condensadores}
              errores={errores}
              onAgregar={agregarCondensador}
              onQuitar={quitarCondensador}
              onCambiar={setCondensador}
            />

            <ListaComponentesFormulario
              titulo="Válvulas"
              singular="valvula"
              plural="valvulas"
              componentes={form.valvulas}
              errores={errores}
              onAgregar={agregarValvula}
              onQuitar={quitarValvula}
              onCambiar={setValvula}
            />

            <ListaTablerosFormulario
              tableros={form.tableros}
              errores={errores}
              onAgregar={agregarTablero}
              onQuitar={quitarTablero}
              onCambiar={setTablero}
            />
          </>
        )}

        {parte.key === "asignacion" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Asignación actual del equipo. Estos datos aparecen en la ficha del cliente y se usan para programar las visitas de mantenimiento.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoTexto id="equipo-empresa" label="Empresa cliente" requerido value={form.empresa} onChange={(v) => setCampo("empresa", v)} placeholder="Frigoríficos del Norte S.A." error={errores.empresa} />
              <CampoTexto id="equipo-planta" label="Planta / sucursal" requerido value={form.planta} onChange={(v) => setCampo("planta", v)} placeholder="Planta Procesadora C" error={errores.planta} />
            </div>

            <CampoAreaTexto id="equipo-ubicacion" label="Ubicación del equipo" requerido rows={2} value={form.ubicacion} onChange={(v) => setCampo("ubicacion", v)} placeholder="Zona Industrial Sector 4, Nave 2. Santiago." error={errores.ubicacion} />

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoTexto id="equipo-contacto" label="Contacto en planta" requerido value={form.contactoNombre} onChange={(v) => setCampo("contactoNombre", v)} placeholder="Ing. Roberto Gómez" error={errores.contactoNombre} />
              <CampoTexto id="equipo-telefono" label="Teléfono del contacto" requerido value={form.contactoTelefono} onChange={(v) => setCampo("contactoTelefono", v)} placeholder="+56 9 8765 4321" error={errores.contactoTelefono} />
            </div>
          </>
        )}

        {parte.key === "salud" && (
          <>
            <p className="text-xs leading-relaxed text-slate-500">
              Salud estimada con la que entra el equipo a la hoja de vida. Puedes ajustarla en la próxima visita.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoTexto id="equipo-vida" label="Vida útil estimada" requerido sufijo="%" value={form.vidaUtil} onChange={(v) => setCampo("vidaUtil", v)} placeholder="100" error={errores.vidaUtil} />
              <CampoTexto id="equipo-proximo" label="Próximo mantenimiento" requerido sufijo="%" value={form.proximoMantenimientoPorcentaje} onChange={(v) => setCampo("proximoMantenimientoPorcentaje", v)} placeholder="0" error={errores.proximoMantenimientoPorcentaje} />
            </div>

            <CampoSeleccion id="equipo-etiqueta" label="Etiqueta del próximo mantenimiento" value={form.etiquetaProximoMantenimiento} onChange={(v) => setCampo("etiquetaProximoMantenimiento", v)} opciones={OPCIONES_ETIQUETA} />

            <CampoAreaTexto id="equipo-observacion-salud" label="Observación de salud inicial" requerido rows={3} value={form.observacionSalud} onChange={(v) => setCampo("observacionSalud", v)} placeholder="Presiones, consumo, estado del evaporador…" error={errores.observacionSalud} />
          </>
        )}
      </form>
    </Modal>
  );
}
