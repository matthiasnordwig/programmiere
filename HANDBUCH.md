# programmiere.de — Handbuch

Kompakte Architektur-Referenz: **Ordner → Datei → Funktion**, mit Verweisen, wer wen nutzt.
Erst hier nachsehen, dann gezielt die eine Datei öffnen. Bei strukturellen Änderungen im selben
Zug mitpflegen (neue Datei = eine Zeile hier). Begründungen stehen nicht hier, sondern in
`docs/decisions/`.

Die Seite = statisches **Astro 7**-Projekt, englischer Inhalt, ausgeliefert auf den **eigenen
Server** (whistle-blower.net, User `web412`, Docroot `~/html/programmiere/`). GitHub
(`matthiasnordwig/programmiere`) ist Quelle der Wahrheit und Build-Prüfung, liefert aber nicht aus.

---

## 1. Wege einer Änderung

| Was | Weg | Skript |
|---|---|---|
| Neuer Beitrag (Post) | Branch `post/<slug>` → Review `publish-reviewer` → Check → Merge → Push | `npm run publish -- <datei>` (`scripts/publish.sh`) |
| Änderung an der Seite selbst (Layout, Seiten, CV, Projekte, Doku) | Commit auf `main` → Push (verweigert Post-Änderungen) | `npm run ship` (`scripts/ship-site.sh`) |
| Auslieferung auf den Server | auf dem Mac: holen, bauen, `index.html`→`index.php`, rsync, Erreichbarkeit prüfen | `bash scripts/deploy-own-server.sh` |
| Beitrag zurücknehmen | nur auf Anweisung des Owners | `scripts/unpublish.sh <datei> "<grund>"` |
| Terminal-Parodie neu bauen | aus `terminal-cv/` nach `public/null-device/` | `scripts/sync-cv.sh` |

Direkte `git push`/`gh pr merge` verweigert `.claude/hooks/publish-gate.sh`. **Nach jedem Push
folgt der Deploy** — erst dann ist etwas online.

---

## 2. Ordner und Dateien

