# Aile Saadeti

Eine familienfreundliche App, um den Propheten Muhammad ﷺ und die Sunnah spielerisch kennenzulernen. Deutsch und Türkisch.

Live: https://fatiharsln.github.io/aile-saadeti/

## Aufbau

- `src/data/` – alle Inhalte: Geschichten, Sunnahs, Duas (je DE/TR), Elterntipps, Abzeichen, Wochenziele, Texte der Oberfläche (`i18n.ts`, `i18n.base.json`)
- `src/data/weekPlan.ts` – Wochenplan „5 Minuten mit dem Propheten ﷺ“ (vorläufig; hier kommt der Jahresplan mit 48 Wochen hinein)
- `src/pages/` – die Seiten der App
- `src/lib/` – Speichern, Vorlesen, Sicherung, Datum

Regeln für Inhalte: Hadithe nur aus sunnitischen Quellen mit Nummer (Zählung wie auf sunnah.com), keine Bilder des Propheten ﷺ oder der Sahaba, keine personenbezogenen Daten von Kindern. Türkische Texte vor Veröffentlichung von einem Hoca gegenlesen lassen.

## Entwickeln

```bash
npm install
npm run dev     # lokale Vorschau
npm run build   # fertige App in dist/
```

## Veröffentlichen

Jeder Push auf `main` baut die App mit GitHub Actions und stellt sie auf GitHub Pages (Settings → Pages → Source: **GitHub Actions**).

Gespeichert wird nur im Browser (localStorage, Schlüssel `aile_saadeti_*`). Die Schlüssel und die Datenform sind seit Version 1 gleich geblieben, damit vorhandener Fortschritt erhalten bleibt.
