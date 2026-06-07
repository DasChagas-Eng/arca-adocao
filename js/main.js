const ONGS_ADDRESS = "Rua Exemplo, 123 - Sede Principal";
const MONTHS_PT = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

/* ── Icones (Style Guide 03 — 24x24, outline 2px) ───────── */
const STAR_SVG    = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
const PIN_SVG     = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;
const CHECK_SVG   = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
const WARN_SVG    = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
const INFO_SVG    = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
const CHEVRON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>`;

/* ── Ícones inline (header) ─────────────────────────────── */
const USER_ICON   = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
const LOGOUT_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;
const GEAR_ICON   = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
const CLOSE_ICON  = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

document.addEventListener("DOMContentLoaded", () => {
  setupHeader();
  setupMobileMenu();
  setupSlideNav();
  setupHome();
  setupAdoptionList();
  setupPetPage();
  setupLoginPage();
  setupAnimalForm();
  setupSchedulePage();
  setupConfirmationPage();
  setupFavoritesPage();
  setupBackToTop();
});

/* ── Back to Top ── */
function setupBackToTop() {
  const btn = document.getElementById("btt-btn");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 320);
  }, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupHeader() {
  const profileArea = document.querySelector("[data-profile-area]");
  if (!profileArea) return;

  const user = getCurrentUser();

  if (user) {
    const initial = (user.name || "?")[0].toUpperCase();
    profileArea.innerHTML = `
      <button class="nav-avatar" id="nav-avatar-btn" aria-label="Abrir menu do usuário" aria-expanded="false" aria-haspopup="true">
        ${escapeHtml(initial)}
      </button>
      <div class="nav-dropdown" id="nav-dropdown" role="menu">
        <div class="nav-dropdown-head">
          <div class="nav-dd-avatar">${escapeHtml(initial)}</div>
          <div>
            <div class="nav-dd-name">${escapeHtml(user.name)}</div>
            <div class="nav-dd-email">${escapeHtml(user.email)}</div>
          </div>
        </div>
        <div class="nav-dropdown-sep"></div>
        <button class="nav-dd-item" id="open-settings-btn" role="menuitem">
          ${GEAR_ICON}
          Configurações
        </button>
        <div class="nav-dropdown-sep"></div>
        <button class="nav-dd-item nav-dd-item-danger" id="nav-logout-btn" role="menuitem">
          ${LOGOUT_ICON}
          Sair
        </button>
      </div>
    `;

    const avatarBtn  = profileArea.querySelector("#nav-avatar-btn");
    const dropdown   = profileArea.querySelector("#nav-dropdown");

    // Abre/fecha dropdown
    avatarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.toggle("is-open");
      avatarBtn.setAttribute("aria-expanded", isOpen);
    });

    // Fecha ao clicar fora
    document.addEventListener("click", () => {
      dropdown.classList.remove("is-open");
      avatarBtn.setAttribute("aria-expanded", "false");
    });
    dropdown.addEventListener("click", e => e.stopPropagation());

    profileArea.querySelector("#open-settings-btn").addEventListener("click", () => {
      dropdown.classList.remove("is-open");
      openSettingsDrawer();
    });

    profileArea.querySelector("#nav-logout-btn").addEventListener("click", logout);

    // Inicializa o drawer (injetado uma vez no body)
    setupSettingsDrawer();
    return;
  }

  // Deslogado — apenas ícone de login
  profileArea.innerHTML = `
    <a class="icon-btn" href="login.html" aria-label="Entrar na sua conta">
      ${USER_ICON}
    </a>
  `;
}

/* ── Settings Drawer ──────────────────────────────────────── */
function setupSettingsDrawer() {
  if (document.getElementById("settings-drawer")) return; // já injetado

  // Overlay
  const overlay = document.createElement("div");
  overlay.className = "settings-overlay";
  overlay.id = "settings-overlay";
  overlay.addEventListener("click", closeSettingsDrawer);
  document.body.appendChild(overlay);

  // Drawer
  const drawer = document.createElement("aside");
  drawer.className = "settings-drawer";
  drawer.id = "settings-drawer";
  drawer.setAttribute("aria-label", "Configurações");
  drawer.innerHTML = `
    <div class="settings-dw-head">
      <h2>Configurações</h2>
      <button class="icon-btn icon-btn-ghost" id="close-settings-btn" aria-label="Fechar configurações">
        ${CLOSE_ICON}
      </button>
    </div>

    <div class="settings-section">
      <p class="settings-section-label">Informações da conta</p>
      <div class="settings-field">
        <label for="settings-name">Nome</label>
        <input id="settings-name" type="text" autocomplete="name" />
      </div>
      <div class="settings-field">
        <label for="settings-email">E-mail</label>
        <input id="settings-email" type="email" autocomplete="email" />
      </div>
      <div class="settings-msg" id="settings-form-msg" role="alert"></div>
      <button class="btn btn-primary" id="settings-save-btn" style="width:100%">Salvar alterações</button>
    </div>

    <div class="settings-section">
      <p class="settings-section-label">Segurança</p>
      <div class="settings-field">
        <label for="settings-pwd-current">Senha atual</label>
        <input id="settings-pwd-current" type="password" autocomplete="current-password" placeholder="••••••••" />
      </div>
      <div class="settings-field">
        <label for="settings-pwd-new">Nova senha</label>
        <input id="settings-pwd-new" type="password" autocomplete="new-password" placeholder="Mín. 4 caracteres" />
      </div>
      <div class="settings-field">
        <label for="settings-pwd-confirm">Confirmar nova senha</label>
        <input id="settings-pwd-confirm" type="password" autocomplete="new-password" placeholder="Repita a nova senha" />
      </div>
      <div class="settings-msg" id="settings-pwd-msg" role="alert"></div>
      <button class="btn btn-outline" id="settings-pwd-btn" style="width:100%">Alterar senha</button>
    </div>
  `;
  document.body.appendChild(drawer);

  // Fecha com X
  drawer.querySelector("#close-settings-btn").addEventListener("click", closeSettingsDrawer);

  // Alterar senha
  drawer.querySelector("#settings-pwd-btn").addEventListener("click", () => {
    const currentPassword = drawer.querySelector("#settings-pwd-current").value;
    const newPassword     = drawer.querySelector("#settings-pwd-new").value;
    const confirmPassword = drawer.querySelector("#settings-pwd-confirm").value;
    const msg             = drawer.querySelector("#settings-pwd-msg");

    msg.className = "settings-msg";

    if (newPassword !== confirmPassword) {
      msg.innerHTML = `${WARN_SVG} As senhas não coincidem.`;
      msg.classList.add("is-visible", "error");
      return;
    }

    const result = changePassword({ currentPassword, newPassword });
    if (result.ok) {
      drawer.querySelector("#settings-pwd-current").value = "";
      drawer.querySelector("#settings-pwd-new").value     = "";
      drawer.querySelector("#settings-pwd-confirm").value = "";
      msg.innerHTML = `${CHECK_SVG} Senha alterada com sucesso!`;
      msg.classList.add("is-visible", "success");
      setTimeout(() => msg.classList.remove("is-visible"), 3000);
    } else {
      msg.innerHTML = `${WARN_SVG} ${escapeHtml(result.message || "Erro ao alterar senha.")}`;
      msg.classList.add("is-visible", "error");
    }
  });

  // Salvar perfil
  drawer.querySelector("#settings-save-btn").addEventListener("click", () => {
    const name  = drawer.querySelector("#settings-name").value;
    const email = drawer.querySelector("#settings-email").value;
    const msg   = drawer.querySelector("#settings-form-msg");

    const result = updateUser({ name, email });

    msg.className = "settings-msg";
    if (result.ok) {
      msg.innerHTML = `${CHECK_SVG} Informações salvas com sucesso!`;
      msg.classList.add("is-visible", "success");
      // Atualiza o avatar com a nova inicial
      const newInitial = (name || "?")[0].toUpperCase();
      document.querySelectorAll(".nav-avatar, .nav-dd-avatar").forEach(el => {
        el.textContent = newInitial;
      });
      document.querySelectorAll(".nav-dd-name").forEach(el => el.textContent = name);
      document.querySelectorAll(".nav-dd-email").forEach(el => el.textContent = email);
      setTimeout(() => msg.classList.remove("is-visible"), 3000);
    } else {
      msg.innerHTML = `${WARN_SVG} ${escapeHtml(result.message || "Erro ao salvar.")}`;
      msg.classList.add("is-visible", "error");
    }
  });
}

function openSettingsDrawer() {
  const user   = getCurrentUser();
  const drawer  = document.getElementById("settings-drawer");
  const overlay = document.getElementById("settings-overlay");
  if (!drawer || !user) return;

  // Preenche os campos com os dados atuais
  drawer.querySelector("#settings-name").value  = user.name  || "";
  drawer.querySelector("#settings-email").value = user.email || "";

  // Limpa mensagens e campos de senha anteriores
  const msg = drawer.querySelector("#settings-form-msg");
  msg.className = "settings-msg";
  const pwdMsg = drawer.querySelector("#settings-pwd-msg");
  if (pwdMsg) pwdMsg.className = "settings-msg";
  ["#settings-pwd-current","#settings-pwd-new","#settings-pwd-confirm"].forEach(sel => {
    const el = drawer.querySelector(sel);
    if (el) el.value = "";
  });

  overlay.classList.add("is-open");
  drawer.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeSettingsDrawer() {
  const drawer  = document.getElementById("settings-drawer");
  const overlay = document.getElementById("settings-overlay");
  if (!drawer) return;
  overlay.classList.remove("is-open");
  drawer.classList.remove("is-open");
  document.body.style.overflow = "";
}

function setupMobileMenu() {
  const button = document.querySelector("[data-menu]");
  const nav = document.querySelector(".main-nav");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });
}

/* ── Navbar "slide-tabs" (pílula deslizante estilo cartoon) ── */
function setupSlideNav() {
  const nav = document.querySelector(".main-nav");
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll("a"));
  if (!links.length) return;

  // Cria o cursor (pílula) atrás dos links
  let cursor = nav.querySelector(".nav-cursor");
  if (!cursor) {
    cursor = document.createElement("span");
    cursor.className = "nav-cursor";
    nav.appendChild(cursor);
  }

  // Identifica o link da página atual
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  let activeLink =
    links.find((a) => (a.getAttribute("href") || "").toLowerCase() === current) ||
    links.find((a) => a.classList.contains("active")) ||
    null;
  if (activeLink) activeLink.classList.add("active");

  const isDesktop = () => window.matchMedia("(min-width: 821px)").matches;

  function moveTo(link) {
    if (!link || !isDesktop()) {
      cursor.style.opacity = "0";
      links.forEach((l) => l.classList.remove("nav-active-tab"));
      return;
    }
    cursor.style.opacity = "1";
    cursor.style.left = (link.offsetLeft - nav.clientLeft) + "px";
    cursor.style.top = (link.offsetTop - nav.clientTop) + "px";
    cursor.style.width = link.offsetWidth + "px";
    cursor.style.height = link.offsetHeight + "px";
    links.forEach((l) => l.classList.toggle("nav-active-tab", l === link));
  }

  function reset() { moveTo(activeLink); }

  // Posição inicial SEM animação (síncrona — não depende de requestAnimationFrame)
  const prevTransition = cursor.style.transition;
  cursor.style.transition = "none";
  reset();
  void cursor.offsetWidth; // força reflow
  cursor.style.transition = prevTransition;

  // Recalcula quando fontes/imagens carregarem (larguras podem mudar)
  window.addEventListener("load", reset);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reset);

  links.forEach((link) => {
    link.addEventListener("mouseenter", () => moveTo(link));
    link.addEventListener("focus", () => moveTo(link));
  });
  nav.addEventListener("mouseleave", reset);
  nav.addEventListener("focusout", (e) => {
    if (!nav.contains(e.relatedTarget)) reset();
  });
  window.addEventListener("resize", reset);
}

/* ── Toast de feedback ──────────────────────────────────── */
function showToast(message, type = "success") {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    document.body.appendChild(toast);
  }
  const icon = type === "success" ? CHECK_SVG : INFO_SVG;
  toast.className = `toast ${type}`;
  toast.innerHTML = `${icon}<span>${escapeHtml(message)}</span>`;
  void toast.offsetWidth;
  toast.classList.add("is-visible");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

/* ── Home ───────────────────────────────────────────────── */
function setupHome() {
  const container = document.querySelector("[data-home-animals]");
  if (!container) return;
  renderAnimalCards(container, getAnimals().slice(0, 3), "compact");
}

function setupAdoptionList() {
  const container = document.querySelector("[data-animal-list]");
  if (!container) return;
  const state = { visible: 6 };
  renderAdoptionResults(container, state);
  setupFilters("[data-adoption-filter]", container, false, state);

  const loadMore = document.querySelector("[data-load-more]");
  if (loadMore) {
    loadMore.onclick = () => {
      state.visible += 3;
      renderAdoptionResults(container, state);
    };
  }
}

function setupFilters(selector, container, limitHome, state) {
  const form = document.querySelector(selector);
  if (!form) return;

  const apply = () => {
    if (state) {
      state.visible = 6;
      renderAdoptionResults(container, state);
      return;
    }
    const animals = getFilteredAnimals(form).slice(0, 3);
    renderAnimalCards(container, animals, limitHome ? "compact" : "large");
  };

  form.addEventListener("input", apply);
  form.addEventListener("change", apply);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    apply();
  });
}

function getFilteredAnimals(form) {
  const data = new FormData(form);
  const search = String(data.get("search") || "").toLowerCase();
  const species = data.get("species");
  const size = data.get("size");
  const sex = data.get("sex");

  return getAnimals().filter((animal) => {
    const matchesSearch = `${animal.name} ${animal.species}`.toLowerCase().includes(search);
    return (
      matchesSearch &&
      (!species || animal.species === species) &&
      (!size || animal.size === size) &&
      (!sex || animal.sex === sex)
    );
  });
}

function renderAdoptionResults(container, state) {
  const form = document.querySelector("[data-adoption-filter]");
  const animals = form ? getFilteredAnimals(form) : getAnimals();
  renderAnimalCards(container, animals.slice(0, state.visible), "large");

  const loadMore = document.querySelector("[data-load-more]");
  if (loadMore) {
    loadMore.style.display = state.visible >= animals.length ? "none" : "inline-flex";
  }
}

/* ── Cards de animais ───────────────────────────────────── */
function renderAnimalCards(container, animals, variant) {
  if (!animals.length) {
    container.innerHTML = `
      <div class="empty-state">
        ${WARN_SVG}
        <p>Nenhum animal encontrado com esses filtros.</p>
      </div>`;
    return;
  }

  container.innerHTML = animals.map((animal) => {
    const fav = isFavorite(animal.id);
    return `
      <article class="pet-card ${variant === "large" ? "pet-card-large" : ""}">
        <div class="pet-image-wrap">
          <a href="pet.html?id=${animal.id}" aria-label="Ver detalhes de ${escapeHtml(animal.name)}">
            <img src="${animal.image}" alt="Foto de ${escapeHtml(animal.name)}" />
          </a>
          <button class="fav-btn ${fav ? "is-fav" : ""}" type="button" data-fav="${animal.id}"
            aria-label="${fav ? "Remover dos favoritos" : "Adicionar aos favoritos"}" title="Favoritar">
            ${STAR_SVG}
            <span class="fav-spark"></span><span class="fav-spark"></span><span class="fav-spark"></span><span class="fav-spark"></span>
          </button>
        </div>
        <div class="pet-card-body">
          <h3>${escapeHtml(animal.name)}</h3>
          <p class="pet-meta">${escapeHtml(animal.species)} &middot; ${escapeHtml(animal.sex)} &middot; ${escapeHtml(animal.age)}</p>
          <p class="pet-location">${PIN_SVG}${escapeHtml(animal.location)}</p>
          <div class="pet-card-actions">
            <a class="btn btn-primary btn-small" href="pet.html?id=${animal.id}">Ver detalhes</a>
            <button class="btn btn-outline btn-small" type="button" data-adopt="${animal.id}">Adotar</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  wireFavButtons(container);
  wireAdoptButtons(container);
}

