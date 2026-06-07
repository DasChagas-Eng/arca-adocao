/**
 * cadastro.js — Fluxo unificado: Dados do Animal → Agendamento → Confirmação
 * Usado exclusivamente em cadastro-animal.html
 */

/* ── Constantes ───────────────────────────────────────────── */
const _MESES_PT  = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const _MESES_ABR = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const _ONG_ADDR  = 'Rua Exemplo, 123 – Sede Principal';
const _ONG_TEL   = '(27) 3291-2399';
const _STORAGE   = 'arca_animal_cadastro';

/* ── Estado do calendário ─────────────────────────────────── */
const _hoje = new Date();
let _calAno  = _hoje.getFullYear();
let _calMes  = _hoje.getMonth();
let _diaSel  = _hoje.getDate();
let _horaSel = '14:00';
let _animalCadastrado = null; // dados do animal após etapa 1

/* ── SVG Icons (Style Guide 03) ───────────────────────────── */
const _WARN  = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
const _CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
const _CAL   = `<svg viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;
const _PIN   = `<svg viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;
const _HASH  = `<svg viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2.5" stroke-linecap="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>`;
const _TEL   = `<svg viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.54a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/></svg>`;
const _PAW   = `<svg viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>`;

/* ── Utilitários ──────────────────────────────────────────── */
function _esc(v) {
  return String(v || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ── Troca de telas ───────────────────────────────────────── */
function _irParaTela(id) {
  document.querySelectorAll('.cad-screen').forEach(s => s.classList.remove('active'));
  const tela = document.getElementById(id);
  if (tela) tela.classList.add('active');
  window.scrollTo(0, 0);
  _atualizarStepper(id);
}

function _atualizarStepper(telaId) {
  const mapa = { 'cad-screen-form': 1, 'cad-screen-agenda': 2, 'cad-screen-confirm': 3 };
  const etapa = mapa[telaId] || 1;
  document.querySelectorAll('[data-step-item]').forEach(el => {
    const n = parseInt(el.dataset.stepItem);
    el.classList.toggle('active', n === etapa);
    el.classList.toggle('done', n < etapa);
  });
  // Ocultar stepper na tela de confirmação
  const stepper = document.querySelector('.cad-stepper');
  if (stepper) stepper.style.display = etapa === 3 ? 'none' : '';
}

/* ── Imagem: prévia ao selecionar arquivo ─────────────────── */
function _setupImageUpload() {
  const input       = document.getElementById('img-file-input');
  const placeholder = document.getElementById('img-upload-placeholder');
  const preview     = document.getElementById('img-upload-preview');
  const previewImg  = document.getElementById('img-preview-img');
  const removeBtn   = document.getElementById('img-remove-btn');
  const area        = document.getElementById('img-upload-area');
  if (!input || !area) return;

  function showPreview(file) {
    const reader = new FileReader();
    reader.onload = ev => {
      previewImg.src = ev.target.result;
      placeholder.style.display = 'none';
      preview.style.display = '';
    };
    reader.readAsDataURL(file);
  }

  function clearPreview() {
    input.value = '';
    previewImg.src = '';
    preview.style.display = 'none';
    placeholder.style.display = '';
  }

  input.addEventListener('change', () => {
    if (input.files && input.files[0]) showPreview(input.files[0]);
  });

  removeBtn.addEventListener('click', e => { e.stopPropagation(); clearPreview(); });

  // Clique na área abre o seletor de arquivo
  area.addEventListener('click', e => {
    if (e.target !== removeBtn && !removeBtn.contains(e.target)) input.click();
  });

  // Drag & drop
  area.addEventListener('dragover', e => { e.preventDefault(); area.classList.add('drag-over'); });
  area.addEventListener('dragleave', ()  => area.classList.remove('drag-over'));
  area.addEventListener('drop', e => {
    e.preventDefault();
    area.classList.remove('drag-over');
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const dt = new DataTransfer();
      dt.items.add(file);
      input.files = dt.files;
      showPreview(file);
    }
  });
}

/* ── Etapa 1: Formulário ──────────────────────────────────── */
const _DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80';

function _setupFormulario() {
  const form = document.querySelector('[data-animal-form]');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const campos = ['name','species','sex','age','size','weight','location','description'];
    const faltando = campos.filter(f => !String(data[f] || '').trim());

    if (faltando.length) {
      _mostrarMsgForm('Preencha todos os campos antes de continuar.', 'error');
      return;
    }

    const baseData = {
      name:        data.name.trim(),
      species:     data.species,
      sex:         data.sex,
      age:         data.age.trim(),
      size:        data.size,
      weight:      data.weight.trim(),
      location:    data.location.trim(),
      description: data.description.trim(),
    };

    const fileInput = form.querySelector('input[type="file"]');
    const file = fileInput?.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        _animalCadastrado = { ...baseData, image: ev.target.result };
        _irParaTela('cad-screen-agenda');
        _renderCalendario();
        _atualizarResumo();
      };
      reader.readAsDataURL(file);
    } else {
      _animalCadastrado = { ...baseData, image: _DEFAULT_IMAGE };
      _irParaTela('cad-screen-agenda');
      _renderCalendario();
      _atualizarResumo();
    }
  });
}

function _mostrarMsgForm(msg, tipo) {
  const box = document.querySelector('[data-form-message]');
  if (!box) return;
  const icon = tipo === 'success' ? _CHECK : _WARN;
  box.innerHTML = `${icon}<span>${_esc(msg)}</span>`;
  box.className = `form-message ${tipo} is-visible`;
}

