// Netlify Function fuer den automatischen E-Mail-Versand im Hintergrund (ohne Mail-App).
// Unterstuetzt Resend (RESEND_API_KEY) oder Brevo (BREVO_API_KEY) ohne externe npm-Pakete.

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
      body: JSON.stringify({ ok: false, error: 'Ungueltige JSON-Daten.' })
    };
  }

  const { to, replyTo, subject, htmlReport, filename } = payload;
  if (!to || !subject || !htmlReport) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'Empfaenger, Betreff und HTML-Bericht sind erforderlich.' })
    };
  }

  const fromAddress = process.env.MAIL_FROM;
  const resendKey = process.env.RESEND_API_KEY;
  const brevoKey = process.env.BREVO_API_KEY;

  if (!fromAddress || (!resendKey && !brevoKey)) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        ok: false,
        error: 'Mail-Versand auf Netlify noch nicht konfiguriert. Bitte MAIL_FROM sowie RESEND_API_KEY oder BREVO_API_KEY in den Netlify Environment Variables eintragen.'
      })
    };
  }

  const safeFilename = filename || 'Lernfortschritt.html';
  const base64Html = Buffer.from(htmlReport, 'utf-8').toString('base64');

  try {
    if (resendKey) {
      const resendBody = {
        from: fromAddress,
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

    // Alternative: Brevo (Sendinblue) API
    const brevoBody = {
      sender: { email: fromAddress, name: 'Kopfrechnen Lernapp' },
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