function triggerFavAnimation(btn) {
  if (!btn) return;
  btn.classList.remove("just-faved");
  void btn.offsetWidth; // força reflow para reiniciar a animação
  btn.classList.add("just-faved");
  setTimeout(() => btn.classList.remove("just-faved"), 650);
}

function wireFavButtons(scope) {
  scope.querySelectorAll("[data-fav]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      const id = btn.dataset.fav;
      const added = toggleFavorite(id);
      btn.classList.toggle("is-fav", added);
      btn.setAttribute("aria-label", added ? "Remover dos favoritos" : "Adicionar aos favoritos");
      if (added) triggerFavAnimation(btn);
      showToast(added ? "Adicionado aos favoritos" : "Removido dos favoritos", "success");

      // Na pagina de favoritos, remove o card ao desfavoritar
      const favList = document.querySelector("[data-favorites-list]");
      if (favList && !added) {
        const card = btn.closest(".pet-card");
        if (card) card.remove();
        if (!favList.querySelector(".pet-card")) setupFavoritesPage();
      }
    });
  });
}

function wireAdoptButtons(scope) {
  scope.querySelectorAll("[data-adopt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.adopt;
      const target = `agendamento.html?id=${id}`;
      if (!requireLogin(target)) return;
      window.location.href = target;
    });
  });
}