```
programmiere/
├── CLAUDE.md                 Arbeitsanweisungen (lädt in jeder Session)
├── HANDBUCH.md               diese Datei
├── BACKLOG.md / ISSUES.md    Vorhaben / bekannte Probleme
├── SOURCES.md                Quellenkarte: welche Repo-Stelle speist welchen Inhalt, was tabu ist
├── docs/
│   ├── POSITIONING.md        Wofür die Seite steht, für wen, Ton — Leitplanke für jeden Text
│   └── decisions/NNNN-*.md   Grundsatzentscheidungen (Kontext → Entscheidung → Konsequenzen)
├── astro.config.mjs          site=https://programmiere.de, Sitemap, Shiki-Themes, `compressHTML: true` (Astro 7 würde sonst das Leerzeichen am Zeilenumbruch vor Link/`<code>` verschlucken)
├── package.json              Skripte: dev, build, preview, publish, publish-check, test, ship
├── config/confidential-terms.txt   Begriffe, die nie in einen Beitrag dürfen (publish-check)
├── inbox/diy/                lokales Rohmaterial für DIY-Posts (gitignored außer README)
├── .deploy/                  Deploy-Schlüssel + gepinnter Host-Key — nur auf dem Mac, gitignored
├── .github/workflows/build.yml  Build-Prüfung bei jedem Push (keine Auslieferung)
├── public/                   1:1 ausgeliefert: favicon.svg, robots.txt (alles erlaubt, verweist auf `sitemap-index.xml`), googlece738fd655154c24.html (Inhaberschaftsnachweis der Google Search Console, Property `https://programmiere.de/`; nie löschen), og-matrix.jpg (Social-Vorschau, Standard, auch Startseite), og-matrix-claude-code.png (Vorschau Plugin-Seite), badges/ (offizielle Store-Abzeichen, unverändert: get-it-from-microsoft.svg von get.microsoft.com, download-on-the-app-store.svg von developer.apple.com; nur als Link zum Store, nicht umfärben oder verzerren, Abstand mindestens ein Viertel der Höhe), projects/ (App-Video unter `matrix/`; unter `matrix-claude-code/` das Testset der Plugin-Messung als ZIP, Abzug der fünf Dateien aus `~/matrix/app/claude-plugin/benchmark/` ohne PDFs, verlinkt im Abschnitt `#method` der Plugin-Seite; liegt unter `projects/`, weil das Deploy-Skript nur die dort gelisteten Ordner überträgt), null-device/
├── scripts/                  s. §1 und §4
├── terminal-cv/              Quelle der Terminal-Parodie (Vite + TS, eigenes package.json); gebaut nach public/null-device/
└── src/                      s. §3
```

---

## 3. `src/` — die Seite

**Daten & Konfiguration**
- `site.ts` — `SITE`: Name, Tagline, GitHub, LinkedIn, E-Mail, wp.org-Link, App-Store-ID und -Link von Matrix LLM (`matrixAppId`, `matrixApp`; eine Store-Seite für iPhone, iPad und Mac, Link ohne Länderkennung) und Microsoft-Store-ID und -Link für Windows (`matrixWinId`, `matrixWin`). Von `Base.astro`, `index.astro`, `rss.xml.js` genutzt.
- `wporg.ts` — holt beim Bauen die aktiven Installationen des Anti-Spam-Plugins von der WordPress.org-API (`WP_INSTALLS`, formatiert `WP_INSTALLS_TEXT` wie „5,000“, Abrufzeit `WP_INSTALLS_AT`; scheitert der Abruf, gelten Rückfallwert `FALLBACK` und `FALLBACK_CHECKED` und der Build läuft weiter). Ausgegeben wird die Zahl nur über `components/Installs.astro`.
- `content.config.ts` — Collections + Schemas: `posts` (`title`, `description` ≤200, `date`, `type` `deep-dive|build-log|diy`, `project`, `tags`, `draft`=**true** per Default, `lang` `en|de` (Standard `en`, setzt `<html lang>`), `image` (Social-Vorschau, Pfad unter `public/`)) und `projects` (`title`, `summary`, `status`, `order`, `featured`, `links`).
- `lib.ts` — `publishedPosts()` (Drafts nur in `astro dev`), `TYPE_LABEL`, `fmtDate()`. Genutzt von Startseite, Writing, Projektseiten, RSS.
- `data/featured.ts` — `FEATURED`: Liste der Beiträge, die die Startseite mit Bild hervorhebt, je ein Abschnitt, Bild abwechselnd links/rechts (Datei-ID, Bild hell, optional dunkel, unter `public/writing/<slug>/`, Maße); leere Liste blendet aus. Absichtlich nicht im Frontmatter, damit es über `npm run ship` geht statt über das Beitrags-Gate.
- `data/matrix-video.ts` — `MATRIX_VIDEO_TRACKS`: Untertitelspuren (WebVTT, 9 Sprachen) des Matrix-App-Videos unter `public/projects/matrix/matrix-video.<sprache>.vtt`; die Dateien entstehen im Videoprojekt aus den Tafeln der Fassung.
- `data/matrix-shop.ts` — Verkauf der Matrix-Nachweisberichte über die Website (Paddle ist Verkäufer, „Merchant of Record“): `MATRIX_PLANS` (Preise, Kurzzeile je Angebot), `PADDLE` (Käuferportal paddle.net, Käuferbedingungen, Erstattungsregeln, Datenschutz von Paddle), `MATRIX_SHOP_LINKS` (Preise · Bedingungen · Erstattung · Datenschutz), `MATRIX_CANCEL` (Kündigen-Link zu paddle.net), `WEBSITE_SALES_OPEN` (ob eine App-Fassung schon hier kauft; solange `false`, sagen Preis-, Bedingungs-, Datenschutz- und Matrix-Seite „opens with an app update“; beim Öffnen des Verkaufs auf `true` setzen). Eine Quelle für Fußzeile, `MatrixShopLinks.astro` und die Matrix-Kaufseiten; Preise zuerst in `~/matrix/PLAN-kauf-paddle.md` ändern, dann hier, in Paddle und App Store Connect.
- `data/cv.ts` — einzige Quelle des Lebenslaufs: `PERSON`, `RUN` (Stationen mit `fights`: `boss`/`hp`/`result`/`line`), `SIDE_QUESTS`, `LOADOUT`, `EXTRAS`. Fakten nur aus dem eigenen CV; Arbeitgeber-interne Zahlen bleiben draußen.

**Layout & Stil**
- `layouts/Base.astro` — HTML-Gerüst: Meta/OG/Twitter-Card, optional JSON-LD (`jsonld`), Navigation (Claude Code plugin · Matrix · Anti-spam · The loop · Writing · About), Footer (CV, RSS, GitHub, LinkedIn, E-Mail, Legal notice, „No cookies, no trackers“ mit Ausnahme Paddle auf der Bezahlseite; zweite Zeile „Matrix LLM:“ mit den Kauf- und Rechtsseiten aus `data/matrix-shop.ts`, weil Paddle sie über die Navigation erreichbar verlangt, und dem Kündigen-Link „Cancel subscription (Verträge hier kündigen)“ auf jeder Seite). Props: `title`, `description`, `wide`, `image`, `jsonld`, `appStoreId`, `lang` (Standard `en`) (setzt das Smart App Banner von Safari, `apple-itunes-app`).
- `styles/global.css` — Farb-Tokens (hell/dunkel), Grundtypografie; Display-Schrift Bricolage Grotesque (selbst gehostet über `@fontsource-variable`).
- `styles/story.css` — Bausteine der langen Projektseiten: `.beat`, `.split`, `.grid3`, `.steps` (nummeriert), `.who.ai`/`.who.rules`, `.numbers`, `.card`, `table.demo`, `.go`.

**Seiten** (`pages/`)
- `index.astro` — Startseite: oben das Claude-Code-Plugin (Überschrift, Zahlen aus `~/matrix/app/claude-plugin/DEMO.md`, Video, Installationszeile, Knopf zur Plugin-Seite), darunter Matrix LLM als App (ein Satz zum Verhältnis App/Plugin: gleicher Kern, anderes Sprachmodell; Screenshots Mac + iPhone aus `assets/projects/`, Store-Knöpfe; das App-Video steht nur auf `/projects/matrix/`), dann die hervorgehobenen Beiträge mit Bild (Liste in `data/featured.ts`, fehlen dann in der Liste unten), dann zwei „Türen“ (Loop für Agent-Bauer; Plugin für WordPress-Betreiber), neueste Beiträge ohne Build Logs (Filter auf `type`), kurz „wer“.
- `projects/matrix.astro`, `projects/matrix-claude-code.astro`, `projects/gdpr-recaptcha.astro`, `projects/maintainer-loop.astro` — handgebaute Langseiten aus „Beats“; Fakten aus den Projekt-Repos (s. `SOURCES.md`). Plugin-Seite: oben drei Kennzahl-Karten (Werte aus DEMO.md), im Abschnitt `#method` steht die volle Methodik wörtlich in einem eingeklappten `<details>`; die Grenzen (`#limits`) bleiben offen sichtbar.
- `projects/matrix/privacy.astro` — Datenschutzerklärung der App Matrix LLM (alle Plattformen), URL `/projects/matrix/privacy/` steht in den Store-Einträgen: **nie verschieben**; Aussagen am Code in `~/matrix/app` geprüft, bei Änderung neu prüfen und Datum setzen. Verlinkt von `projects/matrix.astro`. Abschnitt „Purchases“ (`#purchases`, `#purchase-server`): App Store, Paddle, Bezahlseite mit Paddle.js, Kaufserver `programmiere.de/matrix-kauf/`; gegen dessen Code geprüft (`~/matrix/kaufserver/`).
- `projects/matrix/terms.astro` — Nutzungsbedingungen (eigene EULA) für App-Store-Käufe in Deutschland, Österreich, Schweiz, Deutsch; URL steht in App Store Connect und in der App: **nie verschieben**. Wortlaut aus `~/matrix/rechtstexte/nutzungsbedingungen-de.md`. Oben ein Hinweis auf die Website-Bedingungen.
- `projects/matrix/terms/website.astro` — Bedingungen für Käufe auf dieser Website (Paddle, alle Länder), Englisch, darunter dieselben auf Deutsch (`#de`); Paddle-Pflichtsatz wörtlich, KI-Klauseln, keine Anschrift/Telefon (nur Impressum). Ziel des Fußzeilen-Links „Terms“.
- `projects/matrix/pricing.astro` — Preise der Nachweisberichte (Einzelbericht, Personal, Family), was frei ist und was gekauft wird, welche Fassung wo kauft, Paddle als Verkäufer, Kündigen/Erstatten.
- `projects/matrix/refunds.astro` — Erstattung (14 Tage ab jeder Zahlung ohne Grund, auch Verlängerungen; Antrag auf paddle.net, lehnt Paddle ab, erstattet der Verkäufer selbst über Paddle), Englisch mit deutscher Kurzfassung; Belege im Kopfkommentar.
- `projects/matrix/buy.astro` — Bezahlseite für Paddle-Käufe der Nachweisberichte (`/projects/matrix/buy/`), nur von der App geöffnet: `noindex`, nicht in der Sitemap (`astro.config.mjs`), nirgends verlinkt. Parameter und Ablauf verbindlich in `~/matrix/handbuch/kauf-paddle.md` §5; Preis-IDs aus `~/matrix/kaufserver/paddle-<env>.json`, Client-Token öffentlich. Lädt Paddle.js erst nach geprüften Parametern und Antwort von `status.php` des Kaufservers (`programmiere.de/matrix-kauf/<env>/`, liegt außerhalb dieses Repos und außerhalb von `projects/`). Läuft lokal gegen die Sandbox (`npm run dev`, Adresse mit `env=sandbox`). `Base.astro` hat dafür die Eigenschaft `noindex`.
- `projects/matrix/how-it-was-built.astro` — „How Matrix was built“: Bau mit Claude Code (Regeln, Episoden aus dem Git-Log, Messungen, Architekturbild `diagrams/MatrixArchitecture.astro`); Fundstellen je Abschnitt als Kommentar im Quelltext, Umfangszahlen per Zählung vom 2026-11-25. Video-Plätze nur in `astro dev` sichtbar. Verlinkt von `projects/matrix.astro` („By the numbers“).
- `projects/[id].astro` — generische Projektseite für alle Projekte **ohne** eigene Seite (Liste `OWN` darin pflegen!), mit JSON-LD.
- `projects/index.astro` — Übersicht aller Projekte (`order`).
- `writing/index.astro`, `writing/[...id].astro` — Beitragsliste und Beitragsseite.
- `about.astro` — kurze Person; `cv.astro` — Lebenslauf: schlicht/druckbar als Standard, Speedrun-Fassung per Schalter oder `#speedrun`.
- `rss.xml.js` — Feed (nur veröffentlichte Posts); `404.astro`.

