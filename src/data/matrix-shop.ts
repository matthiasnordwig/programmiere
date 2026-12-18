// Sales data for Matrix evidence reports bought on this website (Paddle is the seller, "Merchant of Record").
// One source for prices, plan limits and the links that Paddle requires to be reachable from the navigation:
// used by the footer (layouts/Base.astro), components/MatrixShopLinks.astro and the pages under projects/matrix/.
// Prices and limits come from ~/matrix/PLAN-kauf-paddle.md §6 and ~/matrix/rechtstexte/leistungsbeschreibung.md;
// change them there first, then here, then in Paddle and App Store Connect (prices must match the App Store).

export const MATRIX_PLANS = [
  { id: 'single', name: 'Single report', price: '€14.99', period: 'once', line: 'One case. Files added up to 30 days after the purchase are covered; issue the report again at any time.' },
  { id: 'personal', name: 'Personal', price: '€49.99', period: 'per year', line: 'Reports for all your cases, on up to 3 devices that create reports.' },
  { id: 'family', name: 'Family', price: '€69.99', period: 'per year', line: 'Reports for all your cases, with one purchase key for up to 18 devices that create reports, shared within your family.' },
] as const;

// Paddle's pages for buyers (checked 2026-12-18; both "last updated 31 March 2026").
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
