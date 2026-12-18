const http = require('http'), fs = require('fs'), path = require('path');
let pw; try { pw = require(process.env.PLAYWRIGHT_PATH || 'playwright'); } catch (e) { try { pw = require('/opt/node22/lib/node_modules/playwright'); } catch (e2) { console.error('Playwright não encontrado (npm i --no-save playwright).'); process.exit(2); } }
let XLSX_LIB = null; const RAIZ0 = path.join(__dirname, '..'); try { XLSX_LIB = fs.readFileSync(require.resolve('xlsx-js-style/dist/xlsx.bundle.js', { paths: [process.cwd(), RAIZ0, __dirname, process.env.XLSX_PATH || '.'] }), 'utf8'); } catch (e) { /* sem a biblioteca: teste pulado */ }
const RAIZ = path.join(__dirname, '..'), TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
let falhas = 0, passou = 0;
const ok = (c, msg, extra) => { if (c) passou++; else falhas++; console.log((c ? '  PASS ' : '  FAIL ') + msg + (c || extra === undefined ? '' : '  → ' + JSON.stringify(extra).slice(0, 400))); };
const srv = http.createServer((q, s) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html'; const f = path.join(RAIZ, u); if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.statusCode = 404; return s.end(); } s.setHeader('content-type', TIPOS[path.extname(f)] || 'text/plain'); s.end(fs.readFileSync(f)); });
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const browser = await pw.chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await browser.newContext({ viewport: { width: 390, height: 900 }, serviceWorkers: 'block' }), page = await ctx.newPage(), erros = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.route('https://cdn.tailwindcss.com/**', r => r.fulfill({ contentType: 'application/javascript', body: '' }));
  await page.route('**/supabase.js', r => r.abort()); await page.route('https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/**', r => XLSX_LIB ? r.fulfill({ contentType: 'application/javascript', body: XLSX_LIB }) : r.abort()); await page.route('https://cdn.jsdelivr.net/npm/@supabase/**', r => r.abort());
  await page.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await page.waitForTimeout(600);
  console.log('\nEscala do mês em planilha: mesmas seções, cores e mesclagens do PDF');
  if (!XLSX_LIB) { console.log('  SKIP planilha: instale xlsx-js-style (npm i --no-save xlsx-js-style@1.2.0)'); await browser.close(); srv.close(); process.exit(0); }
  const r = await page.evaluate(() => {
    const H = (d, n) => ({ D: { agente: d, supervisor: d }, N: { agente: n, supervisor: n } });
    const s = { instituicao: 'Teste', equipes: [], guardas: [], ancorasHist: [], feriados: [{ data: '2026-11-02', nome: 'Finados' }],
      ciclos: [{ id: 'c1', nome: '12x24x12x72', sequencia: ['D', 'N', 'F', 'F', 'F'], horarios: H(['07:00', '19:00'], ['19:00', '07:00']) }, { id: 'c4', nome: '12x12x12x84', sequencia: ['D', 'D', 'F', 'F', 'F'], horarios: H(['07:00', '19:00'], ['19:00', '07:00']) }] };
    let n = 0; const eq = (id, nome, cicloId, grupo, anc, ag, sup, extra) => { s.equipes.push(Object.assign({ id, nome, cicloId, grupo, exigeSupervisor: !!sup, efetivoMinimo: 2 }, extra || {})); s.ancorasHist.push({ equipeId: id, data: anc, vigencia: '0000-01-01' });
      for (let i = 0; i < ag + (sup ? 1 : 0); i++) { n++; s.guardas.push({ id: 'g' + n, nomeCompleto: 'GUARDA TESTE ' + n, nomeGuerra: 'NOME' + n, nomeEdital: 'NOME' + n, matricula: String(2000 + n), funcao: sup && i === 0 ? 'supervisor' : 'agente', equipeId: id }); } };
    ['ALFA', 'BRAVO'].forEach((nm, i) => { eq('o' + i, nm, 'c1', 'Operacional', '2026-11-0' + (i + 1), 4, true); eq('cm' + i, 'COMON ' + nm, 'c1', 'COMON', '2026-11-0' + (i + 1), 2, false, { vinculo: nm }); });
    eq('p0', 'PPC ALFA', 'c4', 'PPC', '2026-11-01', 3, false); eq('r0', 'ROMU ALFA', 'c4', 'ROMU', '2026-11-01', 3, false);
    state = normalizarEstado(s); _perfilSb = { id: 'u1', nome: 'Teste', login: 'teste', perfil: 'ADMINISTRADOR', ativo: true }; _appPronta = true; _sync.pronto = false; state.assinatura = { nome: 'FULANO', cargo: 'Coordenador', cidade: 'Pinhais' };
    state.transferencias = [{ id: 'tr1', guardaId: 'g4', deId: 'o0', paraId: 'o1', ultimo: '2026-11-12', apresentacao: '2026-11-18', folgaMin: 3, motivo: '', por: '', em: '' }];
    state.horasExtras.push({ id: 'h1', data: '2026-11-19', inicio: '18:00', fim: '00:00', horas: 6, vagas: 4, motivo: '', escalados: [{ guardaId: 'g5' }] });
    state.atividades.push({ id: 'a1', nome: 'Turma de Tiro 01', tipo: 'presencial', inicio: '2026-11-03', fim: '2026-11-04', horaIni: '08:00', horaFim: '17:00', cargaH: 16, vagas: 3, local: 'Sede', retira: true, conta: true, status: 'planejada', participantes: [{ guardaId: 'g5', arranjos: {} }] });
    docIncluirRequal = true; docIncluirExtras = true;
    const wb = planilhaEdital(2026, 10), ws = wb.Sheets[wb.SheetNames[0]], cels = Object.keys(ws).filter(k => k[0] !== '!'), txt = cels.map(k => String(ws[k].v)).join('\n'), out = { aba: wb.SheetNames[0] };
    const acha = t => cels.find(k => String(ws[k].v).startsWith(t));
    out.titulo = /ESCALA DE SERVIÇO/.test(txt) && /Novembro de 2026/.test(txt) && /MUNICÍPIO DE PINHAIS/.test(txt);
    out.cartao = ws[acha('EQUIPE ALFA')].s.fill.fgColor.rgb === '173B66' && ws[acha('EQUIPE ALFA')].s.font.color.rgb === 'FFFFFF' && ws[acha('EQUIPE ALFA')].s.font.bold === true;
    out.secoes = ['SERVIÇO OPERACIONAL', 'POLICIAMENTO PREVENTIVO', 'EQUIPES ROMU', 'TRANSFERÊNCIAS DE EQUIPE', 'HORAS EXTRAS', 'TURMAS DE INSTRUÇÃO', 'CALENDÁRIO DE EQUIPES'].every(t => cels.some(k => String(ws[k].v).startsWith(t)));
    out.nomes = state.guardas.filter(g => g.equipeId === 'o0' && g.funcao === 'agente' && g.id !== 'g4').every(g => txt.includes(g.nomeEdital));
    out.transf = ws[acha('Último plantão em ALFA')].s.font.color.rgb === 'B91C1C' && /EQUIPE|ALFA → BRAVO/.test(txt);
    out.he = /Qui 19\/11\n18H ÀS 00H · 6h/.test(txt) && /NOME5/.test(txt); out.turma = /Turma de Tiro 01/.test(txt) && /banco de horas/.test(txt);
    out.calendario = /FERIADO/.test(txt) && /DOM/.test(txt) && /Dia\s+[A-E]/.test(txt); out.assin = /Pinhais, \d+ de \w+ de \d{4}\./.test(txt) && ws[acha('Pinhais,')].s.alignment.horizontal === 'right';
    out.merges = (ws['!merges'] || []).length > 20 && ws['!cols'].length === 14 && ws['!rows'].length > 40;
    const buf = XLSX.write(wb, { bookType: 'xlsx', type: 'array', bookSST: true }), lido = XLSX.read(new Uint8Array(buf), { type: 'array', cellStyles: true }), w2 = lido.Sheets[lido.SheetNames[0]];
    out.volta = (w2['!merges'] || []).length === ws['!merges'].length && Object.keys(w2).some(k => k[0] !== '!' && String(w2[k].v).includes('EQUIPE ALFA'));
    view = 'docs'; docTab = 'edital'; render(); out.botao = /Planilha \(Excel \/ Google Planilhas\)/.test(document.getElementById('main').innerText);
    docTab = 'boletim'; render(); out.semBotaoBoletim = !/Planilha \(Excel/.test(document.getElementById('main').innerText); docTab = 'edital';
    return out; });
  ok(r.titulo && r.cartao && r.secoes, 'a planilha traz título, cartões azuis das equipes e todas as seções do edital', r);
  ok(r.nomes && r.transf && r.he && r.turma && r.calendario && r.assin, 'nomes, transferência em vermelho, horas extras, turmas, calendário e assinatura com a data à direita', r);
  ok(r.merges && r.volta, 'mesclagens, larguras e alturas existem e sobrevivem à gravação e releitura do .xlsx', r);
  ok(r.botao && r.semBotaoBoletim, 'o botão de planilha aparece no edital (não no boletim)', r);
  ok(erros.length === 0, 'sem erros de JS', erros);
  await browser.close(); srv.close();
  console.log(`\n${falhas ? '❌' : '✅'} ${passou} verificações passaram, ${falhas} falharam`); process.exit(falhas ? 1 : 0);
})().catch(e => { console.error('ERRO no teste:', e); srv.close(); process.exit(2); });