**Komponenten** (`components/`)
- `Installs.astro` — Installationszahl des Anti-Spam-Plugins: `<Installs />` oder `<Installs text="…{installs}+ sites" />` (Platzhalter im Projekt-Frontmatter `status` und in `data/cv.ts`). Im HTML steht der Build-Wert; ein kleines Skript liest beim Laden `/data/wporg-installs.json` von der eigenen Domain und setzt die Zahl ein, wenn die Datei neuer ist als der Build-Wert. Fehlt die Datei oder ist sie kaputt, bleibt der Build-Wert. Keine Anfrage an fremde Domains. Genutzt von Startseite, Projektliste, `projects/gdpr-recaptcha`, `projects/maintainer-loop`, `cv`.
- `MatrixShopLinks.astro` — Linkzeile der Matrix-Kaufseiten (Pricing · Terms · Refunds · Privacy) plus sichtbarer Knopf „Cancel subscription (Verträge hier kündigen)“ → paddle.net (§ 312k BGB; gekündigt wird in Paddles Käuferportal). Genutzt von `projects/matrix.astro` und den Seiten unter `projects/matrix/`.
- `PostList.astro` — Beitragsliste (Datum · Art · Draft-Badge).
- `story/Video.astro` — Video-Platz (16:9, Poster, Bildunterschrift, optional Untertitelspuren `tracks`, nie voreingestellt); Dateien unter `public/video/` (Plugin) und `public/projects/matrix/` (App). Fehlt eine Datei, bleibt der Kasten leer.
- `story/Zoom.astro` — Screenshot über volle Breite, Klick öffnet Vollbild (`<dialog>`).
- `diagrams/MatrixArchitecture.astro` — Schichtenbild von Matrix als HTML/CSS (bricht auf dem Handy um), genutzt von `projects/matrix/how-it-was-built.astro`.
- `diagrams/MatrixFlow.astro`, `LoopFlow.astro`, `PowFlow.astro` — schematische SVGs, nutzen die Farb-Tokens; keine erfundenen Inhalte. `LoopFlow` (Startseite, Loop-Seite) hat zwei Zeichnungen, quer ab 760 px Containerbreite, sonst hochkant (Container-Query), damit die Schrift am Handy lesbar bleibt.