/* ── Pagina do Pet ──────────────────────────────────────── */
function setupPetPage() {
  const page = document.querySelector("[data-pet-page]");
  if (!page) return;

  const params = new URLSearchParams(window.location.search);
  const animal = getAnimalById(params.get("id")) || getAnimals()[0];
  const fav = isFavorite(animal.id);

  page.innerHTML = `
    <a class="back-link" href="adocao.html">${CHEVRON_SVG}<span>Voltar para adoção</span></a>
    <section class="pet-detail-grid">
      <div class="pet-detail-photo">
        <img src="${animal.image}" alt="Foto de ${escapeHtml(animal.name)}" />
      </div>
      <div class="pet-detail-info">
        <h1>${escapeHtml(animal.name)} <span>${animal.sex === "Macho" ? "&#9794;" : "&#9792;"}</span></h1>
        <div class="pet-facts">
          <p>Idade: ${escapeHtml(animal.age)}</p>
          <p>Porte: ${escapeHtml(animal.size)}</p>
          <p>Peso: ${escapeHtml(animal.weight)}</p>
          <p>Local: ${escapeHtml(animal.location)}</p>
        </div>
        <p class="pet-description">${escapeHtml(animal.description)}</p>
        <div class="detail-actions">
          <button class="btn btn-outline ${fav ? "is-fav-text" : ""}" type="button" data-pet-fav>
            ${STAR_SVG}<span>${fav ? "Nos favoritos" : "Favoritar"}</span>
          </button>
          <button class="btn btn-accent" type="button" data-adopt="${animal.id}">Quero Adotar</button>
        </div>
      </div>
    </section>
    <div class="center" style="margin-top:28px;">
      <a class="btn btn-text" href="adocao.html">Visualizar outros Pets</a>
    </div>
  `;

  const favBtn = page.querySelector("[data-pet-fav]");
  favBtn.addEventListener("click", () => {
    const added = toggleFavorite(animal.id);
    favBtn.classList.toggle("is-fav-text", added);
    favBtn.querySelector("span").textContent = added ? "Nos favoritos" : "Favoritar";
    if (added) triggerFavAnimation(favBtn);
    showToast(added ? "Adicionado aos favoritos" : "Removido dos favoritos", "success");
  });

  wireAdoptButtons(page);
}

