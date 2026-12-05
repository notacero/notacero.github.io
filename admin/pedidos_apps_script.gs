/**
 * Nota Cero · registro de pedidos (Google Apps Script pegado en la hoja "Pedidos Nota Cero").
 * - La web hace POST con cada pedido (queda "Pendiente").
 * - El panel admin (notacero.github.io/?admin=true) hace GET con la clave para listar y cambiar estados.
 * La clave NO está en la web: va en Configuración del proyecto > Propiedades de la secuencia de comandos > ADMIN_KEY.
 * Guía paso a paso: GUIA_PEDIDOS.md
 */
const HOJA = 'Pedidos';
const COLS = ['id', 'fecha', 'nombre', 'instagram', 'productos', 'total', 'entrega', 'lugar', 'pago', 'comentario', 'estado'];
const ESTADOS = ['Pendiente', 'En preparación', 'Entregado'];

// ID de la hoja "Pedidos Nota Cero" (proyecto independiente: con varias cuentas de Google abiertas, el Apps Script de la hoja no abre)
const HOJA_ID = '1XZ9ffQDAy_uF8UMo-s4S49bKru-kDY6w732E7i-A7xg';

function hoja_() {
  const ss = SpreadsheetApp.openById(HOJA_ID);
  let sh = ss.getSheetByName(HOJA);
  if (!sh) { sh = ss.insertSheet(HOJA); sh.appendRow(COLS); sh.setFrozenRows(1); }
  return sh;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
/** texto corto y sin fórmulas (evita que alguien meta "=..." en la hoja) */
function limpio_(v, max) { let s = String(v == null ? '' : v).slice(0, max || 300); if (/^[=+\-@]/.test(s)) s = "'" + s; return s; }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    const id = Utilities.getUuid().slice(0, 8);
    hoja_().appendRow([id, new Date(), limpio_(d.nombre, 60), limpio_(d.ig, 40), limpio_(d.productos, 600),
      Math.max(0, Math.min(1e6, Number(d.total) || 0)), limpio_(d.entrega, 60), limpio_(d.lugar, 80),
      limpio_(d.pago, 40), limpio_(d.coment, 300), 'Pendiente']);
    lock.releaseLock();
    return json_({ ok: true, id: id });
  } catch (err) { return json_({ ok: false, error: String(err) }); }
}

function doGet(e) {
  const p = e.parameter || {};
  const clave = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  if (!clave || p.key !== clave) return json_({ ok: false, error: 'clave' });
  const sh = hoja_();
  if (p.action === 'estado') {
    if (ESTADOS.indexOf(p.estado) < 0) return json_({ ok: false, error: 'estado' });
    if (sh.getLastRow() < 2) return json_({ ok: false, error: 'no existe' });
    const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === p.id) { sh.getRange(i + 2, 11).setValue(p.estado); return json_({ ok: true }); }
    return json_({ ok: false, error: 'no existe' });
  }
  const filas = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, COLS.length).getValues() : [];
  const pedidos = filas.map(r => { const o = {}; COLS.forEach((c, i) => o[c] = r[i] instanceof Date ? r[i].toISOString() : r[i]); return o; }).reverse();
  return json_({ ok: true, pedidos: pedidos });
}

/** Ejecútala una vez desde el editor para autorizar el acceso a la hoja y crear la pestaña Pedidos */
function prepararHoja() { hoja_(); }

/** Crea una clave al azar para el panel admin, la guarda (ADMIN_KEY) y la anota en la pestaña "Clave panel" de la hoja. */
function crearClave() {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  let k = ''; for (let i = 0; i < 10; i++) k += abc[Math.floor(Math.random() * abc.length)];
  PropertiesService.getScriptProperties().setProperty('ADMIN_KEY', k);
  const ss = SpreadsheetApp.openById(HOJA_ID);
  const sh = ss.getSheetByName('Clave panel') || ss.insertSheet('Clave panel');
  sh.clear(); sh.getRange('A1:B3').setValues([['Clave del panel admin', k], ['Panel', 'https://notacero.github.io/?admin=true'], ['Para cambiarla', 'vuelve a ejecutar crearClave en Apps Script']]);
}