**Inhalte** (`content/`)
- `projects/*.md` — Projekt-Stammdaten; Dateiname = `id` = `project`-Wert der Posts. Für Projekte mit eigener Seite dient nur das Frontmatter (Übersicht, Verknüpfung der Posts).
- `posts/*.md` — Beiträge; Bilder unter `assets/posts/<slug>/`, oder als feste Dateien unter `public/writing/<slug>/` (z. B. SVG-Datengrafiken, Social-Vorschau; wird mit `writing/` ausgeliefert).
- `assets/projects/` — Screenshots (Matrix: Graph, Graph-Ausschnitt, alter Chat; aus den App-Store-Aufnahmen 2026-10-28 `matrix-iphone-ask.png`, `matrix-mac-ask.png`, `matrix-mac-tables.png`, Quelle `~/Desktop/AppStoreScreenshots/2026-10-28-ios-1.0.2-mac-0.2.5/`, nur Mustervertrag zu sehen). Plugin-Seite: `matrix-claude-code-tokens-0.2.9.png` (Messgrafik Plugin 0.2.9, Tokens oben, Zeit unten; Quelle `~/matrix/linkedin/plugin-0.2.9-messung.png`).

---

## 4. Gate, Deploy, Automatik

- `scripts/publish-check.mjs` — deterministischer Check eines Posts: Pflichtfelder, Mindestlänge je Art, keine REVIEW-Marker/Platzhalter, keine Zugangsdaten, lokalen Pfade, privaten IPs, fremden E-Mails, gesperrten Begriffe, keine HTML-Kommentare außerhalb von Code (Astro liefert sie aus; Ausnahmen mit Grund in `COMMENT_EXCEPTIONS`). `--published` prüft alle Beiträge mit `draft: false` (läuft in CI).
- `scripts/publish-check.test.mjs` — Tests dazu (`npm test`, läuft in CI).
- `scripts/publish.sh` — nur von `post/<slug>`: Check → `draft: false` → Build → Merge nach `main` → Push.
- `scripts/ship-site.sh` — Push von `main`, bricht ab, wenn Posts betroffen sind (Vergleich gegen `FETCH_HEAD`).
- `scripts/deploy-own-server.sh` — läuft auf dem Mac (`main()`-gekapselt): fast-forward, `npm ci`, Build, `php-index.mjs`, Rechte lokal per `chmod -R u=rwX,go=rX dist` (macOS-openrsync kennt kein `--chmod`), rsync, danach dieselben Rechte noch einmal auf dem Server (lokales chmod greift in Claudes Mac-Umgebung nicht); `--delete` nur in `_astro writing projects cv null-device about badges software-vs-model video` (nie `data/`); prüft am Ende `/`, `/cv/`, `/impressum/`, `/GDPRCompliantRecaptcha/` auf 200.
- `scripts/php-index.mjs` — jede `index.html` → `index.php` (Server kennt nur `index.php`, sonst 403); Abbruch bei `<?` im HTML.
- `scripts/wporg-installs.sh` — **läuft auf dem Server**, täglich: holt die Installationszahl per curl von WordPress.org und schreibt `<ziel>/wporg-installs.json` (`{"active_installs":5000,"fetched":"…Z"}`) atomar; übernimmt nur eine plausible Zahl (1 bis 100 Mio., nicht unter der Hälfte des alten Werts), sonst Exit 1 und die alte Datei bleibt. Kein jq nötig. Test lokal: `WPORG_API=file:///pfad/antwort.json bash scripts/wporg-installs.sh /tmp/x`.
  **Einrichten** (einmalig, kein root nötig, als `web412`):
  1. Skript hochladen (vom Repo aus): `scp -i .deploy/id_ed25519 -o UserKnownHostsFile=.deploy/known_hosts scripts/wporg-installs.sh web412@whistle-blower.net:private/wporg-installs.sh`
  2. Einmal von Hand laufen lassen: `ssh … web412@whistle-blower.net 'bash ~/private/wporg-installs.sh ~/html/programmiere/data && cat ~/html/programmiere/data/wporg-installs.json'`
  3. Plesk > Abonnement web412 > Geplante Aufgaben > Aufgabe hinzufügen: Typ „Befehl ausführen“, Befehl `bash /var/www/vhosts/web412.c15.webspace-verkauf.de/private/wporg-installs.sh /var/www/vhosts/web412.c15.webspace-verkauf.de/html/programmiere/data`, Zeitplan täglich (`17 4 * * *`), Benachrichtigung „nur bei Fehlern“. Über Plesk statt `crontab -e`, weil Plesk die crontab aus seiner Aufgabenliste schreibt.
  Ändert sich das Skript, Schritt 1 wiederholen. Sinkt die Zahl wirklich unter die Hälfte, `data/wporg-installs.json` auf dem Server einmal löschen.
