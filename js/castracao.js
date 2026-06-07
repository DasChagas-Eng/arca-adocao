/**
 * castracao.js — Fluxo de agendamento de castração gratuita
 * Telas: Dados (tutor + animal) → Agendamento → Confirmação
 * Usado exclusivamente em castracao.html
 */

/* ── Constantes ───────────────────────────────────────────── */
const _cMESES_PT  = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const _cMESES_ABR = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const _cONG_ADDR  = 'Rua Exemplo, 123 – Sede Principal';
const _cONG_TEL   = '(27) 3291-2399';
const _cSTORAGE   = 'arca_castracao';

/* ── Estado do calendário ─────────────────────────────────── */
const _cHoje = new Date();
let _cCalAno  = _cHoje.getFullYear();
let _cCalMes  = _cHoje.getMonth();
let _cDiaSel  = _cHoje.getDate();
let _cHoraSel = '08:00';
let _cAgendamento = null; // dados do tutor + animal após etapa 1

/* ── SVG Icons ────────────────────────────────────────────── */
const _cWARN  = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
const _cCHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

/* ── Utilitários ──────────────────────────────────────────── */
function _cEsc(v) {
  return String(v || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ── Troca de telas ───────────────────────────────────────── */
function _cstIrParaTela(id) {
  document.querySelectorAll('.cad-screen').forEach(s => s.classList.remove('active'));
  const tela = document.getElementById(id);
  if (tela) tela.classList.add('active');
  window.scrollTo(0, 0);
  _cAtualizarStepper(id);
}

function _cAtualizarStepper(telaId) {
  const mapa = { 'cst-screen-form': 1, 'cst-screen-agenda': 2, 'cst-screen-confirm': 3 };
  const etapa = mapa[telaId] || 1;
  document.querySelectorAll('[data-step-item]').forEach(el => {
    const n = parseInt(el.dataset.stepItem);
    el.classList.toggle('active', n === etapa);
    el.classList.toggle('done', n < etapa);
  });
  const stepper = document.querySelector('.cad-stepper');
  if (stepper) stepper.style.display = etapa === 3 ? 'none' : '';
}

/* ── Etapa 1: Formulário ──────────────────────────────────── */
function _cSetupFormulario() {
  const form = document.querySelector('[data-castracao-form]');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    // Campos obrigatórios (petNotes é opcional)
    const campos = ['tutorName','tutorPhone','tutorEmail','tutorBairro','petName','petSpecies','petSex','petAge','petSize','petWeight'];
    const faltando = campos.filter(f => !String(data[f] || '').trim());

    if (faltando.length) {
      _cMostrarMsgForm('Preencha todos os campos obrigatórios antes de continuar.', 'error');
      return;
    }

    // Validação simples de e-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.tutorEmail.trim())) {
      _cMostrarMsgForm('Digite um e-mail válido.', 'error');
      return;
    }

    _cAgendamento = {
      tutorName:  data.tutorName.trim(),
      tutorPhone: data.tutorPhone.trim(),
      tutorEmail: data.tutorEmail.trim(),
      tutorBairro: data.tutorBairro.trim(),
      petName:    data.petName.trim(),
      petSpecies: data.petSpecies,
      petSex:     data.petSex,
      petAge:     data.petAge.trim(),
      petSize:    data.petSize,
      petWeight:  data.petWeight.trim(),
      petNotes:   (data.petNotes || '').trim(),
    };

    _cstIrParaTela('cst-screen-agenda');
    _cRenderCalendario();
    _cAtualizarResumo();
  });
}

function _cMostrarMsgForm(msg, tipo) {
  const box = document.querySelector('[data-form-message]');
  if (!box) return;
  const icon = tipo === 'success' ? _cCHECK : _cWARN;
  box.innerHTML = `${icon}<span>${_cEsc(msg)}</span>`;
  box.className = `form-message ${tipo} is-visible`;
}

/* ── Etapa 2: Calendário ──────────────────────────────────── */
function _cRenderCalendario() {
  const primeiroDia = new Date(_cCalAno, _cCalMes, 1).getDay();
  const diasNoMes   = new Date(_cCalAno, _cCalMes + 1, 0).getDate();
  const diasAnt     = new Date(_cCalAno, _cCalMes, 0).getDate();
  const totalCelulas = Math.ceil((primeiroDia + diasNoMes) / 7) * 7;

  const label = document.getElementById('cst-month-label');
  if (label) label.textContent = `${_cMESES_ABR[_cCalMes]} ${_cCalAno}`;

  const cont = document.getElementById('cst-cal-days');
  if (!cont) return;
  cont.innerHTML = '';

  for (let i = primeiroDia - 1; i >= 0; i--) {
    const cell = _cMkCell();
    cell.appendChild(_cMkDia(diasAnt - i, 'dim'));
    cont.appendChild(cell);
  }

  for (let d = 1; d <= diasNoMes; d++) {
    const cell = _cMkCell();
    const cls  = d === _cDiaSel ? 'sel' : '';
    const dia  = _cMkDia(d, cls);
    const _d   = d;
    dia.addEventListener('click', () => { _cDiaSel = _d; _cRenderCalendario(); _cAtualizarResumo(); });
    cell.appendChild(dia);
    cont.appendChild(cell);
  }

  let nd = 1;
  for (let i = primeiroDia + diasNoMes; i < totalCelulas; i++) {
    const cell = _cMkCell();
    cell.appendChild(_cMkDia(nd++, 'dim'));
    cont.appendChild(cell);
  }
}

