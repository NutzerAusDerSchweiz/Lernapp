import { getProfile, saveProfile, exportAllDataAsJson, getTodayKey } from '../storage.js';
import { ICONS } from '../icons.js';

export function renderAccountView(container, app) {
  app.setHeader({
    title: 'Konto',
    subtitle: 'Profil und E-Mail-Einstellungen',
    showBack: false
  });

  const profile = getProfile();

  container.innerHTML = `
    <form id="profile-form" class="section">
      <h2 class="section-label">Eigenes Profil</h2>
      <div class="card">
        <div class="field">
          <label class="field-label" for="user-name">Dein Name</label>
          <input id="user-name" class="input" type="text" placeholder="z. B. Lena" value="${escapeAttr(profile.userName)}" />
        </div>
        <div class="field">
          <label class="field-label" for="user-email">Deine E-Mail (Standard-Absender)</label>
          <input id="user-email" class="input" type="email" placeholder="name@beispiel.ch" value="${escapeAttr(profile.userEmail)}" />
        </div>
      </div>

      <h2 class="section-label" style="margin-top:20px;">Eltern (Empfänger)</h2>
      <div class="card">
        <div class="field">
          <label class="field-label" for="parent-name">Name (Elternteil)</label>
          <input id="parent-name" class="input" type="text" placeholder="z. B. Mama oder Papa" value="${escapeAttr(profile.parentName)}" />
        </div>
        <div class="field">
          <label class="field-label" for="parent-email">Empfänger-E-Mail (Elternteil)</label>
          <input id="parent-email" class="input" type="email" placeholder="eltern@beispiel.ch" value="${escapeAttr(profile.parentEmail)}" />
        </div>
      </div>

      <h2 class="section-label" style="margin-top:20px;">Automatischer E-Mail-Versand</h2>
      <div class="card">
        <div class="field">
          <label class="field-label" for="mail-from">Versand-E-Mail (optional, sonst eigene E-Mail)</label>
          <input id="mail-from" class="input" type="email" placeholder="absender@beispiel.ch" value="${escapeAttr(profile.mailFrom)}" />
        </div>
        <div class="field">
          <label class="field-label" for="mail-provider">Mail-Anbieter</label>
          <select id="mail-provider" class="input">
            <option value="resend" ${profile.mailProvider === 'resend' ? 'selected' : ''}>Resend</option>
            <option value="brevo" ${profile.mailProvider === 'brevo' ? 'selected' : ''}>Brevo</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label" for="mail-api-key">API-Schlüssel</label>
          <input id="mail-api-key" class="input" type="password" autocomplete="off" placeholder="API-Key hier eingeben" value="${escapeAttr(profile.mailApiKey)}" />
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
      <h2 class="section-label">Datensicherung</h2>
      <div class="card">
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
      parentEmail: container.querySelector('#parent-email').value,
      mailFrom: container.querySelector('#mail-from').value,
      mailProvider: container.querySelector('#mail-provider').value,
      mailApiKey: container.querySelector('#mail-api-key').value
    });
    app.showToast('Konto- und Versanddaten gespeichert.');
  });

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
