const MONTHS_PT  = ['Janeiro','Fevereiro','Marco','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const MONTHS_ABR = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const ONG_ADDRESS = 'Rua Exemplo, 123 - Sede Principal';
const STORAGE_KEY = 'arca_delivery_schedule';

const today = new Date();
let calYear  = today.getFullYear();
let calMonth = today.getMonth();
let selDay   = today.getDate();
let selTime  = '14:00';

// ── Calendar ─────────────────────────────────────────────
function renderCalendar() {
  const firstDow   = new Date(calYear, calMonth, 1).getDay();
  const daysInMon  = new Date(calYear, calMonth + 1, 0).getDate();
  const daysInPrev = new Date(calYear, calMonth, 0).getDate();
  const totalCells = Math.ceil((firstDow + daysInMon) / 7) * 7;

  document.getElementById('month-label').textContent =
    `${MONTHS_ABR[calMonth]} ${calYear}`;

  const container = document.getElementById('cal-days');
  container.innerHTML = '';

  for (let i = firstDow - 1; i >= 0; i--) {
    const cell = mkCell();
    cell.appendChild(mkDay(daysInPrev - i, 'dim'));
    container.appendChild(cell);
  }

  for (let d = 1; d <= daysInMon; d++) {
    const cell = mkCell();
    const cls  = d === selDay ? 'sel' : '';
    const day  = mkDay(d, cls);
    const _d   = d;
    day.addEventListener('click', () => {
      selDay = _d;
      renderCalendar();
      updateSummary();
    });
    cell.appendChild(day);
    container.appendChild(cell);
  }

  let nd = 1;
  for (let i = firstDow + daysInMon; i < totalCells; i++) {
    const cell = mkCell();
    cell.appendChild(mkDay(nd++, 'dim'));
    container.appendChild(cell);
  }

  updateSummary();
}

function mkCell() {
  const c = document.createElement('div');
  c.className = 'cal-cell';
  return c;
}

function mkDay(n, extra) {
  const d = document.createElement('div');
  d.className = 'cal-day' + (extra ? ' ' + extra : '');
  d.textContent = n;
  return d;
}

function changeMonth(delta) {
  calMonth += delta;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  if (calMonth <  0) { calMonth = 11; calYear--; }
  selDay = 1;
  renderCalendar();
}

// ── Time slots ───────────────────────────────────────────
function selectTime(btn) {
  selTime = btn.dataset.time;
  document.querySelectorAll('.tslot').forEach(b => b.classList.toggle('sel', b === btn));
  updateSummary();
}

// ── Summary ──────────────────────────────────────────────
function updateSummary() {
  const dateLabel = `${selDay} de ${MONTHS_PT[calMonth]}`;
  const slotLabel = document.getElementById('slot-date-label');
  if (slotLabel) slotLabel.textContent = dateLabel;

  const fullDate = `${selDay} de ${MONTHS_PT[calMonth]} de ${calYear} as ${selTime}`;
  const choiceDT = document.getElementById('choice-date-time');
  if (choiceDT) choiceDT.textContent = fullDate;
}

// ── Screens ──────────────────────────────────────────────
function goToConfirmation() {
  const protocol = '#' + Math.floor(10000 + Math.random() * 90000);
  const dateStr  = `${selDay} de ${MONTHS_PT[calMonth]} de ${calYear} as ${selTime}`;

  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    protocol, date: dateStr, address: ONG_ADDRESS
  }));

  document.getElementById('confirm-protocol').textContent  = protocol;
  document.getElementById('confirm-datetime').textContent  = dateStr;

  document.getElementById('screen-scheduling').classList.remove('active');
  document.getElementById('screen-confirmation').classList.add('active');
  window.scrollTo(0, 0);
}

function goToScheduling() {
  document.getElementById('screen-confirmation').classList.remove('active');
  document.getElementById('screen-scheduling').classList.add('active');
  window.scrollTo(0, 0);
}

// ── Download ─────────────────────────────────────────────
function downloadComprovante() {
  const stored = localStorage.getItem(STORAGE_KEY);
  const data   = stored ? JSON.parse(stored) : { protocol: '—', date: '—', address: ONG_ADDRESS };
  const text   = [
    'Comprovante de Entrega de Animal - ARCA',
    `Protocolo: ${data.protocol}`,
    `Data e horario: ${data.date}`,
    `Endereco da ONG: ${data.address}`,
    'Traga o animal com documentacao de vacinacao, se disponivel.',
  ].join('\n');

  const blob = new Blob([text], { type: 'text/plain' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `entrega-${(data.protocol || '').replace('#', '')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// ── Mobile menus ─────────────────────────────────────────
function setupMenuBtn(btnId, navId) {
  const btn = document.getElementById(btnId);
  const nav = document.getElementById(navId);
  if (btn && nav) btn.addEventListener('click', () => nav.classList.toggle('is-open'));
}

// ── Init ─────────────────────────────────────────────────
(function init() {
  renderCalendar();
  document.querySelectorAll('.tslot').forEach(b => {
    if (b.dataset.time === selTime) b.classList.add('sel');
  });
  setupMenuBtn('menu-btn-1', 'nav-1');
  setupMenuBtn('menu-btn-2', 'nav-2');
})();
