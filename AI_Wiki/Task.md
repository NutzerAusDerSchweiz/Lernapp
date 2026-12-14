# Task

Lernapp für Kopfrechnen (für kleine Schwestern).

# Grundlegendes

- Die App liegt vollständig im Ordner `App/`.
- Die App kann direkt auf Netlify hochgeladen werden.
- Die App wird automatisch offline installiert (Service Worker lädt alle Dateien direkt für den Flugmodus, automatischer PWA-Installationsdialog ohne manuelle Abfrage im Konto).

# Design und Layout

- Das Layout passt sich an kleine und grosse Handy-Bildschirme an.
- Touch-Buttons und Schriftgrössen sind ausreichend gross für komfortable Bedienung und gute Lesbarkeit.
- Matte, augenfreundliche Farben ohne Emojis, ohne Comic-Illustrationen und ohne knallige Farbverläufe.
- Sparsame Strich-Piktogramme.

# Aufbau

Die Navigation folgt `AI_Wiki/AppStructure.xml` mit einer unteren Menüleiste: Konto, Home (Standard-Startmenü), Lernpfad und Taschenrechner.

# Aufgabenserie

- Pro Serie werden 10 zufällige Aufgaben der gewählten Kategorie generiert.
- Bei einer falschen Antwort bleibt die aktuelle Aufgabe mit der Fehlermeldung stehen; erst durch Klick auf "Weiter" wird die nächste Aufgabe angezeigt. Die falsche Aufgabe wird gemerkt und am Ende der Serie wiederholt, bis alle 10 Aufgaben richtig gelöst sind.
- Nach Abschluss wird die Serie in der lokalen Datenbank gespeichert und als Kuchendiagramm nach Anzahl Versuchen ausgewertet.

# Kopfrechenaufgaben Gruppe 1

- Addition, Subtraktion, Multiplikation und Division in den Zahlenbereichen bis 10, 100, 1000, 10000, 100000 und 1000000 (maximal so viele Stellen, nicht zwingend immer volle Stellenzahl).
- Multiplikation und Division ab mehr als dreistelligen Zahlen: beide Operanden dürfen zusammen maximal 6 signifikante Ziffern haben.
- Division Anfänger: `x : y =`, Divisor niemals 0, Ergebnis maximal eine Nachkommastelle.
- Division Profi: 5-schrittiges Bruch-Tutorial mit Grafiken vor den Aufgaben, danach Brüche kürzen mit zwei separaten Eingabefeldern (Zähler und Nenner) über einem Bruchstrich.

# Aufgaben Gruppe 2

- Getrennte 5-schrittige Tutorials für Potenzen und für Wurzeln mit fachlich korrekten Begriffen (z. B. Basis, Exponent, Potenzwert, multiplizieren, Radikand, Wurzelexponent) und eigener SVG-Grafik auf jeder Slide.
- Einfache Aufgaben mit ausschliesslich positiven ganzen Zahlen als Ergebnis.
- Potenzen: Exponent maximal 5; bei Basen grösser als 10 maximal Exponent 2.
- Wurzeln: exakt umgekehrt.

# Prüfung

- 10 Aufgaben der gewählten Kategorie mit manuell einstellbarem Zeitlimit.
- Keine Wiederholung, Auswertung erst am Ende.
- Notenberechnung: `erreichte Punkte / maximale Punkte * 5 + 1`.

# Lernfortschritt, Löschen und automatischer E-Mail-Versand

- Tägliche Einträge für Aufgabenserien (`Aufgabeneintrag.json`) und Prüfungen (`Prüfung.json`).
- Tagesdiagramm der gelösten Aufgaben.
- Einzelne Aufgabenserien und Prüfungen können im Lernpfad nach vorheriger Bestätigungsfrage gelöscht werden.
- Button "Fortschritt zeigen": erlaubt einen eigenen Mailtext, erstellt einen übersichtlichen HTML-Bericht mit Kuchendiagramm pro Serie und sendet die E-Mail automatisch im Hintergrund über die Netlify Function (`/.netlify/functions/send-progress`), ohne dass die Mail-App geöffnet werden muss (im Offline-Modus erfolgt automatischer Versand bei nächster Internetverbindung). Versand-E-Mail, Empfänger-E-Mail, Anbieter (Resend oder Brevo) und API-Schlüssel werden direkt im Konto-Menü der App verwaltet und automatisch übernommen. Danach wird `Eltern_Gezeigt` auf `"True"` gesetzt.

# Taschenrechner

- Enthält Grundrechenarten, `x²`, `xʸ`, `√`, `π`, Klammern `( )`, Vorzeichenwechsel `±`, `%`, `1/x`, Löschen und Rücktaste.
