const BASE = {
  norte: {
    nombre: 'El Norte Seguros', facturacion: 'cuatrimestral',
    planesMoto: {
      'A': { cubre: ['Responsabilidad Civil por daños a terceros'], no_cubre: ['Robo','Incendio propio','Daños por accidente'], todo_riesgo: false, solo_tarjeta_credito: false },
    },
    planes: {
      'D':  { cubre: ['Daños Parciales por Accidente','Robo/Hurto e Incendio Total y Parcial','Inundación','Granizo','Cristales y Cerraduras','Responsabilidad Civil'], no_cubre: [], todo_riesgo: true },
      'C':  { cubre: ['Robo/Hurto e Incendio Total y Parcial','Destrucción Total por Accidente','Granizo','Responsabilidad Civil'], no_cubre: ['Daños por accidente'], todo_riesgo: false },
      'C1': { cubre: ['Robo/Hurto e Incendio Total y Parcial','Granizo','Responsabilidad Civil'], no_cubre: ['Daños por accidente','Destrucción Total'], todo_riesgo: false },
      'B':  { cubre: ['Robo/Hurto e Incendio Total','Destrucción Total por Accidente','Responsabilidad Civil'], no_cubre: ['Robo parcial','Granizo','Daños por accidente'], todo_riesgo: false },
      'B2': { cubre: ['Robo/Hurto e Incendio Total y Parcial','Granizo','Responsabilidad Civil'], no_cubre: ['Robo parcial','Daños por accidente'], todo_riesgo: false },
      'B1': { cubre: ['Robo/Hurto e Incendio Total','Responsabilidad Civil'], no_cubre: ['Robo parcial','Granizo','Daños por accidente'], todo_riesgo: false },
      'A':  { cubre: ['Responsabilidad Civil por daños a terceros'], no_cubre: ['Robo','Incendio propio','Daños por accidente','Granizo'], todo_riesgo: false, solo_tarjeta_credito: true },
    }
  },
  fedpat: {
    nombre: 'Federación Patronal', facturacion: 'semestral',
    planesMoto: {
      'A4': { cubre: ['Responsabilidad Civil límite máximo'], no_cubre: ['Robo','Incendio propio','Daños por accidente'], todo_riesgo: false, solo_tarjeta_credito: false },
    },
    planes: {
      'TD3': { cubre: ['Daños Parciales por Accidente','Robo/Hurto e Incendio Total y Parcial','Destrucción Total por Accidente','Responsabilidad Civil','Cristales, lunetas, parabrisas y Cerraduras'], no_cubre: ['Granizo'], todo_riesgo: true },
      'CF':  { cubre: ['Robo/Hurto e Incendio Total y Parcial','Destrucción Total por Accidente','Responsabilidad Civil','Cristales y Cerraduras'], no_cubre: ['Daños por accidente','Granizo'], todo_riesgo: false },
      'C':   { cubre: ['Robo/Hurto e Incendio Total y Parcial','Destrucción Total','Responsabilidad Civil'], no_cubre: ['Daños por accidente','Granizo'], todo_riesgo: false },
      'C1':  { cubre: ['Robo/Hurto e Incendio Total y Parcial','Responsabilidad Civil'], no_cubre: ['Daños por accidente','Destrucción Total','Granizo'], todo_riesgo: false },
      'B':   { cubre: ['Robo/Hurto e Incendio Total','Destrucción Total','Responsabilidad Civil'], no_cubre: ['Robo parcial','Granizo','Daños por accidente'], todo_riesgo: false },
      'B1':  { cubre: ['Robo/Hurto e Incendio Total','Responsabilidad Civil'], no_cubre: ['Robo parcial','Granizo','Daños por accidente'], todo_riesgo: false },
      'B2':  { cubre: ['Pérdida Total por Incendio','Responsabilidad Civil'], no_cubre: ['Robo','Daños por accidente','Inundación','Cristales y Cerraduras'], todo_riesgo: false },
      'A4':  { cubre: ['Responsabilidad Civil límite máximo'], no_cubre: ['Robo','Incendio propio','Daños por accidente','Grúa'], todo_riesgo: false, solo_tarjeta_credito: true },
    }
  },
  sancor: {
    nombre: 'Sancor Seguros', facturacion: 'mensual',
    planesMoto: {
      'Max 1': { cubre: ['Responsabilidad Civil','Extensión a países limítrofes'], beneficios: ['Asistencia Legal','Muerte Accidental','Invalidez por accidente','Asistencia Médico Farmacéutica'], no_cubre: ['Robo','Incendio propio','Daños por accidente'], todo_riesgo: false },
    },
    planes: {
      'Max Incendio': { cubre: ['Incendio Total y Parcial','Destrucción Total','Responsabilidad Civil','Asistencia al vehículo'], no_cubre: ['Robo','Daños por accidente','Granizo'], todo_riesgo: false },
      'Max 1':        { cubre: ['Responsabilidad Civil','Extensión a países limítrofes'], beneficios: ['Asistencia Legal','Muerte Accidental','Invalidez por accidente','Asistencia Médico Farmacéutica'], no_cubre: ['Robo','Incendio propio','Daños por accidente','Granizo'], todo_riesgo: false },
      'Max 3':        { cubre: ['Robo/Hurto e Incendio Total y Parcial','Destrucción Total','Responsabilidad Civil','Asistencia al vehículo'], no_cubre: ['Daños por accidente','Granizo'], todo_riesgo: false },
      'Max Totales':  { cubre: ['Daños totales por accidente','Robo/Hurto e Incendio Total','Destrucción Total','Responsabilidad Civil','Asistencia al vehículo'], no_cubre: ['Robo parcial','Granizo','Daños parciales'], todo_riesgo: false },
      'Max 6':        { cubre: ['Daños por accidente','Robo/Hurto e Incendio Total y Parcial','Inundación','Granizo','Destrucción Total','Responsabilidad Civil','Asistencia al vehículo'], no_cubre: ['Cristales','Cerraduras'], todo_riesgo: false },
      'Max Premium':  { cubre: ['Daños por accidente','Robo/Hurto e Incendio','Inundación','Granizo','Cristales','Cerraduras','Responsabilidad Civil','Asistencia completa'], no_cubre: [], todo_riesgo: false },
      'Todo Riesgo':  { cubre: ['Daños por accidente','Robo/Hurto e Incendio','Inundación','Granizo','Cristales','Cerraduras','Responsabilidad Civil','Asistencia completa'], no_cubre: [], todo_riesgo: true },
    }
  }
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end(JSON.stringify({ error: 'Metodo no permitido' }));

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).end(JSON.stringify({ error: 'Falta GEMINI_API_KEY' }));

  const { accion } = req.body;

  try {
    if (accion === 'analizar') return await analizarPDFs(req, res, apiKey);
    if (accion === 'generar')  return await generarMensaje(req, res, apiKey);
    return res.status(400).end(JSON.stringify({ error: 'Accion no valida' }));
  } catch (err) {
    console.error('Error:', err);
    return res.status(500).end(JSON.stringify({ error: err.message || 'Error interno' }));
  }
}

