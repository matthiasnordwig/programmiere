// Central identity/links. Empty string = not rendered. Fill in once the accounts are decided.
export const SITE = {
  author: 'Matthias Nordwig',
  tagline: 'Hard problems, cracked with AI agents — and how.',
  github: 'https://github.com/matthiasnordwig',
  linkedin: 'https://www.linkedin.com/in/matthias-nordwig-989269191/',
  email: 'matthias.nordwig@programmiere.de',
  wporg: 'https://wordpress.org/plugins/gdpr-compliant-recaptcha-for-all-forms/',
  // One App Store page for iPhone, iPad and Mac; without a country code Apple picks the visitor's store.
  matrixAppId: '6786311747',
  matrixApp: 'https://apps.apple.com/app/id6786311747',
  // The same app for Windows in the Microsoft Store (live since 2026-11-07); `winget install` takes the same ID.
  matrixWinId: '9PGLD9C1DQJW',
  matrixWin: 'https://apps.microsoft.com/detail/9PGLD9C1DQJW',
  // The Mac app outside the App Store (Apple silicon only, buys reports here through Paddle), as a disk image with its
  // SHA-256 file next to it. The files live on the server in ~/html/programmiere/downloads/matrix/, outside the folders
  // the deploy mirrors (HANDBUCH.md §1 "Mac-DMG"); version and minimum macOS from ~/matrix/app/src-tauri/tauri.conf.json
  // (`version`, `minimumSystemVersion`). A new version: upload first, then change these three values.
  matrixDmgVersion: '0.2.20',
  matrixDmg: '/downloads/matrix/Matrix-0.2.20-mac-arm64.dmg',
  matrixDmgMacos: '13.4',
  // Not linked on the Matrix page until the DMG updates itself (~/matrix/BACKLOG.md "Updater für das Mac-DMG"): without
  // updates a buyer stays on the downloaded version. The file stays on the server; set true to show the line again.
  matrixDmgListed: false,
};
