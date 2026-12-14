// Netlify Function fuer den automatischen E-Mail-Versand im Hintergrund (ohne Mail-App).
// Uebernimmt Absender, Empfaenger, Anbieter und API-Schluessel dynamisch aus der App
// (mit optionalem Fallback auf Netlify Environment Variables).

export async function handler(event) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8'
  };

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ ok: false, error: 'Nur POST-Anfragen sind erlaubt.' })
    };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'Ungültige JSON-Daten.' })
    };
  }

  const { to, from, fromName, replyTo, provider, apiKey, subject, htmlReport, filename } = payload;
  if (!to || !subject || !htmlReport) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'Empfänger, Betreff und HTML-Bericht sind erforderlich.' })
    };
  }

  const fromAddress = (from || process.env.MAIL_FROM || '').trim();
  const chosenProvider = provider === 'brevo' ? 'brevo' : 'resend';

  const resendKey = chosenProvider === 'resend'
    ? (apiKey || process.env.RESEND_API_KEY || '').trim()
    : (process.env.RESEND_API_KEY || '').trim();
  const brevoKey = chosenProvider === 'brevo'
    ? (apiKey || process.env.BREVO_API_KEY || '').trim()
    : (process.env.BREVO_API_KEY || '').trim();

  const activeProvider = chosenProvider === 'brevo'
    ? (brevoKey ? 'brevo' : resendKey ? 'resend' : null)
    : (resendKey ? 'resend' : brevoKey ? 'brevo' : null);

  if (!fromAddress) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({
        ok: false,
        error: 'Bitte trage im Konto-Menü eine Absender-E-Mail (oder deine eigene E-Mail) ein.'
      })
    };
  }

  if (!activeProvider) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({
        ok: false,
        error: 'Bitte trage im Konto-Menü unter "Automatischer E-Mail-Versand" deinen API-Schlüssel ein.'
      })
    };
  }

  const safeFilename = filename || 'Lernfortschritt.html';
  const base64Html = Buffer.from(htmlReport, 'utf-8').toString('base64');
  const senderLabel = (fromName || 'Kopfrechnen Lernapp').trim();

  try {
    if (activeProvider === 'resend') {
      const resendBody = {
        from: `${senderLabel} <${fromAddress}>`,
        to: [to],
        subject,
        html: htmlReport,
        attachments: [
          {
            filename: safeFilename,
            content: base64Html
          }
        ]
      };
      if (replyTo) resendBody.reply_to = replyTo;

      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(resendBody)
      });

      if (!resp.ok) {
        const errText = await resp.text();
        return {
          statusCode: 502,
          headers,
          body: JSON.stringify({ ok: false, error: `Resend-Fehler (${resp.status}): ${errText}` })
        };
      }

      return { statusCode: 200, headers, body: JSON.stringify({ ok: true, provider: 'resend' }) };
    }

    const brevoBody = {
      sender: { email: fromAddress, name: senderLabel },
      to: [{ email: to }],
      subject,
      htmlContent: htmlReport,
      attachment: [
        {
          name: safeFilename,
          content: base64Html
        }
      ]
    };
    if (replyTo) brevoBody.replyTo = { email: replyTo };

    const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': brevoKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(brevoBody)
    });

    if (!resp.ok) {
      const errText = await resp.text();
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ ok: false, error: `Brevo-Fehler (${resp.status}): ${errText}` })
      };
    }

    return { statusCode: 200, headers, body: JSON.stringify({ ok: true, provider: 'brevo' }) };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ ok: false, error: `Netzwerkfehler beim Mailversand: ${err.message}` })
    };
  }
}