// ─────────────────────────────────────────────
// ANALIZAR PDFs
// ─────────────────────────────────────────────
async function analizarPDFs(req, res, apiKey) {
  const { pdfs } = req.body;
  if (!pdfs || !pdfs.length) return res.status(400).end(JSON.stringify({ error: 'No se recibieron PDFs' }));

  async function extraerUnPDF(pdf, indice, total) {
    const parts = [];
    parts.push({ text: `=== PDF ${indice + 1} de ${total}: ${pdf.nombre} ===` });
    parts.push({ inlineData: { data: pdf.base64, mimeType: 'application/pdf' } });
    parts.push({ text: buildPromptExtraccion(1) });

    const geminiBody = {
      contents: [{ parts }],
      generationConfig: { maxOutputTokens: 8192, temperature: 0.1, thinkingConfig: { thinkingBudget: 0 } }
    };
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(geminiBody) }
    );
    if (!geminiRes.ok) {
      const err = await geminiRes.json().catch(() => ({}));
      throw new Error(err.error?.message || 'Error de Gemini (' + geminiRes.status + ')');
    }
    const geminiData = await geminiRes.json();
    const texto = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || '';
    if (!texto) throw new Error('Gemini no devolvio texto para PDF ' + (indice + 1));
    const jsonMatch = texto.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No se encontro JSON en la respuesta del PDF ' + (indice + 1));
    try {
      return JSON.parse(jsonMatch[0]);
    } catch (parseErr) {
      const pos = parseInt(parseErr.message.match(/position (\d+)/)?.[1] || '0');
      const contexto = jsonMatch[0].slice(Math.max(0, pos - 100), pos + 100);
      console.error('JSON invalido PDF', indice + 1, 'en posicion', pos, '— contexto:', contexto);
      throw new Error('JSON invalido en PDF ' + (indice + 1) + ': ' + parseErr.message);
    }
  }

  const resultados = await Promise.all(pdfs.map((pdf, i) => extraerUnPDF(pdf, i, pdfs.length)));

  if (pdfs.length > 1) {
    const vehiculos = resultados.map(r => normalizarVehiculo(r.vehiculo?.descripcion || ''));
    const vehiculoBase = vehiculos[0];
    for (let i = 1; i < vehiculos.length; i++) {
      if (!vehiculosSonIguales(vehiculoBase, vehiculos[i])) {
        return res.status(422).end(Buffer.from(JSON.stringify({
          error: `Los PDFs corresponden a vehículos distintos. Verificá que todas las cotizaciones sean del mismo auto.`,
          detalle: resultados.map((r, j) => `PDF ${j + 1}: ${r.vehiculo?.descripcion || 'desconocido'}`).join(' / ')
        }), 'utf8'));
      }
    }
  }

  const cotizacion = {
    vehiculo: {
      ...resultados[0].vehiculo,
      tipo_vehiculo: resultados[0].vehiculo?.tipo_vehiculo || 'auto'
    },
    coberturas: resultados.flatMap(r => r.coberturas || [])
  };

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).end(Buffer.from(JSON.stringify(cotizacion), 'utf8'));
}

