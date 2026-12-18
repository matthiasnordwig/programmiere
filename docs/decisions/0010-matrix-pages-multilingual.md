# 0010 — Matrix-Verkaufsseiten in allen Sprachen der App

**Status:** gilt · 2026-12-18 · Ausnahme zu 0001 (Seiteninhalt Englisch)

**Kontext.** Matrix LLM gibt es in 22 Sprachen; gekauft wird über die Website (Paddle). Wer die App auf Japanisch
bedient, soll Preise, Bedingungen, Erstattung und Datenschutz in seiner Sprache lesen können. Die Store-Einträge und die
App verweisen auf feste englische Adressen (`/projects/matrix/privacy/`, `/projects/matrix/terms/`, `/projects/matrix/buy/`).

**Entscheidung.** Produktseite, Preise, Bezahlseite, Bedingungen, Website-Bedingungen, Erstattung, Datenschutz und die
Kaufzeile der Fußzeile gibt es in allen Sprachen der App (`src/i18n/matrix/`, eine Datei je Sprache). Englisch bleibt
unter den bisherigen Adressen, andere Sprachen unter `/<code>/…`. Maßgeblich sind die englischen und, wo es sie gibt,
deutschen Rechtstexte; jede andere Fassung sagt oben, dass sie eine Übersetzung ist. Kein Redirect nach Browsersprache,
nur ein wegklickbarer Hinweis (localStorage, kein Cookie, 0005). Der Rest der Seite (Beiträge, Projekte, CV) bleibt
englisch.

**Konsequenzen.** Eine Sprache erscheint erst nach dem Gegenlesen (`enabled.ts`). Jede Änderung eines englischen Texts der
Matrix-Seiten zieht alle Sprachdateien nach sich; der Test `scripts/matrix-i18n.test.mjs` hält Schlüssel, Platzhalter,
Tags und Links gleich, nicht aber den Inhalt.
