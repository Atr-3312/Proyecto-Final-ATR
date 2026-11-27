import { SECCIONES_COMPRESOR, SECCION_EVAPORADOR } from './hojaDeVidaService';

// Paleta usada en los documentos PDF (coincide con la identidad visual del módulo).
const VERDE = [31, 74, 42];
const VERDE_CLARO = [236, 245, 240];
const SLATE_900 = [15, 23, 42];
const SLATE_700 = [51, 65, 85];
const SLATE_500 = [100, 116, 139];
const SLATE_200 = [226, 232, 240];
const SLATE_100 = [241, 245, 249];

// Valor visible en el PDF, respetando booleanos y sufijos de las secciones.
function formatearValor(campo, valor) {
  if (campo.tipo === 'booleano') return Boolean(valor) ? 'Sí' : 'No';
  if (valor === null || valor === undefined || valor === '') return 'Sin dato';
  return `${valor}${campo.sufijo ?? ''}`;
}

// Un booleano es "bueno" cuando coincide con la convención de la sección.
function esValorPositivo(campo, valor) {
  return Boolean(valor) === Boolean(campo.positivo ?? true);
}

// Evita incluir secciones vacías (solo con id) en el documento.
function tieneDatos(objeto) {
  return Boolean(objeto) && Object.keys(objeto).some(
    (key) => key !== 'id' && objeto[key] !== '' && objeto[key] !== null && objeto[key] !== undefined,
  );
}

function etiquetaSeccion(seccion) {
  return seccion?.label?.replace('General ', '') ?? '';
}

/**
 * Construye el PDF del reporte técnico (sin descargarlo) para poder probarlo.
 * @param {object} datos reporte, compresores, evaporadores y equipo
 * @returns {Promise<import('jspdf').jsPDF>}
 */
