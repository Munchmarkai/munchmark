# Munchmark

Calories without the markup. (Formerly called Macro Lens; renamed because other calorie apps already use that name.)

A calorie and nutrition tracker that runs on your phone. No account and no ads. Free users get the on-device recognizer. Three paid plans add Google Gemini: Lite ($0.99 a month or $5.99 a year) for meal photos, Premium ($1.99 a month or $11.99 a year) adds typed foods and pantry scans, and Pro ($2.99 a month or $15.99 a year) adds restaurant menus. Plans are sold with Stripe Payment Links; see `plans.html`.

- **Photo:** packaged foods are identified from the label: the app finds barcodes in the photo, reads the printed words on the phone (Tesseract OCR), groups them by package, checks each package's shape, and matches brand + product name against the Open Food Facts grocery database. Meals without a label use an on-device food recognizer (OpenAI CLIP via Transformers.js).
- **Two ways to recognize food:** free users pick, once, between the free on-device recognizer and Google Gemini with **Munchmark Plus**. With a plan (turned on by itself after a Stripe payment, or a key pasted in Profile → App settings), photos, menu photos, restaurant names and typed foods the app can't find go to Gemini, which reads brands, flavors, restaurant items and portions (your photo details ride along). Packaged items are cross-checked against Open Food Facts / USDA label data, which wins by default. Offline, or on the free plan, everything works on-device. Settings → Advanced also takes a person's own Gemini key instead of Plus. Keys stay on the phone and are left out of backups.
- **Photo + details:** add a description on top of any photo ("6 oz", "with ranch", "salty peanut", "large fries from McDonald's"). Amounts change the portion, flavors and brand words steer the label search, extra foods are added, and it also works with no photo.
- **Brands:** the label reader tries sideways and light-on-dark text, and when it can read the brand but not the flavor it asks you to pick instead of guessing.
- **Restaurants:** McDonald's, Burger King, Wendy's, Taco Bell, KFC, Popeyes, Subway, Chick-fil-A, the big pizza chains and several sit-down chains are recognized from printed words on the packaging (or the image model, if downloaded) and their USDA-analyzed menu items are offered, ranked for the photo. Other chains get typical dishes for that kind of restaurant.
- **Eat out (Foods tab):** type a restaurant or snap its menu board (chains print calories) and get picks sized to what's left of your calories and protein today: best fits, most protein for the calories, and lighter options.
- **Online search (free plan included):** typed foods the app's own list doesn't know, or only half-matches ("oat milk latte" used to come back as oat bran), are looked up in Open Food Facts and USDA FoodData Central automatically. A brand gets its closest product; a food named in general terms ("pad thai") gets the most typical product that has every typed word (calories nearest the median of those products, preferring ones with a listed serving size), and the pick is saved to My foods. The search box shows online matches as you type, first when the app's own list misses a word. USDA searches go through the Munchmark server, which holds the app's api.data.gov key (`FDC_KEY`) and caches answers for a week; without that key, phones fall back to USDA's shared DEMO_KEY (about 30 searches an hour per connection). A person can still put their own key in Profile → App settings.
- **Nutrition label scan:** read the Nutrition Facts on a package, or a screenshot of a website's nutrition info, check the numbers and save it to My foods.
- **Pantry tag:** write "(pantry)" after a food anywhere you type (Type, photo details, recipe lists) to use the exact item from your pantry, e.g. `Chobani yogurt 200 g (pantry)`.
- **Barcode:** scan packaged food for nutrition from Open Food Facts.
- **Type:** write meals like `2 eggs, 2 slices toast, 1 tbsp butter` or search 8,400 USDA foods.
- Tracks calories, protein, carbs, fat, fiber, sugar, saturated fat, cholesterol, sodium, potassium, calcium, iron, magnesium, zinc and vitamins A, C, D, B12 and folate.
- Pantry: snap your cabinet, fridge or groceries (each labeled product is read and matched to the exact brand item; fresh food is spotted by the image model) or add by name/barcode, and get meal ideas or a full-day plan sized to your calorie and macro goals. Describe your diet in your own words (meals and snacks a day, vegetarian/vegan/keto/low carb/halal, allergies, foods to skip or use up, sodium or sugar limits, exact numbers) and the planner follows it.
- Weekly recap: each day, averages, top foods and sport-aware tips, as story-style recaps or a plain report (switch in Settings).
- Body stats: BMI, daily calorie target (Mifflin-St Jeor) with protein at 1 g per pound of body weight (±10% counts as on target), fat at 28% of calories and carbs filling the rest, and body fat blended from a photo check, the U.S. Navy tape formula and BMI.
- **Meals you cook:** snap the ingredient list from a recipe card, cookbook or screen (or type it), weigh the finished pot once, then weigh each bowl (photo of the scale display or type it). The app works out your share of the batch, assuming it's evenly mixed. Packaged ingredients can be added from a photo of the package.
- **Containers:** save your water bottles (capacity, optional empty weight, a few photos) and Tupperware/bowls (empty weight). Snap a bottle and the app recognizes which one and logs its water; a saved container in a scale photo is subtracted automatically.
- **Water and water weight:** water goal from body weight plus practice sweat, quick-add buttons and one-tap bottles. A rough "water weight" (bloat) estimate for the morning from yesterday's sodium, carbs, food still in the gut, bathroom trips, pee color, sweat, sleep, alcohol, creatine and cycle, compared with your normal week. After 10+ morning weigh-ins it learns how strongly your own scale reacts to each factor.
- **Sports:** weigh-ins (morning, before and after practice, bed, official weigh-in) with sweat loss and how much to drink back, practice minutes and effort, weight-class pace capped at 1.5% of body weight a week (never water cutting), Bluetooth heart-rate recording with time in zones, and step/workout/sleep import from a Samsung Health data export.
- **Check-ins:** a 20-second quiz you can take several times a day (energy, hunger, mood, soreness, pee color and count, poops, sleep, practice rating, your own questions). Weeks are compared side by side with a feel score, you can pin weeks you felt great, and it lists what to change to get back to a pinned week.
- **MatFuel link:** wrestlers who also use MatFuel (the team meal plan) connect it from MatFuel → Me → Munchmark (or paste its link code in Profile → MatFuel). The last 7 days of food names and numbers, water and morning weigh-ins are then sent to MatFuel's team server a few seconds after each change, and MatFuel files them into its meals, so nothing is logged twice. Off unless connected; Disconnect deletes them there. The server's address is `MATFUEL_SERVER` in `js/config.js` (empty hides the option); the code is in `js/matfuel.js`.
- Your log is stored only on your device. Use Export backup in Profile → App settings to keep a copy.

