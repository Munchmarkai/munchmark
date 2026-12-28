// Munchmark settings for everyone who opens this copy of the app.

// The Munchmark Plus server (the Cloudflare Worker in worker/gemini-proxy.js). Plus members' Gemini requests go
// through it; free users never touch it. Leave it empty to turn Plus off (each person can still add their own key).
export const GEMINI_PROXY = 'https://api.munchmarkai.app';

// The six Stripe Payment Links, like 'https://buy.stripe.com/…'. Make each link in Stripe with "After payment →
// Don't show confirmation page → Redirect customers to your website" set to
//   https://munchmarkai.app/?paid={CHECKOUT_SESSION_ID}
// so the app can turn the plan on by itself. While all six are empty, the app says the plans are coming soon.
export const CHECKOUT = {
  liteMonthly: '',
  liteYearly: '',
  premiumMonthly: '',
  premiumYearly: '',
  proMonthly: '',
  proYearly: '',
};

// The prices on the Plans page. Keep them the same as the prices in Stripe.
export const PRICES = {
  liteMonthly: '$0.99', liteYearly: '$5.99',
  premiumMonthly: '$1.99', premiumYearly: '$11.99',
  proMonthly: '$2.99', proYearly: '$15.99',
};

// An offer line on the Plans page, shown with yearly prices. Empty hides it. (The founding offer was dropped Dec 26.)
export const FOUNDING_OFFER = '';

// The Plans page, opened by every "Get a plan" button once a checkout link is set.
export const PLUS_CHECKOUT_URL = Object.values(CHECKOUT).some(Boolean) ? 'plans.html' : '';

// The short price line shown next to the Gemini option.
export const PLUS_PRICE = 'From $5.99 a year';

// Gemini requests a member may send per day (fair use). Keep them the same as PRO_DAILY, PREMIUM_DAILY and
// LITE_DAILY on the server.
export const PLUS_DAILY_LIMIT = 12;
export const PREMIUM_DAILY_LIMIT = 8;
export const LITE_DAILY_LIMIT = 3;

// MatFuel (the wrestling meal-plan app): its team server, which takes what's logged here and hands it to MatFuel
// when someone connects the two (MatFuel → Me → Munchmark). Leave it empty to hide the option.
export const MATFUEL_SERVER = 'https://matfuel-ai.athanbriggs.workers.dev';