/* ── Favoritos ──────────────────────────────────────────── */
function setupFavoritesPage() {
  const container = document.querySelector("[data-favorites-list]");
  if (!container) return;

  const favs = getFavoriteAnimals();
  if (!favs.length) {
    container.innerHTML = `
      <div class="empty-state">
        ${STAR_SVG}
        <p>Você ainda não favoritou nenhum animal.<br>Toque na estrela dos pets para salvá-los aqui.</p>
        <a class="btn btn-primary" href="adocao.html">Ver animais para adoção</a>
      </div>`;
    return;
  }
  renderAnimalCards(container, favs, "large");
}

/* ── Login / Cadastro ───────────────────────────────────── */
function setupLoginPage() {
  const loginForm = document.querySelector("[data-login-form]");
  const registerForm = document.querySelector("[data-register-form]");

  // Esqueci minha senha — toggle de painel
  const forgotLink  = document.getElementById("forgot-link");
  const backToLogin = document.getElementById("back-to-login");
  const loginPanel  = document.getElementById("login-panel");
  const registerPanel = document.getElementById("register-panel");
  const forgotPanel = document.getElementById("forgot-panel");

  const authArea = document.getElementById("auth-area");
  const tabBtns  = document.querySelectorAll(".auth-tab");

  // Troca de abas no mobile
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      if (authArea) authArea.classList.toggle("mobile-show-register", btn.dataset.tab === "register");
    });
  });

  function showForgotPanel() {
    loginPanel.style.display    = "none";
    registerPanel.style.display = "none";
    forgotPanel.style.display   = "";
    if (authArea) authArea.classList.add("is-forgot");
    forgotPanel.querySelector("input[type='email']").focus();
  }

  function showLoginPanel() {
    forgotPanel.style.display   = "none";
    loginPanel.style.display    = "";
    registerPanel.style.display = "";
    if (authArea) {
      authArea.classList.remove("is-forgot");
      authArea.classList.remove("mobile-show-register");
    }
    // Restaura aba "Entrar" como ativa
    tabBtns.forEach(b => b.classList.toggle("active", b.dataset.tab === "login"));
  }

  if (forgotLink && forgotPanel) {
    forgotLink.addEventListener("click", (e) => { e.preventDefault(); showForgotPanel(); });
  }
  if (backToLogin && loginPanel) {
    backToLogin.addEventListener("click", (e) => { e.preventDefault(); showLoginPanel(); });
  }

  const forgotForm = document.querySelector("[data-forgot-form]");
  if (forgotForm) {
    forgotForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email  = new FormData(forgotForm).get("email");
      const result = resetPasswordByEmail(email);
      const box    = document.getElementById("forgot-result");
      box.style.display = "";
      if (result.ok) {
        box.className = "forgot-result success";
        box.innerHTML = `
          ${CHECK_SVG}
          <div>
            <strong>Senha temporária gerada!</strong>
            <p>Use a senha abaixo para entrar e depois altere nas configurações:</p>
            <code class="temp-password">${escapeHtml(result.tempPassword)}</code>
          </div>`;
        forgotForm.querySelector("button[type='submit']").style.display = "none";
        // Botões de ação pós-recuperação
        let actions = forgotForm.querySelector(".forgot-actions");
        if (!actions) {
          actions = document.createElement("div");
          actions.className = "forgot-actions";
          actions.innerHTML = `
            <button class="btn btn-primary" type="button" id="forgot-go-login">Ir para o Login</button>
            <button class="btn btn-outline" type="button" id="forgot-try-again">Tentar outro e-mail</button>`;
          forgotForm.appendChild(actions);
          forgotForm.querySelector("#forgot-go-login").addEventListener("click", showLoginPanel);
          forgotForm.querySelector("#forgot-try-again").addEventListener("click", () => {
            box.style.display = "none";
            box.className = "forgot-result";
            actions.remove();
            forgotForm.querySelector("button[type='submit']").style.display = "";
            forgotForm.querySelector("input[type='email']").value = "";
            forgotForm.querySelector("input[type='email']").focus();
          });
        }
      } else {
        box.className = "forgot-result error";
        box.innerHTML = `${WARN_SVG} <span>${escapeHtml(result.message)}</span>`;
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearFieldErrors(loginForm);
      const data = new FormData(loginForm);
      const result = login(data.get("email"), data.get("password"));
      if (!result.ok) {
        showFieldError(loginForm, result.field, result.message);
        return;
      }
      redirectAfterLogin();
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearFieldErrors(registerForm);
      const data = new FormData(registerForm);
      const result = registerUser({
        name: data.get("name"),
        email: data.get("email"),
        password: data.get("password"),
      });
      if (!result.ok) {
        showFieldError(registerForm, result.field, result.message);
        return;
      }
      redirectAfterLogin();
    });
  }
}

