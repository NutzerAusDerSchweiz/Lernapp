import { ICONS } from './icons.js';
import { renderHomeOverview, renderCategorySetup } from './views/homeView.js';
import { renderTutorialView, renderSessionView } from './views/sessionView.js';
import { renderProgressView } from './views/progressView.js';
import { renderAccountView } from './views/accountView.js';
import { renderCalcView } from './views/calcView.js';
import { flushPendingEmails } from './reportGenerator.js';

const mainEl = document.getElementById('app-main');
const titleEl = document.getElementById('header-title');
const subtitleEl = document.getElementById('header-subtitle');
const backBtn = document.getElementById('header-back-btn');
const headerRightEl = document.getElementById('header-right');
const modalRoot = document.getElementById('modal-root');
const toastRoot = document.getElementById('toast-root');
const navItems = document.querySelectorAll('.nav-item');

let backHandler = null;
let cleanupFn = null;
let deferredInstallPrompt = null;
let installPromptTriggered = false;

function runCleanup() {
  if (typeof cleanupFn === 'function') {
    cleanupFn();
    cleanupFn = null;
  }
}

const app = {
  registerCleanup(fn) {
    cleanupFn = fn;
  },

  setHeader({ title, subtitle = '', showBack = false, onBack = null, rightHtml = '' }) {
    titleEl.textContent = title;
    if (subtitle) {
      subtitleEl.textContent = subtitle;
      subtitleEl.classList.remove('hidden');
    } else {
      subtitleEl.textContent = '';
      subtitleEl.classList.add('hidden');
    }

    backHandler = onBack;
    if (showBack) {
      backBtn.innerHTML = ICONS.back;
      backBtn.classList.remove('hidden');
    } else {
      backBtn.classList.add('hidden');
    }

    headerRightEl.innerHTML = rightHtml;
  },

  setActiveNav(tab) {
    navItems.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
  },

  navigateTab(tab) {
    runCleanup();
    this.setActiveNav(tab);
    mainEl.scrollTop = 0;

    if (tab === 'home') {
      renderHomeOverview(mainEl, this);
    } else if (tab === 'konto') {
      renderAccountView(mainEl, this);
    } else if (tab === 'lernpfad') {
      renderProgressView(mainEl, this);
    } else if (tab === 'rechner') {
      renderCalcView(mainEl, this);
    }
  },

  openCategorySetup(operation) {
    runCleanup();
    this.setActiveNav('home');
    mainEl.scrollTop = 0;
    renderCategorySetup(mainEl, this, { operation });
  },

  openTutorial(tutorialId, onComplete) {
    runCleanup();
    this.setActiveNav('home');
    mainEl.scrollTop = 0;
    renderTutorialView(mainEl, this, tutorialId, onComplete);
  },

  startSession(config) {
    runCleanup();
    this.setActiveNav('home');
    mainEl.scrollTop = 0;
    renderSessionView(mainEl, this, config);
  },

  openModal(html, onMount) {
    modalRoot.innerHTML = `<div class="modal-sheet">${html}</div>`;
    modalRoot.classList.remove('hidden');
    if (typeof onMount === 'function') {
      onMount(modalRoot.querySelector('.modal-sheet'));
    }
  },

  closeModal() {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  },

  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastRoot.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }
};

document.querySelectorAll('.nav-icon[data-icon]').forEach((el) => {
  const key = el.dataset.icon;
  if (ICONS[key]) el.innerHTML = ICONS[key];
});

backBtn.addEventListener('click', () => {
  if (typeof backHandler === 'function') backHandler();
});

navItems.forEach((btn) => {
  btn.addEventListener('click', () => {
    app.navigateTab(btn.dataset.tab);
  });
});

modalRoot.addEventListener('click', (e) => {
  if (e.target === modalRoot) {
    app.closeModal();
  }
});

// Automatische PWA-Installation beim ersten Tippen ausloesen (Browser verlangen eine Nutzeraktion)
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;

  const triggerAutoInstall = async () => {
    if (!deferredInstallPrompt || installPromptTriggered) return;
    installPromptTriggered = true;
    const promptEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await promptEvent.prompt();
      await promptEvent.userChoice;
    } catch {
      // Browser hat den Dialog unterdrueckt
    }
  };

  window.addEventListener('pointerdown', triggerAutoInstall, { once: true });
});

// Service Worker sofort registrieren, damit alle Dateien automatisch fuer den Flugmodus geladen werden
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Offline gespeicherte Berichte automatisch senden, sobald wieder Internet vorhanden ist
async function trySendQueued() {
  const sent = await flushPendingEmails();
  if (sent > 0) {
    app.showToast(`${sent} gespeicherter Bericht automatisch gesendet.`);
  }
}

window.addEventListener('online', trySendQueued);
trySendQueued();

app.navigateTab('home');