- **Nicht von hier verwaltet**, liegt aber im selben Docroot: `impressum/` (zweisprachig) und `GDPRCompliantRecaptcha/` (Feedback-Empfänger) — beide gepflegt im Plugin-Repo unter `server/programmiere.de/`.

**Claude-Konfiguration** (`.claude/`)
- `settings.json` — Projekt-Repos `~/matrix` und `~/wp-plugins/gdpr-recaptcha` als zusätzliche Verzeichnisse, dort **nur lesen**; sensible Pfade gesperrt; Hook `publish-gate.sh`.
- `agents/publish-reviewer.md` — unabhängiges Review (opus) vor jeder Veröffentlichung: PASS/FAIL.
- `rules/writing.md` — Schreibregeln, laden mit Posts, Projektseiten und About.
- `skills/` — `build-log`, `deep-dive`, `diy-post`, `profile-update`, `scheduled-run`.

**Geplante Aufgaben** (claude.ai, laufen in der Cloud mit verbundenem Mac): Build Log sonntags
17:49, Deep Dive am 1. des Monats 9:49 — jeweils nach Skill `scheduled-run`, Ergebnis eine Zeile.

---

## 5. Gelockte Entscheidungen (Kurzform, Details in `docs/decisions/`)

- Englischer Seiteninhalt, deutsche Repo-Doku (0001). Projekte zuerst, Person zuletzt (`docs/POSITIONING.md`).
- Statisch, keine Datenbank, kein CMS (0002); eigener Server, nie GitHub Pages (0009).
- Veröffentlichen nur über das zweistufige Gate, kein direkter Push (0008).
- Keine Drittanfragen: keine fremden Fonts, kein Tracking, keine Cookies (0005). Einzige Ausnahme: die Matrix-Bezahlseite `/projects/matrix/buy/` lädt Paddle.js (Kauf über Paddle); Fußzeile und Datenschutz sagen das.
- Arbeitgeber nur im Werdegang; Matrix-Herkunft/Einsatzort allgemein halten (0006).