function showFieldError(form, fieldName, message) {
  const input = form.querySelector(`[name="${fieldName}"]`);
  if (!input) {
    showToast(message, "info");
    return;
  }
  const field = input.closest(".field") || input.parentElement;
  field.classList.add("has-error");
  let err = field.querySelector(".field-error");
  if (!err) {
    err = document.createElement("span");
    err.className = "field-error";
    field.appendChild(err);
  }
  err.innerHTML = `${WARN_SVG}<span>${escapeHtml(message)}</span>`;
  input.focus();
}

function clearFieldErrors(form) {
  form.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
}

function redirectAfterLogin() {
  const target = localStorage.getItem(STORAGE_KEYS.pendingRedirect) || "index.html";
  localStorage.removeItem(STORAGE_KEYS.pendingRedirect);
  window.location.href = target;
}

/* ── Cadastro de animal ─────────────────────────────────── */
function setupAnimalForm() {
  const form = document.querySelector("[data-animal-form]");
  if (!form) return;
  // Se a página usa o fluxo multi-etapas (cadastro.js), não interferir.
  // Obs.: atributo sem valor → dataset = "" (falsy); por isso checamos a presença.
  if (document.body.hasAttribute("data-cadastro-flow")) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const required = ["name","species","sex","age","size","weight","location","description","image"];
    const missing = required.filter((field) => !String(data[field] || "").trim());
    if (missing.length) {
      showFormMessage("Preencha todos os campos obrigatorios.", "error");
      return;
    }
    const animal = addAnimal({
      name: data.name.trim(), species: data.species, sex: data.sex,
      age: data.age.trim(), size: data.size, weight: data.weight.trim(),
      location: data.location.trim(), description: data.description.trim(),
      image: data.image.trim(),
    });
    showFormMessage(`${animal.name} foi cadastrado com sucesso!`, "success");
    showToast(`${animal.name} foi cadastrado!`, "success");
    form.reset();
  });
}

