// Sales data for Matrix evidence reports bought on this website (Paddle is the seller, "Merchant of Record").
// One source for prices, the sales status and the links that Paddle requires to be reachable from the navigation: used by
// the footer (layouts/Base.astro), components/MatrixShopLinks.astro and the Matrix sales pages (pages/[...lang]/projects/).
// Prices and limits come from ~/matrix/PLAN-kauf-paddle.md §6 and ~/matrix/rechtstexte/leistungsbeschreibung.md;
// change them there first, then here (amounts) and in every language file (plan lines with limits, src/i18n/matrix/lang/),
// then in Paddle and App Store Connect (prices must match the App Store).

// Names and one-line descriptions of the plans are text and live in the language files (plans.*, src/i18n/matrix/).
export const MATRIX_PLANS = [
  { id: 'single', amount: 14.99, period: 'once' },
  { id: 'personal', amount: 49.99, period: 'year' },
  { id: 'family', amount: 69.99, period: 'year' },
] as const;
export const MATRIX_CURRENCY = 'EUR';

// Whether a Matrix version already sells on this website. false until an app update with the Paddle purchase is out and the
// live purchase server sells (status.php "buy": true); until then the Windows app says "Paid reports are coming to Windows
// soon" (~/matrix/handbuch/kauf.md "Ohne Store") and the pages say that buying here is not open yet. Set to true in the
// same deploy that opens sales, and update the dates of pricing, terms/website and privacy.
export const WEBSITE_SALES_OPEN = false;

// Paddle's pages for buyers (checked 2026-12-18: buyer terms and refund policy "last updated 31 March 2026", privacy
// notice 16 March 2026). paddle.net offers "Request refund", "Cancel subscription", "Request receipt" after "Look up my
// purchase" (seen 2026-12-18).
export const PADDLE = {
  portal: 'https://paddle.net/', // buyer portal: find an order, request a refund, cancel a subscription
  buyerTerms: 'https://www.paddle.com/legal/checkout-buyer-terms',
  refundPolicy: 'https://www.paddle.com/legal/refund-policy',
  privacy: 'https://www.paddle.com/legal/privacy',
};

// Pages every Matrix sales page links to; the footer shows the same list. Labels in the language files (shop.*),
// addresses per language from src/i18n/matrix/locales.ts.
export const MATRIX_SHOP_LINKS = [
  { page: 'pricing', label: 'pricing' },
  { page: 'termsWebsite', label: 'terms' },
  { page: 'refunds', label: 'refunds' },
  { page: 'privacy', label: 'privacy' },
] as const;

// Way to cancel a subscription, on every page (footer) and on the sales pages (MatrixShopLinks). § 312k BGB obliges the
// trader who sells the subscription, which is Paddle; cancelling itself runs in Paddle's buyer portal
// (~/matrix/rechtstexte/README.md, "Kündigen"). The German words "Verträge hier kündigen" stand next to the label in
// every language (on German pages they are the label).
export const MATRIX_CANCEL = { href: PADDLE.portal, labelDe: 'Verträge hier kündigen' };