export async function generarReporteTecnicoPdf({
  reporte,
  compresores = [],
  evaporadores = [],
  equipo = null,
}) {
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const agenda = reporte.agenda ?? {};
  const fechaGeneracion = new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date());
  let y = 20;

  function dibujarCabecera() {
    pdf.setFillColor(...VERDE);
    pdf.rect(0, 0, pageWidth, 12, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(255, 255, 255);
    pdf.text('ATR · HOJA DE VIDA DE EQUIPOS', margin, 8);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Reporte técnico #${reporte.id}`, pageWidth - margin, 8, { align: 'right' });
  }

  function nuevaPagina() {
    pdf.addPage();
    dibujarCabecera();
    y = 20;
  }

  function asegurarEspacio(alto) {
    if (y + alto > pageHeight - 18) nuevaPagina();
  }

  function parrafo(texto, { ancho = contentWidth, size = 8.5, color = SLATE_700, x = margin } = {}) {
    const lineas = pdf.splitTextToSize(String(texto || 'Sin información.'), ancho);
    asegurarEspacio(lineas.length * 4.2 + 2);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(size);
    pdf.setTextColor(...color);
    lineas.forEach((linea, indice) => pdf.text(linea, x, y + indice * 4.2));
    y += lineas.length * 4.2 + 2;
  }

  function tituloSeccion(texto) {
    asegurarEspacio(12);
    pdf.setFillColor(...VERDE_CLARO);
    pdf.rect(margin, y - 5.5, contentWidth, 8, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.5);
    pdf.setTextColor(...VERDE);
    pdf.text(String(texto).toUpperCase(), margin + 2, y);
    y += 8;
  }

  function subtitulo(texto) {
    asegurarEspacio(9);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9);
    pdf.setTextColor(...SLATE_900);
    pdf.text(String(texto), margin, y);
    y += 4.5;
  }

  dibujarCabecera();

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(16);
  pdf.setTextColor(...VERDE);
  pdf.text('Reporte técnico de mantenimiento', margin, y);
  y += 7;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(...SLATE_500);
  pdf.text(`${agenda.equipo ?? 'Equipo'} · ${agenda.cliente ?? 'Cliente'}`, margin, y);
  y += 8;

  const filasInfo = [
    ['Equipo', agenda.equipo, 'Código', equipo?.id ?? agenda.equipoId],
    ['Cliente', agenda.cliente, 'Planta', equipo?.asignacion?.planta ?? 'Sin dato'],
    ['Técnico', agenda.tecnico, 'Servicio', agenda.servicio],
    ['Fecha de ejecución', reporte.fechaEjecucion, 'Estado', agenda.estado],
  ];
  const anchoInfo = contentWidth / 2;

  filasInfo.forEach(([etiquetaIzq, valorIzq, etiquetaDer, valorDer]) => {
    asegurarEspacio(11);
    [
      [etiquetaIzq, valorIzq, 0],
      [etiquetaDer, valorDer, anchoInfo],
    ].forEach(([etiqueta, valor, desplazamiento]) => {
      const x = margin + desplazamiento;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(6.5);
      pdf.setTextColor(...SLATE_500);
      pdf.text(String(etiqueta).toUpperCase(), x, y);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.8);
      pdf.setTextColor(...SLATE_900);
      const lineas = pdf.splitTextToSize(String(valor || 'Sin dato'), anchoInfo - 4).slice(0, 2);
      lineas.forEach((linea, indice) => pdf.text(linea, x, y + 3.6 + indice * 3.8));
    });
    y += 11;
  });

  if (equipo?.especificaciones) {
    const { marca, modelo, numeroSerie, tipoGas, capacidad, voltaje } = equipo.especificaciones;
    subtitulo('Especificaciones del equipo');
    parrafo(
      [
        marca && `Marca: ${marca}`,
        modelo && `Modelo: ${modelo}`,
        numeroSerie && `Serie: ${numeroSerie}`,
        capacidad && `Capacidad: ${capacidad}`,
        tipoGas && `Gas: ${tipoGas}`,
        voltaje && `Voltaje: ${voltaje}`,
      ]
        .filter(Boolean)
        .join(' · '),
    );
  }

  if (equipo?.asignacion?.ubicacion) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(6.5);
    pdf.setTextColor(...SLATE_500);
    pdf.text('UBICACIÓN', margin, y);
    y += 3.5;
    parrafo(equipo.asignacion.ubicacion);
  }

  if (agenda.observaciones) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(6.5);
    pdf.setTextColor(...SLATE_500);
    pdf.text('OBSERVACIONES DE LA AGENDA', margin, y);
    y += 3.5;
    parrafo(agenda.observaciones);
  }

  const compresoresIntervenidos = new Set(
    [
      agenda.compresorId,
      ...(agenda.compresoresIds ?? []),
      ...((reporte.mediciones ?? []).map((medicion) => medicion.compresorId)),
    ]
      .filter((id) => id !== null && id !== undefined)
      .map(Number),
  );

  const evaporadoresIntervenidos = new Set(
    [
      agenda.evaporadorId,
      ...(agenda.evaporadoresIds ?? []),
      ...((reporte.medicionesEvaporadores ?? []).map((medicion) => medicion.evaporadorId)),
    ]
      .filter((id) => id !== null && id !== undefined)
      .map(Number),
  );

  function dibujarTablaComponentes(titulo, items, intervenidos) {
    const visibles = (items ?? []).filter(Boolean);
    if (visibles.length === 0) return;

    tituloSeccion(`${titulo} (${visibles.length})`);
    const columnas = [
      { label: '#', width: 10 },
      { label: 'Marca / modelo', width: 60 },
      { label: 'N.º de serie', width: 40 },
      { label: 'Capacidad', width: 26 },
      { label: 'Gas', width: 24 },
      { label: 'Intervenido', width: 22 },
    ];

    function dibujarEncabezado() {
      pdf.setFillColor(...VERDE_CLARO);
      pdf.rect(margin, y - 4, contentWidth, 6, 'F');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(6.8);
      pdf.setTextColor(...VERDE);
      let x = margin;
      columnas.forEach((columna) => {
        pdf.text(columna.label, x + 1, y);
        x += columna.width;
      });
      y += 5.5;
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(...SLATE_700);
    }

    dibujarEncabezado();

    visibles.forEach((item) => {
      const valores = [
        String(item.id ?? ''),
        `${item.marca ?? ''} ${item.modelo ?? ''}`.trim() || '—',
        item.numeroSerie || '—',
        item.capacidad || '—',
        item.tipoGas || '—',
        intervenidos.has(Number(item.id)) ? 'Sí' : 'No',
      ];
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.2);

      const celdas = valores.map((valor, indice) =>
        pdf.splitTextToSize(valor, columnas[indice].width - 2).slice(0, 2),
      );
      const alto = Math.max(5.5, ...celdas.map((lineas) => lineas.length * 3.4 + 1.6));

      if (y + alto > pageHeight - 18) {
        nuevaPagina();
        dibujarEncabezado();
      }

      let x = margin;
      celdas.forEach((lineas, indice) => {
        lineas.forEach((linea, indiceLinea) => {
          if (indice === valores.length - 1) {
            pdf.setTextColor(...(valores[indice] === 'Sí' ? [21, 128, 61] : [190, 18, 60]));
          } else {
            pdf.setTextColor(...SLATE_700);
          }
          pdf.text(linea, x + 1, y + indiceLinea * 3.4);
        });
        x += columnas[indice].width;
      });

      y += alto;
      pdf.setDrawColor(...SLATE_200);
      pdf.line(margin, y - 1, pageWidth - margin, y - 1);
    });

    y += 4;
  }

  dibujarTablaComponentes('Compresores', compresores, compresoresIntervenidos);
  dibujarTablaComponentes('Evaporadores', evaporadores, evaporadoresIntervenidos);

  const medicionesCompresor =
    Array.isArray(reporte.mediciones) && reporte.mediciones.length > 0
      ? reporte.mediciones
      : SECCIONES_COMPRESOR.some((seccion) => tieneDatos(reporte[seccion.key]))
        ? [
            {
              compresorId: agenda.compresorId,
              compresor: agenda.compresor,
              ...SECCIONES_COMPRESOR.reduce((acc, seccion) => {
                acc[seccion.key] = reporte[seccion.key];
                return acc;
              }, {}),
            },
          ]
        : [];

  const medicionesEvaporador =
    Array.isArray(reporte.medicionesEvaporadores) &&
    reporte.medicionesEvaporadores.length > 0
      ? reporte.medicionesEvaporadores
      : tieneDatos(reporte.evaporador)
        ? [
            {
              evaporadorId: agenda.evaporadorId,
              evaporador: agenda.evaporador,
              datos: reporte.evaporador,
            },
          ]
        : [];

  function dibujarMedicion(titulo, seccion, datos) {
    if (!seccion || !tieneDatos(datos)) return;

    subtitulo(titulo);
    seccion.campos.forEach((campo) => {
      const valor = formatearValor(campo, datos[campo.key]);
      const positivo =
        campo.tipo === 'booleano' ? esValorPositivo(campo, datos[campo.key]) : true;
      const lineasEtiqueta = pdf.splitTextToSize(campo.label, 98);
      const lineasValor = pdf.splitTextToSize(valor, 76);
      const alto = Math.max(lineasEtiqueta.length, lineasValor.length) * 4 + 1.2;

      asegurarEspacio(alto);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.3);
      pdf.setTextColor(...SLATE_500);
      lineasEtiqueta.forEach((linea, indice) => pdf.text(linea, margin, y + indice * 4));

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.2);
      if (campo.tipo === 'booleano') {
        pdf.setTextColor(...(positivo ? [21, 128, 61] : [190, 18, 60]));
      } else {
        pdf.setTextColor(...SLATE_700);
      }
      lineasValor.forEach((linea, indice) => pdf.text(linea, margin + 104, y + indice * 4));

      y += alto;
      pdf.setDrawColor(...SLATE_100);
      pdf.line(margin, y - 1, pageWidth - margin, y - 1);
    });
    y += 3;
  }

  if (medicionesCompresor.length > 0) {
    tituloSeccion('Mediciones por compresor');
    medicionesCompresor.forEach((medicion, indice) => {
      const identificador = medicion.compresorId ?? indice + 1;
      subtitulo(
        `Compresor ${identificador}${medicion.compresor ? ` · ${medicion.compresor}` : ''}`,
      );
      SECCIONES_COMPRESOR.forEach((seccion) => {
        if (tieneDatos(medicion[seccion.key])) {
          dibujarMedicion(etiquetaSeccion(seccion), seccion, medicion[seccion.key]);
        }
      });
      y += 2;
    });
  }

  if (medicionesEvaporador.length > 0) {
    tituloSeccion('Mediciones por evaporador');
    medicionesEvaporador.forEach((medicion, indice) => {
      const identificador = medicion.evaporadorId ?? indice + 1;
      subtitulo(
        `Evaporador ${identificador}${medicion.evaporador ? ` · ${medicion.evaporador}` : ''}`,
      );
      dibujarMedicion('Chequeos del evaporador', SECCION_EVAPORADOR, medicion.datos);
    });
  }

  tituloSeccion('Cierre y observaciones');
  subtitulo('Observaciones y recomendaciones');
  parrafo(reporte.observaciones || 'Sin observaciones registradas.');
  subtitulo('Evidencia');
  parrafo(reporte.evidenciaUrl || 'Sin evidencia cargada.');

  asegurarEspacio(24);
  y += 7;
  pdf.setDrawColor(...SLATE_200);
  pdf.line(margin, y, margin + 70, y);
  pdf.line(pageWidth - margin - 70, y, pageWidth - margin, y);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7);
  pdf.setTextColor(...SLATE_500);
  pdf.text('Firma del técnico', margin, y + 4);
  pdf.text('Firma del cliente', pageWidth - margin - 70, y + 4);

  const totalPaginas = pdf.getNumberOfPages();
  for (let pagina = 1; pagina <= totalPaginas; pagina += 1) {
    pdf.setPage(pagina);
    pdf.setDrawColor(...SLATE_200);
    pdf.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(6.8);
    pdf.setTextColor(...SLATE_500);
    pdf.text(`Generado: ${fechaGeneracion}`, margin, pageHeight - 7);
    pdf.text(`Página ${pagina} de ${totalPaginas}`, pageWidth - margin, pageHeight - 7, {
      align: 'right',
    });
  }

  return pdf;
}

/**
 * Descarga el PDF del reporte técnico con un nombre de archivo identificable.
 * @param {object} datos mismos datos de generarReporteTecnicoPdf
 * @returns {Promise<void>}
 */
export async function descargarReporteTecnicoPdf(datos) {
  const pdf = await generarReporteTecnicoPdf(datos);
  const reporte = datos.reporte;
  const nombreArchivo =
    `reporte-tecnico-${reporte.id}-${reporte.agenda?.equipoId ?? 'equipo'}.pdf`.replace(
      /[^\w.-]+/g,
      '-',
    );
  pdf.save(nombreArchivo);
}