function showFormMessage(message, type) {
  const box = document.querySelector("[data-form-message]");
  if (!box) return;
  const icon = type === "success" ? CHECK_SVG : type === "error" ? WARN_SVG : INFO_SVG;
  box.innerHTML = `${icon}<span>${escapeHtml(message)}</span>`;
  box.className = `form-message ${type} is-visible`;
}

/* ── Agendamento de visita ──────────────────────────────── */
function setupSchedulePage() {
  const page = document.querySelector("[data-schedule-page]");
  if (!page) return;
  if (!requireLogin(`${window.location.pathname.split("/").pop()}${window.location.search}`)) return;

  const params = new URLSearchParams(window.location.search);
  const animal = getAnimalById(params.get("id")) || getAnimals()[0];
  const today = new Date();
  const selected = {
    date: formatDateInput(today),
    time: "14:00",
  };

  const animalLabel = page.querySelector("[data-schedule-animal]");
  if (animalLabel) animalLabel.textContent = animal.name;

  const calContainer = page.querySelector("[data-calendar]");
  if (calContainer) renderCalendar(calContainer, selected);

  updateScheduleSummary(page, animal, selected);
  updateSlotDateLabel(page, selected);

  page.querySelectorAll(".tslot,[data-time]").forEach((button) => {
    button.addEventListener("click", () => {
      page.querySelectorAll(".tslot,[data-time]").forEach((item) => {
        item.classList.remove("is-selected");
        item.classList.remove("sel");
      });
      button.classList.add("is-selected");
      selected.time = button.dataset.time;
      updateScheduleSummary(page, animal, selected);
    });
  });

  const confirmBtn = page.querySelector("[data-confirm-schedule]");
  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      localStorage.setItem(
        STORAGE_KEYS.schedule,
        JSON.stringify({
          protocol: `#${Math.floor(10000 + Math.random() * 90000)}`,
          animalId: animal.id,
          animalName: animal.name,
          species: animal.species,
          date: selected.date,
          time: selected.time,
          address: ONGS_ADDRESS,
        })
      );
      window.location.href = "confirmacao.html";
    });
  }
}