## Munchmark plans server

Members' Gemini requests go through the small server in `worker/gemini-proxy.js` (a free Cloudflare Worker). It checks each phone's plan with Stripe, keeps the Gemini key secret and passes the request to Google. It also runs everyone's USDA FoodData Central searches (`/usda/search`, no license needed) so the app's USDA key stays secret; that's the only thing free users use it for.

1. Make a Gemini key at aistudio.google.com/apikey. Before the first sale, turn billing on for its Google project (Plus promises the paid tier, where Google doesn't use requests to improve its products) and set a budget alert in Google Cloud. Flash-Lite costs about $0.002 a photo.
2. Sign up free at dash.cloudflare.com. Open **Workers & Pages → Create**, start from the **Hello World** worker, name it (for example `macro-lens-gemini`) and **Deploy**.
3. Open the worker, choose **Edit code**, replace everything with the contents of `worker/gemini-proxy.js`, and **Deploy**.
4. In the worker's **Settings → Variables and Secrets**, add:
   - `GEMINI_KEY` (Secret): the Gemini key.
   - `STRIPE_KEY` (Secret): a Stripe restricted key (Developers → API keys → Create restricted key) with only **Checkout Sessions: Read** and **Subscriptions: Read**. Use the test-mode key (`rk_test_…`) while testing and swap in the live one (`rk_live_…`) when the account goes live.
   - `LITE_PRICES`, `PREMIUM_PRICES` and `PRO_PRICES` (Text): each plan's Stripe price IDs (`price_…`), monthly and yearly, comma-separated. A payment for any other price doesn't turn a plan on.
   - `LITE_DAILY`, `PREMIUM_DAILY`, `PRO_DAILY` (Text, optional): daily limits, default 3, 8 and 12. `PREMIUM_BIG_DAILY` and `PRO_BIG_DAILY` cap big scans (menus and pantry photos), default 1 and 2.
   Also bind a second KV namespace (for example `munchmark-usage`) with the variable name `USAGE`, so daily counts survive restarts.
   - `ADMIN_KEY` (Secret): a long password of your own (12+ characters) for the free-codes page.
   - `FREE_TIER` (Text): `no` once billing is on. While it's unset, the server refuses the EU, EEA, UK and Switzerland, as Google requires for free-tier keys.
   - `FDC_KEY` (Secret): a free api.data.gov key from fdc.nal.usda.gov/api-key-signup (instant, by email; 1,000 searches an hour). Every phone's USDA searches use it, and answers are cached for a week. Without it, phones use USDA's shared DEMO_KEY.
   - `USDA_HOURLY_LIMIT` (Text, optional): USDA searches per hour from one connection, default 120 (cached answers don't count).
   Then **Deploy**.
   For free codes, also open **Storage & Databases → KV → Create**, name it `munchmark-codes`, then in the worker's **Settings → Bindings → Add → KV namespace** use the variable name `CODES` and pick that namespace. **Deploy** again.
5. In Stripe, make three products, Munchmark Lite, Premium and Pro, each with a monthly and a yearly recurring price. Then make one **Payment Link** per price (six in all). On each link, under **After payment**, choose **Don't show confirmation page** and redirect to `https://munchmarkai.app/?paid={CHECKOUT_SESSION_ID}`. The app reads that, asks the server to check it with Stripe, and turns the plan on. The member's key is their subscription ID (`sub_…`): the app shows it once to copy, and pasting it in Profile → App settings brings the plan back on a new phone.
6. On GitHub, edit `js/config.js`: `GEMINI_PROXY` is the worker's address, `CHECKOUT` holds the six Payment Links (all empty shows "coming soon"), `PRICES` fills the Plans page (and `FOUNDING_OFFER`, if you ever run an offer, adds a line to it), and `PLUS_DAILY_LIMIT`, `PREMIUM_DAILY_LIMIT` and `LITE_DAILY_LIMIT` match the server's limits. Commit.
7. Open the app twice so it picks up the change. Test in Stripe's test mode first: buy a plan with the card 4242 4242 4242 4242, check the app turns it on, then cancel the test subscription and check Gemini stops within 6 hours.

### Free codes for people you choose

Open `https://<your worker address>/admin` (for example `https://api.munchmarkai.app/admin`) and sign in with `ADMIN_KEY`. Type who a code is for and tap **Make code**; **Copy message** copies a ready-to-send text with the code and where to paste it. Each code is permanent and has no daily limit: it works until you flip its switch off (or delete it), and flipping it back on restores it. Changes reach every phone within a minute or two. The page shows when each code was last used. Ten wrong passwords from one connection lock the page for an hour.

How it's protected: the USDA search route answers anyone using your app's site, with no license, but only searches (no Gemini), at most `USDA_HOURLY_LIMIT` an hour per connection, and never shows the key. Everything else: the server only answers your app's site (`ALLOWED_ORIGINS`, default `https://munchmarkai.app` and `https://www.munchmarkai.app`), only with an active plan or free code, only allows the cheap Flash-Lite models, limits each internet connection to `HOURLY_LIMIT` requests an hour (default 40) and each plan to its daily limits (free codes have none). Lite answers meal photos only, and menus are Pro only. Google Search and the full Flash model are taken out, since both cost extra. A plan check is remembered for 6 hours. A canceled subscription's key stops working when the paid period ends. Google's Gemini API terms require users to be 18 or older, so activating a plan confirms that. Older Lemon Squeezy license keys still work as Pro if `LS_STORE_ID` is set.

Update order: upload the new app first, then the new worker code, so phones on the old app version aren't cut off mid-update.

## Install on Android

Open the site in Chrome, tap the ⋮ menu, then **Add to home screen → Install**. It opens full screen like any app and works offline (barcode lookups need a connection).

## Data and credits

- Nutrition: USDA National Nutrient Database for Standard Reference, Release 28 (public domain).
- Barcodes: [Open Food Facts](https://world.openfoodfacts.org), Open Database License.
- Recognizer: [Xenova/clip-vit-base-patch32](https://huggingface.co/Xenova/clip-vit-base-patch32), downloaded once from Hugging Face on first use.
- Runtime: [Transformers.js](https://github.com/huggingface/transformers.js) 3.8.1 (Apache-2.0), bundled in `vendor/`.
- Label reading: [Tesseract.js](https://github.com/naptha/tesseract.js) 7.0.0 with the English LSTM model (Apache-2.0), bundled in `vendor/tesseract/`.
- Branded labels and typical dishes online: [USDA FoodData Central](https://fdc.nal.usda.gov) (CC0, public domain).
- Restaurant items: USDA's analyses of chain restaurant food in SR28 (2010s); chains change recipes, so treat them as close estimates.
- Scale displays: the seven-segment model `ssd_int` from [tessdata_ssd](https://github.com/Shreeshrii/tessdata_ssd) (Apache-2.0), bundled in `vendor/tesseract/`.
- Plus recognition: [Google Gemini API](https://ai.google.dev) ([terms](https://ai.google.dev/gemini-api/terms)). Search suggestions from Google are shown with grounded answers.
- Privacy policy, terms and full license texts: `privacy.html`, `terms.html`, `notices.html` (from `THIRD_PARTY_NOTICES.md`). Support: munchmarksupport@gmail.com.
- Product search: Open Food Facts [Search-a-licious](https://search.openfoodfacts.org) API, falling back to the classic search API and then to USDA FoodData Central branded labels when Open Food Facts search is unavailable; requests are rate-limited and cached on the phone.

Estimates are for tracking, not medical advice. Web apps can't read Samsung Health, Health Connect or Apple Health directly; that needs an app-store version.
