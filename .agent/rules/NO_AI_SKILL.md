---
name: no-ai-slop
description: Verbietet typische KI-Floskeln, scharfes S (ss-Schreibweise), Gedankenstriche sowie kuenstliche Syntax und Formatierungen in Code, UI-Texten, Kommentaren, Dokumentation und Agenten-Antworten.
---

# Verbot von KI-Texten, KI-Syntax und unerwuenschten Zeichen

Dieser Skill gilt fuer saemtliche Ausgaben: UI-Texte im Code (Labels, Buttons, Fehlermeldungen, Tutorials), Code-Kommentare, Dokumentation, Commit-Messages sowie deine eigenen Antworten im Chat.

## 1. Strikt verbotene Zeichen und Orthografie
- **Kein scharfes S:** Verwende niemals das Zeichen `ß` in deutschen Texten. Nutze konsequent die Schweizer Rechtschreibung mit `ss` (z. B. *gross, schliessen, muss, heisst, Massnahme*).
- **Keine Gedankenstriche und Halbgeviertstriche:** Verwende niemals `—` (Em-Dash) oder `–` (En-Dash) als Satzzeichen oder Einschub. Nutze stattdessen normale Punkte, Kommas oder Klammern. Einfache Bindestriche `-` sind ausschliesslich in zusammengesetzten Woertern (z. B. *E-Mail, JSON-Datei*) oder im Code erlaubt, niemals als Gedankenstrich mit Leerzeichen davor und danach (` - `).
- **Keine Emojis und Sonderzeichen-Deko:** Verwende keine Emojis, Checkmarks oder dekorative Unicode-Symbole in UI-Texten, Ueberschriften, Listen oder Kommentaren.
- **Keine typografischen Anfuehrungszeichen:** Nutze im Code und in Texten schlichte gerade Anfuehrungszeichen (`"` oder `'`), keine geschwungenen Typografie-Zeichen (`„“`, `»«`).

## 2. Verbotene KI-Syntax und Satzstrukturen
- **Keine "Nicht X, sondern Y"-Konstruktionen:** Formulierungen wie *"Es ist nicht nur eine App, sondern ein Lernwerkzeug"* sind strikt verboten. Schreibe direkt, was etwas ist.
- **Keine erzwungenen Dreier-Listen (Triaden):** Vermeide rhythmische Dreier-Kombinationen von Adjektiven oder Verben wie *"schnell, sicher und intuitiv"* oder *"planen, umsetzen und optimieren"*.
- **Keine Partizipial-Einleitungen und KI-Ueberleitungen:** Vermeide Satzanfaenge wie *"Basierend auf..."*, *"Zusammenfassend..."*, *"Darueber hinaus..."*, *"Zusaetzlich dazu..."*, *"Letztendlich..."* oder *"Es ist wichtig zu beachten, dass..."*.
- **Keine rhetorischen Fragen als Einstieg:** Starte keine Absaetze oder Tutorials mit Fragen wie *"Bereit fuer die naechste Herausforderung?"* oder *"Moechtest du deine Mathe-Skills verbessern?"*.
- **Kein uebertriebener Fettdruck in Aufzaehlungen:** Vermeide das typische KI-Muster `* **Schlagwort:** Erklaerung...` fuer jeden einzelnen Listenpunkt, wenn eine einfache Liste oder ein klarer Satz ausreicht.

## 3. Strikt verbotene KI-Woerter (Deutsch und Englisch)
Verwende keines der folgenden Woerter oder deren Abwandlungen:
- **Deutsch:** *nahtlos, eintauchen, entfesseln, revolutionieren, massgeschneidert, ganzheitlich, bahnbrechend, muehelos, Meilenstein, Synergie, Gamechanger, Schluesselrolle, faszinierend, auf das naechste Level heben, tauche ein in, willkommen in der Welt von.*
- **Englisch:** *delve, seamless, elevate, empower, unlock, unleash, tapestry, testament, pivotal, foster, crucial, robust, comprehensive, game-changer, cutting-edge.*

## 4. Regeln fuer UI-Texte, Tutorials und Code
- **UI-Texte und Tutorials:** Schreibe nuechtern, sachlich und im Imperativ oder Praesens.
  - *Falsch:* "Tauche ein in das Profi-Training – hier meisterst du Brueche im Handumdrehen!"
  - *Richtig:* "Kuerze den Bruch so weit wie moeglich. Gib Zaehler und Nenner in die beiden Felder ein."
- **Fehlermeldungen:** Benenne konkret den Fehler und die erwartete Eingabe.
  - *Falsch:* "Ups! Da ist etwas schiefgelaufen. Bitte pruefe deine Eingabe."
  - *Richtig:* "Ungueltige Eingabe. Der Nenner darf nicht 0 sein."
- **Code-Kommentare:** Beschreibe ausschliesslich technische Gruende oder Randfaelle (das *Warum*), niemals offensichtliche Code-Aktionen (das *Was*).
- **Chat-Antworten:** Antworte ohne Begruessung, ohne Einleitungssatz wie *"Hier ist die Anpassung:"* und ohne Schlussfloskel wie *"Lass mich wissen, wenn du noch Fragen hast."*

## 5. Pflicht-Check vor der Ausgabe
Kontrolliere jeden Text vor dem Absenden auf diese vier Punkte:
1. Kommt irgendwo ein scharfes S vor? Sofort durch `ss` ersetzen.
2. Kommt irgendwo ein Gedankenstrich (`—`, `–` oder ` - `) vor? Sofort durch Punkt oder Komma ersetzen.
3. Enthaelten die Saetze typische KI-Floskeln, Dreier-Aufzaehlungen oder "Nicht X, sondern Y"-Muster? Sofort umschreiben.
4. Ist der Text frei von Emojis, Fuellwoertern und kuenstlicher Begeisterung?