/* ── Etapa 2: Calendário ──────────────────────────────────── */
function _renderCalendario() {
  const primeiroDia = new Date(_calAno, _calMes, 1).getDay();
  const diasNoMes   = new Date(_calAno, _calMes + 1, 0).getDate();
  const diasAnt     = new Date(_calAno, _calMes, 0).getDate();
  const totalCelulas = Math.ceil((primeiroDia + diasNoMes) / 7) * 7;

  const label = document.getElementById('cad-month-label');
  if (label) label.textContent = `${_MESES_ABR[_calMes]} ${_calAno}`;

  const cont = document.getElementById('cad-cal-days');
  if (!cont) return;
  cont.innerHTML = '';

  // Dias do mês anterior (dim)
  for (let i = primeiroDia - 1; i >= 0; i--) {
    const cell = _mkCell();
    cell.appendChild(_mkDia(diasAnt - i, 'dim'));
    cont.appendChild(cell);
  }

  // Dias do mês atual
  for (let d = 1; d <= diasNoMes; d++) {
    const cell = _mkCell();
    const cls  = d === _diaSel ? 'sel' : '';
    const dia  = _mkDia(d, cls);
    const _d   = d;
    dia.addEventListener('click', () => { _diaSel = _d; _renderCalendario(); _atualizarResumo(); });
    cell.appendChild(dia);
    cont.appendChild(cell);
  }

  // Dias do próximo mês (dim)
  let nd = 1;
  for (let i = primeiroDia + diasNoMes; i < totalCelulas; i++) {
    const cell = _mkCell();
    cell.appendChild(_mkDia(nd++, 'dim'));
    cont.appendChild(cell);
  }
}

function _mkCell() { const c = document.createElement('div'); c.className = 'cal-cell'; return c; }
function _mkDia(n, extra) { const d = document.createElement('div'); d.className = 'cal-day' + (extra ? ' ' + extra : ''); d.textContent = n; return d; }

function _mudarMes(delta) {
  _calMes += delta;
  if (_calMes > 11) { _calMes = 0; _calAno++; }
  if (_calMes <  0) { _calMes = 11; _calAno--; }
  _diaSel = 1;
  _renderCalendario();
  _atualizarResumo();
}

function _selecionarHora(btn) {
  _horaSel = btn.dataset.time;
  document.querySelectorAll('#cad-screen-agenda .tslot').forEach(b => b.classList.toggle('sel', b === btn));
  _atualizarResumo();
}

function _atualizarResumo() {
  const labelData = document.getElementById('cad-slot-date-label');
  if (labelData) labelData.textContent = `${_diaSel} de ${_MESES_PT[_calMes]}`;

  const labelEscolha = document.getElementById('cad-choice-datetime');
  if (labelEscolha) labelEscolha.textContent = `${_diaSel} de ${_MESES_PT[_calMes]} de ${_calAno} às ${_horaSel}`;
}

/* ── Etapa 3: Confirmação ─────────────────────────────────── */
function _confirmarAgendamento() {
  const protocolo  = '#' + Math.floor(10000 + Math.random() * 90000);
  const dataStr    = `${_diaSel} de ${_MESES_PT[_calMes]} de ${_calAno} às ${_horaSel}`;
  const animalNome = _animalCadastrado ? _animalCadastrado.name : '—';

  // Salvar animal no sistema
  if (_animalCadastrado) {
    addAnimal(_animalCadastrado);
  }

  // Persistir dados
  localStorage.setItem(_STORAGE, JSON.stringify({ protocolo, data: dataStr, animal: animalNome, endereco: _ONG_ADDR }));

  // Preencher receipt
  const elProtocolo = document.getElementById('cad-confirm-protocolo');
  const elAnimal    = document.getElementById('cad-confirm-animal');
  const elData      = document.getElementById('cad-confirm-data');
  if (elProtocolo) elProtocolo.textContent = protocolo;
  if (elAnimal)    elAnimal.textContent    = animalNome;
  if (elData)      elData.textContent      = dataStr;

  _irParaTela('cad-screen-confirm');
}

function _voltarParaAgenda() {
  _irParaTela('cad-screen-agenda');
}

function _baixarComprovante() {
  const raw   = localStorage.getItem(_STORAGE);
  const dados = raw ? JSON.parse(raw) : { protocolo: '—', data: '—', animal: '—', endereco: _ONG_ADDR };
  const texto = [
    'Comprovante de Entrega de Animal - ARCA',
    '========================================',
    `Protocolo : ${dados.protocolo}`,
    `Animal    : ${dados.animal}`,
    `Data/Hora : ${dados.data}`,
    `Endereco  : ${dados.endereco}`,
    `Contato   : ${_ONG_TEL}`,
    '',
    'Traga o animal com saude em dia e documentos de vacinacao, se disponivel.',
  ].join('\n');

  const blob = new Blob([texto], { type: 'text/plain' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `comprovante-${(dados.protocolo || '').replace('#', '')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ── Expor funções globais (usadas via onclick no HTML) ───── */
window.cadMudarMes          = _mudarMes;
window.cadSelecionarHora    = _selecionarHora;
window.cadConfirmar         = _confirmarAgendamento;
window.cadVoltarAgenda      = _voltarParaAgenda;
window.cadBaixarComprovante = _baixarComprovante;
window._irParaTela          = _irParaTela;

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Exige login — quem cadastra um animal precisa ter conta
  if (typeof requireLogin === 'function') {
    if (!requireLogin('cadastro-animal.html')) return;
  }
  _setupImageUpload();
  _setupFormulario();
  // Marcar hora padrão no seletor
  document.querySelectorAll('#cad-screen-agenda .tslot').forEach(b => {
    if (b.dataset.time === _horaSel) b.classList.add('sel');
  });
});
