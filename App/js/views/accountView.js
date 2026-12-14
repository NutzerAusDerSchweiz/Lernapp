import { getProfile, saveProfile, exportAllDataAsJson, getTodayKey } from '../storage.js';
import { ICONS } from '../icons.js';

export function renderAccountView(container, app) {
  app.setHeader({
    title: 'Konto',
    subtitle: 'Profil & Eltern-Kontakt',
    showBack: false
  });

  const profile = getProfile();
  const isOfflineReady = 'serviceWorker' in navigator && Boolean(navigator.serviceWorker.controller);

  container.innerHTML = `
    <form id="profile-form" class="section">
      <h2 class="section-label">Eigenes Profil</h2>
      <div class="card">
        <div class="field">
          <label class="field-label" for="user-name">Dein Name</label>
          <input id="user-name" class="input" type="text" placeholder="z. B. Lena" value="${escapeAttr(profile.userName)}" />
        </div>
        <div class="field">
          <label class="field-label" for="user-email">Deine E-Mail</label>
          <input id="user-email" class="input" type="email" placeholder="name@beispiel.de" value="${escapeAttr(profile.userEmail)}" />
        </div>
      </div>

      <h2 class="section-label" style="margin-top:20px;">Eltern</h2>
      <div class="card">
        <div class="field">
          <label class="field-label" for="parent-name">Name (Elternteil)</label>
          <input id="parent-name" class="input" type="text" placeholder="z. B. Mama oder Papa" value="${escapeAttr(profile.parentName)}" />
        </div>
        <div class="field">
          <label class="field-label" for="parent-email">E-Mail (Elternteil)</label>
          <input id="parent-email" class="input" type="email" placeholder="eltern@beispiel.de" value="${escapeAttr(profile.parentEmail)}" />
        </div>
      </div>

      <div style="margin-top:16px;">
        <button class="btn btn-primary btn-full" type="submit">
          ${ICONS.check}
          <span>Speichern</span>
        </button>
      </div>
    </form>

    <section class="section">
      <h2 class="section-label">App & Datensicherung</h2>
      <div class="card" style="display:flex;flex-direction:column;gap:12px;">
        <div>
          <div class="card-title">Offline-Modus</div>
          <p class="card-desc">
            ${isOfflineReady
              ? 'Alle Dateien sind lokal zwischengespeichert. Die App funktioniert auch im Flugmodus.'
              : 'Sobald die App installiert oder einmal vollständig geladen wurde, läuft sie auch im Flugmodus.'}
          </p>
        </div>

        ${app.canInstallPwa() ? `
          <button id="install-pwa-btn" class="btn btn-secondary btn-full" type="button">
            Auf dem Handy installieren
          </button>
        ` : ''}

        <button id="export-json-btn" class="btn btn-subtle btn-full" type="button">
          ${ICONS.download}
          <span>Lernstand als JSON exportieren</span>
        </button>
      </div>
    </section>
  `;

  container.querySelector('#profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    saveProfile({
      userName: container.querySelector('#user-name').value,
      userEmail: container.querySelector('#user-email').value,
      parentName: container.querySelector('#parent-name').value,
      parentEmail: container.querySelector('#parent-email').value
    });
    app.showToast('Konto-Daten gespeichert.');
  });

  const installBtn = container.querySelector('#install-pwa-btn');
  if (installBtn) {
    installBtn.addEventListener('click', () => app.promptInstallPwa());
  }

  container.querySelector('#export-json-btn').addEventListener('click', () => {
    const json = exportAllDataAsJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Lernstand_${getTodayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    app.showToast('JSON-Sicherung heruntergeladen.');
  });
}

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
