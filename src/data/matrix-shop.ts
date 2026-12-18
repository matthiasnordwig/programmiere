// Sales data for Matrix evidence reports bought on this website (Paddle is the seller, "Merchant of Record").
// One source for prices, plan limits, the sales status and the links that Paddle requires to be reachable from the
// navigation: used by the footer (layouts/Base.astro), components/MatrixShopLinks.astro and the pages under projects/matrix/.
// Prices and limits come from ~/matrix/PLAN-kauf-paddle.md §6 and ~/matrix/rechtstexte/leistungsbeschreibung.md;
// change them there first, then here, then in Paddle and App Store Connect (prices must match the App Store).

export const MATRIX_PLANS = [
  { id: 'single', name: 'Single report', price: '€14.99', period: 'once', line: 'One case. Files added up to 30 days after the purchase are covered; issue the report again at any time.' },
  { id: 'personal', name: 'Personal', price: '€49.99', period: 'per year', line: 'Reports for all your cases, on up to 3 devices that create reports.' },
  { id: 'family', name: 'Family', price: '€69.99', period: 'per year', line: 'Reports for all your cases, with one purchase key for up to 18 devices that create reports, shared within your family.' },
] as const;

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

// Links every Matrix sales page shows; the footer shows the same list.
export const MATRIX_SHOP_LINKS = [
  { href: '/projects/matrix/pricing/', label: 'Pricing' },
  { href: '/projects/matrix/terms/website/', label: 'Terms' },
  { href: '/projects/matrix/refunds/', label: 'Refunds' },
  { href: '/projects/matrix/privacy/', label: 'Privacy' },
];

// Way to cancel a subscription, on every page (footer) and on the sales pages (MatrixShopLinks). § 312k BGB obliges the
// trader who sells the subscription, which is Paddle; cancelling itself runs in Paddle's buyer portal
// (~/matrix/rechtstexte/README.md, "Kündigen").
export const MATRIX_CANCEL = { href: PADDLE.portal, label: 'Cancel subscription', labelDe: 'Verträge hier kündigen' };
