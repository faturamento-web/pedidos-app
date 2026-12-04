// Google Apps Script - ponte entre o app e as pastas do Drive.
// Cole este código em script.google.com, preencha os 3 IDs e implante como "App da Web".
const PASTA_NOVOS = 'COLE_AQUI_O_ID_DA_PASTA_PEDIDOS_NOVOS';
const PASTA_RECEBIDOS = 'COLE_AQUI_O_ID_DA_PASTA_PEDIDOS_RECEBIDOS';
const PASTA_ATUALIZ = 'COLE_AQUI_O_ID_DA_PASTA_ATUALIZACOES';

function doGet() { return ContentService.createTextOutput('ok'); }

function doPost(e) {
  let r;
  try { r = tratar(JSON.parse(e.postData.contents)); }
  catch (x) { r = { ok: false, e: String(x.message || x) }; }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

function arq(pasta, nome) {
  const it = DriveApp.getFolderById(pasta).getFilesByName(nome);
  return it.hasNext() ? it.next() : null;
}

function existe(pasta, nome) {
  const base = nome.replace(/\.txt$/, '');
  return DriveApp.getFolderById(pasta).searchFiles("title contains '" + base + "'").hasNext();
}

function tratar(b) {
  if (b.a == 'ping') {
    return { ok: true, novos: DriveApp.getFolderById(PASTA_NOVOS).getName(), atu: DriveApp.getFolderById(PASTA_ATUALIZ).getName() };
  }
  const u = String(b.u || '').toLowerCase();
  if (!/^[a-z0-9._-]{1,20}$/.test(u)) throw new Error('Usuário inválido.');
  const c = CacheService.getScriptCache(), k = 'f_' + u, f = Number(c.get(k) || 0);
  if (f >= 10) throw new Error('Muitas tentativas. Aguarde 15 minutos.');
  const a = arq(PASTA_ATUALIZ, 'ATUALIZACAO_' + u + '.txt');
  if (!a) throw new Error('Usuário sem arquivo de atualização.');
  const txt = a.getBlob().getDataAsString('UTF-8');
  const m = txt.match(/^U\|[^|]*\|[^|]*\|[^|]*\|([0-9a-fA-F]{64})\|/m);
  if (!m || m[1].toLowerCase() != String(b.h || '').toLowerCase()) {
    c.put(k, f + 1, 900);
    throw new Error('Usuário ou senha inválidos.');
  }
  c.remove(k);
  if (b.a == 'atu') return { ok: true, txt: txt };
  if (b.a == 'ped') {
    const n = String(b.nome || '');
    if (!new RegExp('^' + u + '_\\d+_\\d{8}\\.txt$').test(n)) throw new Error('Nome de arquivo inválido.');
    const t = String(b.txt || '');
    if (t.length > 200000) throw new Error('Arquivo grande demais.');
    if (existe(PASTA_NOVOS, n) || existe(PASTA_RECEBIDOS, n)) return { ok: true, dup: true };
    DriveApp.getFolderById(PASTA_NOVOS).createFile(n, t, MimeType.PLAIN_TEXT);
    return { ok: true };
  }
  throw new Error('Ação inválida.');
}