function renderCalendar(container, selected) {
  const date = new Date(`${selected.date}T12:00:00`);
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const blanks = Array.from({ length: firstDay }, () => `<span></span>`).join("");
  const days = Array.from({ length: totalDays }, (_, index) => {
    const day = index + 1;
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return `<button class="${iso === selected.date ? "is-selected" : ""}" data-date="${iso}" type="button">${day}</button>`;
  }).join("");

  container.innerHTML = `
    <div class="calendar-top">
      <button class="cal-nav-btn" type="button" data-prev-month aria-label="Mes anterior">&#8249;</button>
      <strong>${MONTHS_PT[month]} ${year}</strong>
      <button class="cal-nav-btn" type="button" data-next-month aria-label="Proximo mes">&#8250;</button>
    </div>
    <div class="calendar-week">
      <span>Dom</span><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sab</span>
    </div>
    <div class="calendar-days">${blanks}${days}</div>
  `;

  const reRender = (deltaMonth) => {
    const d = new Date(`${selected.date}T12:00:00`);
    if (deltaMonth) { d.setMonth(d.getMonth() + deltaMonth); d.setDate(1); }
    selected.date = formatDateInput(d);
    renderCalendar(container, selected);
    const root = container.closest("[data-schedule-page]") || document;
    const animal = getAnimalById(new URLSearchParams(window.location.search).get("id")) || getAnimals()[0];
    updateScheduleSummary(root, animal, selected);
    updateSlotDateLabel(root, selected);
  };

  container.querySelector("[data-prev-month]").addEventListener("click", () => reRender(-1));
  container.querySelector("[data-next-month]").addEventListener("click", () => reRender(1));

  container.querySelectorAll("[data-date]").forEach((button) => {
    button.addEventListener("click", () => {
      selected.date = button.dataset.date;
      reRender(0);
    });
  });
}