function _cMkCell() { const c = document.createElement('div'); c.className = 'cal-cell'; return c; }
function _cMkDia(n, extra) { const d = document.createElement('div'); d.className = 'cal-day' + (extra ? ' ' + extra : ''); d.textContent = n; return d; }

function _cMudarMes(delta) {
  _cCalMes += delta;
  if (_cCalMes > 11) { _cCalMes = 0; _cCalAno++; }
  if (_cCalMes <  0) { _cCalMes = 11; _cCalAno--; }
  _cDiaSel = 1;
  _cRenderCalendario();
  _cAtualizarResumo();
}

function _cSelecionarHora(btn) {
  _cHoraSel = btn.dataset.time;
  document.querySelectorAll('#cst-screen-agenda .tslot').forEach(b => b.classList.toggle('sel', b === btn));
  _cAtualizarResumo();
}

function _cAtualizarResumo() {
  const labelData = document.getElementById('cst-slot-date-label');
  if (labelData) labelData.textContent = `${_cDiaSel} de ${_cMESES_PT[_cCalMes]}`;

  const labelEscolha = document.getElementById('cst-choice-datetime');
  if (labelEscolha) labelEscolha.textContent = `${_cDiaSel} de ${_cMESES_PT[_cCalMes]} de ${_cCalAno} às ${_cHoraSel}`;
}

/* ── Etapa 3: Confirmação ─────────────────────────────────── */
function _cConfirmarAgendamento() {
  const protocolo  = '#CAST-' + Math.floor(10000 + Math.random() * 90000);
  const dataStr    = `${_cDiaSel} de ${_cMESES_PT[_cCalMes]} de ${_cCalAno} às ${_cHoraSel}`;
  const animalNome = _cAgendamento ? `${_cAgendamento.petName} (${_cAgendamento.petSpecies})` : '—';
  const tutorNome  = _cAgendamento ? _cAgendamento.tutorName : '—';

  localStorage.setItem(_cSTORAGE, JSON.stringify({
    protocolo, data: dataStr, animal: animalNome, tutor: tutorNome,
    endereco: _cONG_ADDR, dados: _cAgendamento
  }));

  const elProtocolo = document.getElementById('cst-confirm-protocolo');
  const elAnimal    = document.getElementById('cst-confirm-animal');
  const elData      = document.getElementById('cst-confirm-data');
  const elTutor     = document.getElementById('cst-confirm-tutor');
  if (elProtocolo) elProtocolo.textContent = protocolo;
  if (elAnimal)    elAnimal.textContent    = animalNome;
  if (elData)      elData.textContent      = dataStr;
  if (elTutor)     elTutor.textContent     = tutorNome;

  _cstIrParaTela('cst-screen-confirm');
}

function _cVoltarParaAgenda() {
  _cstIrParaTela('cst-screen-agenda');
}

function _cBaixarComprovante() {
  const raw   = localStorage.getItem(_cSTORAGE);
  const dados = raw ? JSON.parse(raw) : { protocolo: '—', data: '—', animal: '—', tutor: '—', endereco: _cONG_ADDR };
  const texto = [
    'Comprovante de Agendamento de Castração - ARCA',
    '==============================================',
    `Protocolo : ${dados.protocolo}`,
    `Tutor     : ${dados.tutor}`,
    `Animal    : ${dados.animal}`,
    `Data/Hora : ${dados.data}`,
    `Endereco  : ${dados.endereco}`,
    `Contato   : ${_cONG_TEL}`,
    '',
    'O animal deve estar em jejum de 8 horas.',
    'Traga a carteira de vacinacao, se disponivel.',
  ].join('\n');

  const blob = new Blob([texto], { type: 'text/plain' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `castracao-${(dados.protocolo || '').replace(/[#]/g, '')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ── Expor funções globais (usadas via onclick no HTML) ───── */
window.cstMudarMes          = _cMudarMes;
window.cstSelecionarHora    = _cSelecionarHora;
window.cstConfirmar         = _cConfirmarAgendamento;
window.cstVoltarAgenda      = _cVoltarParaAgenda;
window.cstBaixarComprovante = _cBaixarComprovante;
window._cstIrParaTela       = _cstIrParaTela;

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  _cSetupFormulario();
  document.querySelectorAll('#cst-screen-agenda .tslot').forEach(b => {
    if (b.dataset.time === _cHoraSel) b.classList.add('sel');
  });
});