function normalizarVehiculo(desc) {
  return desc
    .toLowerCase()
    .replace(/volkswagen/g, 'vw')
    .replace(/[^a-z0-9]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function vehiculosSonIguales(a, b) {
  if (!a || !b) return false;
  const tokensA = new Set(a.split(' ').filter(t => t.length > 2));
  const tokensB = new Set(b.split(' ').filter(t => t.length > 2));
  let coincidencias = 0;
  for (const t of tokensA) { if (tokensB.has(t)) coincidencias++; }
  return coincidencias >= 3;
}

// ─────────────────────────────────────────────
// HELPER — armar prompt de extracción (para 1 PDF)
// ─────────────────────────────────────────────
function buildPromptExtraccion(cantPDFs) {
  return `Sos un extractor de datos de cotizaciones de seguros argentinos. Recibís ${cantPDFs} PDF${cantPDFs > 1 ? 's' : ''} y tu tarea es extraer los datos de TODOS Y CADA UNO de ellos y devolverlos en el formato JSON indicado.

No agregues, no inferís, no completés con información que no esté explícitamente en los PDFs.

IDENTIFICACION DE COMPANIA — mirá el encabezado o logo del PDF:
- "EL NORTE" o "elnorte.com.ar" → compania: "norte"
- "FEDERACION PATRONAL" o "fedpat.com.ar" → compania: "fedpat"
- "SANCOR SEGUROS" o "sancorseguros.com.ar" → compania: "sancor"

BASE DE CONOCIMIENTO DE PLANES:
${JSON.stringify(BASE, null, 2)}

Devuelve SOLO un JSON válido sin markdown ni backticks:
{
  "vehiculo": {
    "descripcion": "Marca Modelo Año — exactamente como figura en el PDF",
    "tipo_vehiculo": "auto",
    "patente": "ABC123 o null si no figura",
    "valor": "$XX.XXX.XXX o null",
    "ubicacion": "Ciudad"
  },
  "coberturas": [
    {
      "id": "norte_B_1",
      "compania": "norte",
      "numero_cotizacion": "3.301.449",
      "codigo": "B",
      "nombre": "Plan B",
      "todo_riesgo": false,
      "solo_tarjeta_credito": false,
      "franquicia_tipo": null,
      "franquicia_valor": null,
      "franquicia_monto": null,
      "ajuste_automatico": false,
      "ajuste_automatico_texto": null,
      "grua_km": "300km",
      "precio_cuatrimestral": "$60.680",
      "precio_semestral": null,
      "precio_mensual": null,
      "precio_contado": "$220.984",
      "beneficios": [],
      "cubre": ["Robo/Hurto e Incendio Total", "Destrucción Total por Accidente", "Responsabilidad Civil"],
      "no_cubre": ["Robo parcial", "Granizo", "Daños por accidente"]
    }
  ]
}

════════════════════════════════════════
REGLAS ESTRICTAS — LEER CON ATENCIÓN
════════════════════════════════════════

── TIPO DE VEHÍCULO ──
- Si el encabezado del PDF dice "MOTOVEHÍCULOS" o "MOTOVEHICULOS" → tipo_vehiculo = "moto"
- En cualquier otro caso → tipo_vehiculo = "auto"

── PLANES DE MOTO ──
Cuando tipo_vehiculo = "moto", los planes válidos son los de planesMoto en la BASE DE CONOCIMIENTO.
- Norte moto: plan "A" → solo_tarjeta_credito = true (igual que auto A)
- FedPat moto: plan "A4" → solo_tarjeta_credito = true (igual que auto A4)
- Sancor moto: plan "Max 1" → mismo comportamiento que Max 1 de autos (grua_km = null, ajuste_automatico = false, beneficios fijos, precio mensual con decimales, RC con monto extraído del PDF)
- FedPat moto: los "PRODUCTOS INTEGRALES" (ACCIDENTAL MOTOCICLISTAS, SALUD PARA MOTOCICLISTAS) NO van en "cubre" — son beneficios adicionales fijos de la compañía
- El Norte moto: el adicional "FAMILIA PROTEGIDA" NO va en "cubre" — es beneficio fijo de la compañía

── PRECIOS EL NORTE MOTO ──
- Igual que auto: precio_contado = columna "Contado", precio_cuatrimestral = columna "4 Cuotas de"

── PRECIOS FEDPAT MOTO ──
- Igual que auto: precio_semestral = valor de cada cuota, precio_contado = monto contado

── PRECIOS SANCOR MOTO ──
- Igual que auto Max 1: precio_mensual con decimales tal como figura en el PDF


- Usar SIEMPRE el nombre corto y limpio: "Plan B", "Plan C", "Plan D", "Plan TD3", "Max Totales", etc.
- NUNCA copiar el texto largo del PDF como "PLAN B RC.PERD TOTAL Accid. Inc. y Robo"
- El nombre limpio está en la BASE DE CONOCIMIENTO

── COBERTURAS (campo "cubre") ──
- Copiar EXACTAMENTE los items del campo "cubre" de la BASE DE CONOCIMIENTO para ese plan
- NUNCA agregar coberturas extras que aparezcan en el PDF como beneficios generales
- FedPat — estos textos NO van en "cubre": asistencia en viaje, accidentes personales, gestoría, asesoramiento legal, cristales, parabrisas, cerraduras — son beneficios generales de la compañía
- El Norte — estos textos NO van en "cubre": FAMILIA PROTEGIDA, SOS, adicionales
- La grúa NUNCA va en "cubre" — va en el campo "grua_km"

── GRÚA ──
- El Norte: buscar "SOS XXXkm" en ADICIONALES → grua_km = "300km" (el número que figure)
- FedPat: si dice "CON SERV. DE GRUA" → grua_km = "incluida" — EXCEPTO Plan B2, donde grua_km = "100km"
- Sancor: si dice "Asistencia al Vehículo y Personas" → grua_km = "incluida" — EXCEPTO para Max 1 que siempre es grua_km = null
- Si no menciona grúa → grua_km = null

── AJUSTE AUTOMÁTICO ──
- El Norte: buscar "Ajuste automático: XX%" → ajuste_automatico = true
- FedPat: la fila "AJUSTE AUTOMATICO SUMA ASEG." está en la tabla AUTOMOTOR (código a la izquierda, descripción a la derecha). Copiar la descripción EXACTA de esa fila en ajuste_automatico_texto (ej: "NO APLICA"). NO confundir con la fila "RC AMPLIADA", que puede decir "100 % de ajuste" y no tiene relación. Si la descripción dice "NO APLICA" → ajuste_automatico = false; solo es true si la descripción indica un ajuste real
- El Norte y Sancor: ajuste_automatico_texto = null
- Sancor: la línea "Contempla Ajuste Automático Sumas Aseguradas" aparece como nota general del documento — NO la uses para ajuste_automatico. Para Sancor ajuste_automatico = false siempre salvo que esté indicado explícitamente dentro del detalle del plan cotizado.
- Si no figura explícitamente → ajuste_automatico = false
- IMPORTANTE: el ajuste automático NO es una franquicia. Son conceptos distintos. No pongas franquicia_valor cuando encuentres ajuste automático.

── FRANQUICIA / DEDUCIBLE ──
- La franquicia es el monto que paga el asegurado de su bolsillo ante un siniestro parcial
- Solo tienen franquicia real: Norte Plan D, FedPat Plan TD3, Sancor Todo Riesgo
- FedPat: si "FRANQUICIA POR DAÑO" dice "No Aplica" o "$0" → franquicia_tipo = null, franquicia_valor = null, franquicia_monto = null
- FedPat TD3: buscar el porcentaje real de franquicia → franquicia_tipo = "porcentaje", franquicia_valor = "5%" (el % que figure), franquicia_monto = "$500.000" (el monto en $ que figure junto a la descripción de franquicia, si está)
- El Norte D: buscar monto fijo de franquicia → franquicia_tipo = "fija", franquicia_valor = "$700.000" (el monto que figure), franquicia_monto = null
- Sancor Todo Riesgo: buscar la línea "Deducible" o "Franquicia/Deduc." del plan (NO la del pie general) → franquicia_tipo = "porcentaje", franquicia_valor = "2%" (el % que figure), franquicia_monto = "$166.662" (el monto en $ que figure junto al porcentaje, si está)
- Para TODOS los demás planes → franquicia_tipo = null, franquicia_valor = null, franquicia_monto = null
- Las aclaraciones generales de Sancor sobre "Franquicia/Deduc. Robo Parcial" al pie NO son franquicia del plan

── PRECIOS EL NORTE ──
- El PDF muestra columnas: Contado | Financiado | 4 Cuotas de
- precio_contado = columna "Contado" (ej: "$220.984")
- precio_cuatrimestral = columna "4 Cuotas de" — es el valor de CADA cuota (ej: "$60.680")
- El valor "Financiado" (total financiado) NO va en ningún campo — ignorarlo
- precio_semestral = null, precio_mensual = null

── PRECIOS FEDPAT ──
- El PDF muestra: "6 cuotas de $XXXXX" y "contado $XXXXXX"
- precio_semestral = valor de CADA cuota (ej: "$73.320")
- precio_contado = monto contado (ej: "$415.296")
- precio_cuatrimestral = null, precio_mensual = null

── PRECIOS SANCOR ──
- El PDF muestra: "Importe Mensual: $XX.XXX,XX"
- precio_mensual = importe mensual CON decimales tal como figura en el PDF (ej: "$60.168,29") — el backend se encarga de redondear
- precio_contado = null, precio_cuatrimestral = null, precio_semestral = null
- TODAS las compañías (Norte, FedPat, Sancor): si el PDF muestra el monto de Responsabilidad Civil, reemplazar "Responsabilidad Civil" en el array cubre por "Responsabilidad Civil $XXX.XXX.XXX" con el monto extraído del PDF (sin decimales, con puntos de miles). Ej: "$520.000.000,00" → "Responsabilidad Civil $520.000.000". Para FedPat buscar "Limite Resp. Civil $", para Norte buscar "Responsabilidad Civil $", para Sancor buscar el monto en la tabla de coberturas.

── TODO RIESGO ──
- todo_riesgo = true ÚNICAMENTE: Norte D, FedPat TD3, Sancor Todo Riesgo
- todo_riesgo = false para todos los demás planes sin excepción (incluyendo Sancor Max 6 y Max Premium)

- Sancor Max 1: campo "beneficios" = ["Asistencia Legal","Muerte Accidental","Invalidez por accidente","Asistencia Médico Farmacéutica"] — siempre fijo
- Resto de planes: "beneficios" = []

── SOLO TARJETA CRÉDITO ──
- solo_tarjeta_credito = true ÚNICAMENTE: Norte A (auto), FedPat A4 (auto)
- Para motos: solo_tarjeta_credito = false siempre, sin excepción

── NÚMERO DE COTIZACIÓN ──
- El número de cotización va DENTRO de cada cobertura, no en la raíz
- Si el PDF tiene varias coberturas, todas comparten el mismo número de cotización de ese PDF
- El Norte: número junto a "Cotización" (ej: "3.301.449")
- FedPat: número junto a "Cotización" (ej: "286667905")
- Sancor: número junto a "Cotización" (ej: "0190753302")

Si el PDF tiene varias coberturas, crear una entrada por cada una con id único.
RECORDÁ: Solo extraé lo que está en el PDF. No inventes, no completés, no agregués nada extra.`;
}

// ─────────────────────────────────────────────
// GENERAR MENSAJE WHATSAPP — armado en backend sin Gemini
// ─────────────────────────────────────────────
// FedPat: si la fila del PDF dice "NO APLICA", no hay ajuste automático aunque el modelo haya marcado true
function tieneAjusteAutomatico(cob) {
  if (!cob || !cob.ajuste_automatico) return false;
  if (cob.compania === 'fedpat' && /no\s*aplica/i.test(cob.ajuste_automatico_texto || '')) return false;
  return true;
}

// FedPat B2: la asistencia mecánica es siempre de cercanía hasta 100 km (circular 447),
// aunque el modelo haya devuelto "incluida". Si el PDF no trae grúa (null), no se agrega.
function kmGrua(cob) {
  if (cob.compania === 'fedpat' && cob.codigo === 'B2' && cob.grua_km) return '100km';
  return cob.grua_km;
}

async function generarMensaje(req, res, apiKey) {
  const { vehiculo, coberturas, nombreCliente, tipoPrecio } = req.body;
  // tipoPrecio: { norte: 'cuotas'|'contado', fedpat: 'cuotas'|'contado', sancor: 'mensual' }
  const modoNorte  = (tipoPrecio?.norte  || 'cuotas');
  const modoFedpat = (tipoPrecio?.fedpat || 'cuotas');
  // adicionales: { fedpat: ['ap_familiares', ...] } — adicionales Asegura2 tildados en la pantalla (solo autos)
  const adicionalesFedpat = Array.isArray(req.body.adicionales?.fedpat) ? req.body.adicionales.fedpat : [];

  const nombre = nombreCliente || 'cliente';
  const esMoto = vehiculo?.tipo_vehiculo === 'moto';
  const labelVehiculo = esMoto ? 'moto' : 'vehículo';
  const companias = [...new Set(coberturas.map(c => c.compania))];
  const hayMultiCompania = companias.length > 1;
  const E = {
    saludo:  '\uD83D\uDC4B',  // 👋
    auto:    '\uD83D\uDE97',  // 🚗
    cotiz:   '\uD83D\uDCCB',  // 📋
    escudo:  '\uD83D\uDEE1',  // 🛡️
    estrella:'\u2B50',        // ⭐
    check:   '\u2705',        // ✅
    dinero:  '\uD83D\uDCB0',  // 💰
    franq:   '\uD83D\uDCCC',  // 📌
    tarjeta: '\uD83D\uDCB3',  // 💳
    banco:   '\uD83C\uDFE6',  // 🏦
    fecha:   '\uD83D\uDCC5',  // 📅
    ok:      '\uD83D\uDC4D',  // 👍
    sonrisa: '\uD83D\uDE0A',  // 😊
    maletin: '\uD83D\uDCBC',  // 💼
    mp:      '\uD83D\uDCF1',  // 📱
    norte:   '\uD83D\uDD35',  // 🔵
    fedpat:  '\uD83D\uDD34',  // 🔴
    sancor:  '\uD83D\uDFE3',  // 🟣
    moto:    '\uD83C\uDFCD\uFE0F', // 🏍️
  };

  const EMOJI_COMP = { norte: E.norte, fedpat: E.fedpat, sancor: E.sancor };
  const NOMBRE_COMP = { norte: 'El Norte Seguros', fedpat: 'Federación Patronal', sancor: 'Sancor Seguros' };

  let msg = '';

  // ── ENCABEZADO ──
  if (!hayMultiCompania) {
    const comp = companias[0];
    msg += `${E.saludo} *¡Hola ${nombre}!* Te paso la cotización de *${NOMBRE_COMP[comp]}* para tu ${labelVehiculo}:\n\n`;
  } else {
    msg += `${E.saludo} *¡Hola ${nombre}!* Te paso la cotización para tu ${labelVehiculo}:\n\n`;
  }

  const descVehiculo = vehiculo.descripcion
    .replace(/\bvolkswagen\s+vw\b/gi, 'Volkswagen')
    .replace(/\bvw\s+volkswagen\b/gi, 'Volkswagen');
  msg += `${esMoto ? E.moto : E.auto} *${descVehiculo.toUpperCase()}*\n`;

  if (!hayMultiCompania) {
    const numCot = coberturas[0]?.numero_cotizacion || null;
    if (numCot) msg += `${E.cotiz} *Cotización N° ${numCot}*\n`;
  }
  msg += '\n';

  // ── COBERTURAS POR COMPAÑÍA ──
  for (const comp of companias) {
    const cobsDeComp = coberturas.filter(c => c.compania === comp);
    const numCotComp = cobsDeComp[0]?.numero_cotizacion || null;

    if (hayMultiCompania) {
      msg += `${EMOJI_COMP[comp]} *${NOMBRE_COMP[comp].toUpperCase()}*\n`;
      if (numCotComp) msg += `${E.cotiz} *Cotización N° ${numCotComp}*\n`;
      msg += '\n';
    }

    const hayPlanSoloTarjeta = cobsDeComp.some(c => c.solo_tarjeta_credito === true);
    const hayPlanesNormales  = cobsDeComp.some(c => c.solo_tarjeta_credito !== true);

    const codsToRiesgo = cobsDeComp
      .filter(c => c.todo_riesgo === true)
      .map(c => c.codigo);
    const hayMultiTodoRiesgoMismoCodigo = codsToRiesgo.length > 1 &&
      codsToRiesgo.every(cod => cod === codsToRiesgo[0]);

    const EMOJI_COBER = {
      'Daños Parciales por Accidente':              '🚗',
      'Daños por accidente':                        '🚗',
      'Daños totales por accidente':                '🚗',
      'Robo/Hurto e Incendio Total y Parcial':      '🔒🔥',
      'Robo/Hurto e Incendio Total':                '🔒🔥',
      'Robo/Hurto e Incendio':                      '🔒🔥',
      'Pérdida Total por Incendio':                 '🔥',
      'Destrucción Total por Accidente':            '💥',
      'Destrucción Total':                          '💥',
      'Responsabilidad Civil':                      '🛡️',
      'Responsabilidad Civil límite máximo':        '🛡️',
      'Cristales y Cerraduras':                     '🪟',
      'Cristales, lunetas, parabrisas y Cerraduras':'🪟',
      'Cristales':                                  '🪟',
      'Cerraduras':                                 '🔑',
      'Granizo':                                    '🌨️',
      'Inundación':                                 '🌊',
      'Asistencia al vehículo':                     '🔧',
      'Asistencia completa':                        '🔧',
      'Asistencia en viaje':                        '🚑',
      'Extensión a países limítrofes':              '🌍',
    };

    const getEmojiCober = (item) => {
      if (EMOJI_COBER[item]) return EMOJI_COBER[item];
      const clave = Object.keys(EMOJI_COBER).find(k => item.startsWith(k));
      return clave ? EMOJI_COBER[clave] : null;
    };

    if (hayMultiTodoRiesgoMismoCodigo) {
      const primera = cobsDeComp.find(c => c.todo_riesgo === true);
      msg += `${E.estrella} *Todo Riesgo*\n`;
      const itemsCubreTR = (primera.cubre || []).map(item => {
        const emoji = getEmojiCober(item);
        return emoji ? `${emoji} ${item}` : item;
      });
      if (primera.grua_km) {
        const kmLabel = kmGrua(primera) === 'incluida' ? '' : ` ${kmGrua(primera)}`;
        itemsCubreTR.push(`\uD83D\uDD27 Asistencia con gr\u00faa${kmLabel}`);
      }
      msg += `${E.check} ${itemsCubreTR.join(' + ')}\n`;
      if (tieneAjusteAutomatico(primera)) {
        msg += `\uD83D\uDCC8 *Suma asegurada con ajuste autom\u00e1tico*\n`;
      }
      msg += '\n';
    }

    for (const [idx, cob] of cobsDeComp.entries()) {
      const esRecomendado  = cob.todo_riesgo === true;
      const esSoloTarjeta  = cob.solo_tarjeta_credito === true;
      const esUnica        = cobsDeComp.length === 1;
      const numOpcion      = idx + 1;

      let nombrePlan;
      if (esRecomendado) {
        if (cob.franquicia_valor) {
          if (cob.franquicia_tipo === 'fija') {
            nombrePlan = `Todo Riesgo \u2014 Franquicia Fija ${cob.franquicia_valor}`;
          } else if (cob.compania === 'sancor') {
            const montoLabel = cob.franquicia_monto ? ` (${cob.franquicia_monto})` : '';
            nombrePlan = `Todo Riesgo \u2014 Deducible ${cob.franquicia_valor}${montoLabel}`;
          } else {
            const montoLabel = cob.franquicia_monto ? ` (${cob.franquicia_monto})` : '';
            nombrePlan = `Todo Riesgo \u2014 Franquicia ${cob.franquicia_valor}${montoLabel}`;
          }
        } else {
          nombrePlan = 'Todo Riesgo';
        }
      } else {
        nombrePlan = cob.nombre;
      }

      if (hayMultiTodoRiesgoMismoCodigo && esRecomendado) {
        let franqLabel;
        if (cob.franquicia_tipo === 'fija') {
          franqLabel = `Franquicia Fija ${cob.franquicia_valor}`;
        } else if (cob.compania === 'sancor') {
          const montoLabel = cob.franquicia_monto ? ` (${cob.franquicia_monto})` : '';
          franqLabel = `Deducible ${cob.franquicia_valor}${montoLabel}`;
        } else {
          const montoLabel = cob.franquicia_monto ? ` (${cob.franquicia_monto})` : '';
          franqLabel = `Franquicia ${cob.franquicia_valor}${montoLabel}`;
        }
        msg += `${E.franq} *Opci\u00f3n ${numOpcion} \u2014 ${franqLabel}*\n`;
        msg += buildPrecioLinea(cob, E, modoNorte, modoFedpat);
        msg += aplicarEspaciadoFrase(buildFrasePrecioFijo(comp, E, modoNorte, modoFedpat));
        msg += '\n';
        continue;
      }

      if (esUnica) {
        msg += `${esRecomendado ? E.estrella : E.escudo} *${nombrePlan}*\n`;
      } else {
        msg += `${esRecomendado ? E.estrella : E.escudo} *Opci\u00f3n ${numOpcion} \u2014 ${nombrePlan}*\n`;
      }

      const itemsCubre = (cob.cubre || []).map(item => {
        const emoji = getEmojiCober(item);
        return emoji ? `${emoji} ${item}` : item;
      });
      if (cob.grua_km) {
        const kmLabel = kmGrua(cob) === 'incluida' ? '' : ` ${kmGrua(cob)}`;
        itemsCubre.push(`\uD83D\uDD27 Asistencia con gr\u00faa${kmLabel}`);
      }
      msg += `${itemsCubre.join(' + ')}\n`;

      if (tieneAjusteAutomatico(cob) && !esSoloTarjeta) {
        msg += `\uD83D\uDCC8 *Suma asegurada con ajuste autom\u00e1tico*\n`;
      }

      if (!esRecomendado && cob.franquicia_valor) {
        if (cob.franquicia_tipo === 'fija') {
          msg += `${E.franq} *Franquicia fija: ${cob.franquicia_valor}*\n`;
        } else if (cob.franquicia_tipo === 'porcentaje') {
          msg += `${E.franq} *Franquicia: ${cob.franquicia_valor} de la suma asegurada*\n`;
        }
      }

      if (comp === 'fedpat' && (!esSoloTarjeta || esMoto)) {
        msg += buildBeneficiosFedpat(cob.codigo, E, esMoto, esMoto ? [] : adicionalesFedpat);
      } else if (comp === 'fedpat' && esSoloTarjeta && !esMoto && lineasAdicionalesFedpat(adicionalesFedpat)) {
        // Planes sin bloque de beneficios (A4): si tildó adicionales, se muestran solos
        msg += `\uD83C\uDF81 *Adicionales incluidos:*\n` + lineasAdicionalesFedpat(adicionalesFedpat) + '\n';
      }

      if (comp === 'norte' && esMoto) {
        msg += buildBeneficiosNorteMoto(E);
      }

      // Sancor Max 1: beneficios primero, precio al final para que el cliente lea todo
      if (comp === 'sancor' && cob.codigo === 'Max 1') {
        msg += buildBeneficiosSancor(cob);
        msg += buildPrecioLinea(cob, E, modoNorte, modoFedpat);
        msg += aplicarEspaciadoFrase(buildFrasePrecioFijo(comp, E, modoNorte, modoFedpat));
        msg += '\n';
      } else {
        msg += buildPrecioLinea(cob, E, modoNorte, modoFedpat);
        msg += aplicarEspaciadoFrase(buildFrasePrecioFijo(comp, E, modoNorte, modoFedpat));
        msg += '\n';
      }

      const esUltimoPlanNormal = hayPlanSoloTarjeta && hayPlanesNormales && !esSoloTarjeta &&
        cobsDeComp.filter(c => !c.solo_tarjeta_credito).slice(-1)[0]?.id === cob.id;
      if (esUltimoPlanNormal) {
        msg += buildBloqueDA(comp, E, cobsDeComp, modoNorte, modoFedpat, esMoto);
      }
    }

    if (!hayPlanSoloTarjeta && !hayMultiTodoRiesgoMismoCodigo) {
      msg += buildBloqueDA(comp, E, cobsDeComp, modoNorte, modoFedpat, esMoto);
    }

    // Vigencia / periodicidad de facturación según la compañía
    msg += `${E.fecha} *Vigencia ${BASE[comp].facturacion}*\n\n`;

    if (hayMultiCompania) msg += '---\n\n';
  }

  // ── CIERRE ──
  msg += `*¿Tenés alguna duda o consulta? ¡Quedo atento!* ${E.sonrisa}${E.ok}\n\n`;
  msg += `${E.maletin} *Christian Sanchez*\n`;
  msg += `_Tu Asesor de Seguros_`;

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).end(Buffer.from(JSON.stringify({ mensaje: msg }), 'utf8'));
}

// ─────────────────────────────────────────────
// HELPER — formatear precio con separador de miles
// ─────────────────────────────────────────────
function formatPrecio(valor) {
  if (!valor) return null;
  const limpio = valor.toString().replace(/[^\d.,]/g, '');
  const num = Math.ceil(parseFloat(limpio.replace(/\./g, '').replace(',', '.')));
  if (isNaN(num)) return valor;
  return '$' + num.toLocaleString('es-AR', { maximumFractionDigits: 0 });
}

function buildPrecioLinea(cob, E, modoNorte = 'cuotas', modoFedpat = 'cuotas') {
  const comp = cob.compania;
  const esSoloTarjeta = cob.solo_tarjeta_credito === true;

  const cuatri  = formatPrecio(cob.precio_cuatrimestral);
  const semest  = formatPrecio(cob.precio_semestral);
  const contado = formatPrecio(cob.precio_contado);
  const mensual = formatPrecio(cob.precio_mensual);

  if (comp === 'norte') {
    if (esSoloTarjeta) {
      if (modoNorte === 'contado') {
        return contado ? `${E.dinero} *Pago único: ${contado}*\n` : '';
      }
      return cuatri ? `${E.tarjeta} *Pago mensual: ${cuatri}* (solo mediante Débito Automático con Tarjeta de Crédito)\n` : '';
    }
    if (modoNorte === 'contado') {
      return contado ? `${E.dinero} *Pago único: ${contado}*\n` : '';
    }
    return cuatri ? `${E.tarjeta} *Pago mensual: ${cuatri}*\n` : '';
  }

  if (comp === 'fedpat') {
    if (esSoloTarjeta) {
      if (modoFedpat === 'contado') {
        return contado ? `${E.dinero} *Pago único: ${contado}*\n` : '';
      }
      return semest ? `${E.tarjeta} *Pago mensual: ${semest}* (solo mediante Débito Automático con Tarjeta de Crédito)\n` : '';
    }
    if (modoFedpat === 'contado') {
      return contado ? `${E.dinero} *Pago único: ${contado}*\n` : '';
    }
    return semest ? `${E.tarjeta} *Pago mensual: ${semest}*\n` : '';
  }

  if (comp === 'sancor') {
    if (!mensual) return '';
    if (cob.codigo === 'Max 1') {
      return `${E.tarjeta} *${mensual}/mes* (solo mediante Débito Automático con Tarjeta de Crédito)\n`;
    }
    return `${E.dinero} *${mensual}/mes*\n`;
  }

  return '';
}

// ─────────────────────────────────────────────
// HELPER — frase de precio fijo (reemplaza a "Vigencia anual")
// Se muestra justo después del precio, solo cuando se cotiza en
// cuotas (Norte = 4 cuotas fijas, FedPat = 6 cuotas fijas).
// Sancor no aplica: factura mensual sin período de cuotas fijo.
// ─────────────────────────────────────────────
function buildFrasePrecioFijo(comp, E, modoNorte = 'cuotas', modoFedpat = 'cuotas') {
  if (comp === 'norte' && modoNorte !== 'contado') {
    return `${E.franq} *Un dato importante: el valor queda fijo durante los 4 meses, así que ya sabés cuánto vas a pagar mes a mes.*\n`;
  }
  if (comp === 'fedpat' && modoFedpat !== 'contado') {
    return `${E.franq} *Un dato importante: el valor queda fijo durante los 6 meses, así que ya sabés cuánto vas a pagar mes a mes.*\n`;
  }
  return '';
}

// Agrega un salto de línea antes de la frase para separarla visualmente
// del precio — solo si la frase existe (evita espacio de más en "contado").
function aplicarEspaciadoFrase(frase) {
  return frase ? '\n' + frase : '';
}

// ─────────────────────────────────────────────
// HELPER — bloque débito automático
// Orden: Mercado Pago primero (línea propia), luego
// Tarjeta de Crédito / CBU débito automático juntos.
// ─────────────────────────────────────────────
function buildBloqueDA(comp, E, cobsDeComp, modoNorte, modoFedpat, esMoto = false) {
  if (comp === 'norte') {
    if (modoNorte === 'contado') return '';
    const soloTarjetaAutoNorte = (cobsDeComp || []).every(c => c.solo_tarjeta_credito === true) && !esMoto;
    if (soloTarjetaAutoNorte) return '';
    return `${E.mp} *Mercado Pago*\n${E.tarjeta} *Tarjeta de Crédito* / ${E.banco} *CBU — Débito automático: siempre al día y 5% adicional de descuento*\n\n`;
  }
  if (comp === 'fedpat') {
    if (modoFedpat === 'contado') return '';
    const soloTarjetaAutoFedpat = (cobsDeComp || []).every(c => c.solo_tarjeta_credito === true) && !esMoto;
    if (soloTarjetaAutoFedpat) return '';
    return `${E.mp} *Mercado Pago*\n${E.tarjeta} *Tarjeta de Crédito* / ${E.banco} *CBU — Débito automático: siempre al día*\n\n`;
  }
  if (comp === 'sancor') {
    const soloMax1 = (cobsDeComp || []).every(c => c.codigo === 'Max 1');
    if (soloMax1) return '';
    return `${E.mp} *Mercado Pago*\n${E.tarjeta} *Tarjeta de Crédito* / ${E.banco} *CBU — Débito automático: siempre al día*\n\n`;
  }
  return '';
}

// ─────────────────────────────────────────────
// HELPER — beneficios exclusivos Sancor Max 1
// ─────────────────────────────────────────────
function buildBeneficiosSancor(cob) {
  const beneficios = cob.beneficios || BASE.sancor.planes['Max 1']?.beneficios || [];
  if (!beneficios.length) return '';

  const EMOJI_BENEF = {
    'Asistencia Legal':                    '\u2696\uFE0F',  // ⚖️
    'Muerte Accidental':                   '\uD83D\uDD4A\uFE0F', // 🕊️
    'Invalidez por accidente':             '\uD83E\uDE7C',  // 🩼
    'Asistencia Médico Farmacéutica':      '\uD83C\uDFE5',  // 🏥
  };

  let bloque = `\uD83C\uDF81 *Beneficio Exclusivo:*\n`;
  for (const item of beneficios) {
    const emoji = EMOJI_BENEF[item] || '';
    bloque += `${emoji} ${item}\n`;
  }
  bloque += '\n';
  return bloque;
}
// Adicionales Asegura2 de FedPat: el PDF no los detalla, se tildan en la pantalla.
// id → línea del mensaje. Mantener sincronizado con ADICIONALES_FEDPAT de index.html.
const ADICIONALES_FEDPAT = {
  ap_familiares: '\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67 Accidentes personales familiares transportados',
};

function lineasAdicionalesFedpat(ids) {
  return (ids || [])
    .filter(id => ADICIONALES_FEDPAT[id])
    .map(id => ADICIONALES_FEDPAT[id] + '\n')
    .join('');
}

function buildBeneficiosFedpat(codigo, E, esMoto = false, adicionales = []) {
  let bloque = `\uD83C\uDF81 *Beneficio Exclusivo FedPat:*\n`;

  if (esMoto) {
    bloque += `\uD83E\uDE7A Accidental Motociclistas: Invalidez $2.000.000 | Muerte Accidental $2.000.000\n`;
    bloque += `\uD83C\uDFE5 Salud para Motociclistas: Fractura de huesos $250.000 | Órtesis y ortopedia $1.600.000\n`;
  } else if (codigo === 'B2') {
    // B2 (RC + Pérdida Total por Incendio): solo beneficios expresados en el plan.
    // Sin Interasegurados y sin mención a robo (el plan no cubre robo).
    bloque += `\uD83E\uDE7A Accidentes personales conductor\n`;
    bloque += `\uD83D\uDCCB Gestoría en caso de destrucción total\n`;
    bloque += `\u2696\uFE0F Asesoramiento legal 24hs\n`;
  } else {
    const esCFull = ['CF', 'TD3'].includes(codigo);
    bloque += `\uD83D\uDEE1\uFE0F Interasegurados \uD83D\uDE97\uD83D\uDCA5\uD83D\uDE97\n`;
    bloque += `\uD83E\uDE7A Accidentes personales ${esCFull ? 'conductor y asegurado' : 'conductor'}\n`;
    bloque += `\uD83D\uDCCB Gestoría en caso de robo o destrucción total\n`;
    bloque += `\u2696\uFE0F Asesoramiento legal 24hs\n`;
  }

  if (!esMoto) bloque += lineasAdicionalesFedpat(adicionales);

  bloque += '\n';
  return bloque;
}

function buildBeneficiosNorteMoto(E) {
  let bloque = `\uD83C\uDF81 *Beneficio Exclusivo El Norte:*\n`;
  bloque += `\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67 Familia Protegida — cobertura duplicada para el grupo familiar\n`;
  bloque += '\n';
  return bloque;
}