function updateScheduleSummary(root, animal, selected) {
  const summary = root.querySelector("[data-schedule-summary]");
  if (!summary) return;
  const dateLabel = selected.date ? formatDisplayDate(selected.date) : "—";
  summary.innerHTML = `
    <p>Você está agendando <strong>${escapeHtml(animal.name)}</strong> para <span>${dateLabel} às ${selected.time}</span>.</p>
    <p style="margin-top:4px;font-size:12.5px;color:var(--muted)">📍 ${ONGS_ADDRESS}</p>
  `;
}

function updateSlotDateLabel(root, selected) {
  const label = root.querySelector("[data-slot-date-label]");
  if (!label || !selected.date) return;
  const d = new Date(`${selected.date}T12:00:00`);
  label.textContent = `${d.getDate()} de ${MONTHS_PT[d.getMonth()]}`;
}

/* ── Confirmacao ────────────────────────────────────────── */
function setupConfirmationPage() {
  const page = document.querySelector("[data-confirmation-page]");
  if (!page) return;
  if (!requireLogin("confirmacao.html")) return;

  const stored = localStorage.getItem(STORAGE_KEYS.schedule);
  if (!stored) {
    // Sem agendamento prévio — redireciona para adoção
    window.location.href = "adocao.html";
    return;
  }
  const schedule = JSON.parse(stored);

  const proto = page.querySelector("[data-protocol]");
  if (proto) proto.textContent = schedule.protocol;
  const animalEl = page.querySelector("[data-confirm-animal]");
  if (animalEl) animalEl.textContent = `${schedule.animalName} / ${schedule.species}`;
  const dateEl = page.querySelector("[data-confirm-date]");
  if (dateEl) dateEl.textContent = `${formatDisplayDate(schedule.date)} as ${schedule.time}`;
  const addrEl = page.querySelector("[data-confirm-address]");
  if (addrEl) addrEl.textContent = schedule.address;

  const download = page.querySelector("[data-download-proof]");
  if (download) {
    download.addEventListener("click", (e) => {
      e.preventDefault();
      const text = [
        "Comprovante de agendamento ARCA",
        `Protocolo: ${schedule.protocol}`,
        `Animal: ${schedule.animalName} / ${schedule.species}`,
        `Data e horario: ${formatDisplayDate(schedule.date)} as ${schedule.time}`,
        `Endereco: ${schedule.address}`,
      ].join("\n");
      const blob = new Blob([text], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `comprovante-${schedule.protocol.replace("#", "")}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}

/* ── Helpers ────────────────────────────────────────────── */
function formatDateInput(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatDisplayDate(value) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "numeric", month: "long", year: "numeric",
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
