// Munchmark settings for everyone who opens this copy of the app.

// The Munchmark Plus server (the Cloudflare Worker in worker/gemini-proxy.js). Plus members' Gemini requests go
// through it; free users never touch it. Leave it empty to turn Plus off (each person can still add their own key).
export const GEMINI_PROXY = 'https://api.munchmarkai.app';

// The four Stripe Payment Links, like 'https://buy.stripe.com/…'. Make each link in Stripe with "After payment →
// Don't show confirmation page → Redirect customers to your website" set to
//   https://munchmarkai.app/?paid={CHECKOUT_SESSION_ID}
// so the app can turn the plan on by itself. While all four are empty, the app says the plans are coming soon.
export const CHECKOUT = {
  premiumMonthly: '',
  premiumYearly: '',
  proMonthly: '',
  proYearly: '',
};

// The prices on the Plans page. Keep them the same as the prices in Stripe.
export const PRICES = {
  premiumMonthly: '$0.99', premiumYearly: '$5.99',
  proMonthly: '$1.99', proYearly: '$9.99',
};

// The founding offer on the Plans page: the first yearly Pro members keep this price. Empty hides it.
export const FOUNDING_OFFER = 'Founding offer: the first 200 yearly Pro members keep $9.99 a year for as long as they stay.';

// The Plans page, opened by every "Get a plan" button once a checkout link is set.
export const PLUS_CHECKOUT_URL = Object.values(CHECKOUT).some(Boolean) ? 'plans.html' : '';

// The short price line shown next to the Gemini option.
export const PLUS_PRICE = 'From $0.99 a month';

// Gemini requests a member may send per day (fair use). Keep them the same as PRO_DAILY and PREMIUM_DAILY on the server.
export const PLUS_DAILY_LIMIT = 12;
export const PREMIUM_DAILY_LIMIT = 5;

// MatFuel (the wrestling meal-plan app): its team server, which takes what's logged here and hands it to MatFuel
// when someone connects the two (MatFuel → Me → Munchmark). Leave it empty to hide the option.
export const MATFUEL_SERVER = 'https://matfuel-ai.athanbriggs.workers.dev';
