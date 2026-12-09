# Munchmark UX redesign: implementation plan

Working plan for the *UX Redesign Specification* (12 pages) and the current 44-screen light/dark collection.
The rule from the spec: keep the look (hand-drawn stomach, glass, scale and fridge; green brand; colored macros;
yellow Log button; light and dark), and change the structure, hierarchy and flows.

## Where each spec destination lives in the code today

| Spec destination | Today in the app | Code |
| --- | --- | --- |
| **Today** | `#view-today`: date strip, stomach, macros, "Next" note, water module, meals timeline, sport card, activity and weight modules, More nutrition. Full screens below it: `#view-water`, `#view-ww` | `renderToday`, `renderStrip`, `renderNext`, `renderHydra`, `renderDay`, `renderSportCard`, `renderActivity`, `renderWeightMod`, `renderMoreNut`; `renderWater`, `renderWaterWeight` in `js/app.js` |
| Today details | Nutrient pages (`#view-macro`), calendar (`#view-cal`) | `renderMacro`, `renderCal` |
| **Log (+)** | One sheet with everything: meal chips, type box, Snap it, barcode / label / gallery, Again, water, weight, sport buttons | `renderLogSheet`, `openLog`, `closeLog` |
| Food pipeline | Add food (`#view-scan`): Photo / Barcode / Type, then the shared plate (review) with nutrition facts and "Add to Lunch" | `renderScan`, `renderPhoto`, `typeAdd`, `lookupBarcode`, `renderPlate` |
| **History** | Week / Month, filter chips (Food, Water, Weight, Training), charts, week recap and Weekly Wrapped, weeks list | `renderHistory`, `renderWeek`, `js/wrapped.js`, `js/week.js` |
| **Foods** (was Kitchen) | Pantry hero, four tiles (Eat out, My foods, Cook a batch, Containers), saved meals, my foods | `renderKitchen`, `renderMeals`, `renderPantry`, `renderEatOut`, `renderContainers` |
| **Profile** (was Me) | Daily plan, Sport, Today layout switches, Body, App | `renderMeHome`, `renderBody`, settings markup in `index.html` |
| Sports | Own screen with Today / Check-in / History / Compare / Setup | `renderSports` and the `*HTML` helpers after it, `js/sports.js` |

Data already matches the spec's "one source of truth": every food, drink, weigh-in, training session and check-in
is stored on one dated day record (`S.days[date]`), and every summary is worked out from it. No data model changes
are needed for any phase below.

## Decisions (settled 2026-12-09)

1. **Today's Food / Water / Water weight tabs: removed.** Today is one scrolling dashboard, as the spec says. It
   isn't every old card stacked: each module is a short summary, and the full Water and Water-weight screens moved
   one tap below Today.
2. **Log first screen: four-way choice** (Food, Water, Weight, Activity), shown as a **radial fan** of four bubbles
   on an arc above the + (the + turns into a ×). An empty meal slot still opens straight to Food, and a weigh-in
   slot straight to Weight, so the extra tap only happens from the +.
3. **Body-fat photo: stays in Profile → Body**, with its existing wording, and shown nowhere else.
4. **Gemini first for paying users.** With Munchmark Plus (or the person's own Gemini key), food photos and typed
   food go to Gemini only: the on-device recognizer, the package-photo reader and the app's own word matching don't
   run. The person's own saved foods and `@pantry` items still fill in locally. Offline, or after "Keep on-device"
   at the one-time Gemini OK, the free path runs. The Barcode scanner and the food search list are unchanged.

No spec item conflicts with a technical constraint. The app is plain HTML, CSS and JavaScript with data stored on
the phone, so every change is in `index.html`, `css/app.css` and `js/app.js`.

## Phases

### Phase 1: Foundation (done on this branch)
- [x] Rename the tabs and every on-screen mention: Kitchen → **Foods**, Me → **Profile**. Internal ids
      (`kitchen`, `body`) are unchanged, so saved data and links still work. MatFuel's own "Me" tab is not renamed.
- [x] One back model (`parentOf`, `goUp`, `syncHistory`): every screen below a tab has a parent. The on-screen
      back button and the phone's back button both go there, and back closes the Log sheet first. Before, the
      phone's back button only worked on nutrient pages and the calendar; elsewhere it left the app.
- [x] Back buttons name where they go: Add food says "Today" (was "Back"); pantry and meals say "Foods"; Profile
      pages say "Profile".
- [x] Shared date context: a past day shows an orange "You're looking at Monday, Dec 7" bar with **Back to today**,
      and the Log sheet and Add food show the same orange day pill, so nothing gets logged to the wrong day by
      accident.
- [ ] Shared card and button rules (spacing scale, one card style, primary/secondary/destructive buttons). Planned
      with Phase 6 so it's done once, across every screen.

### Phase 2: Today (done on this branch)
- [x] No more Food / Water / Water weight tabs. Top to bottom: date and week strip (and the past-day bar), the
      stomach with kcal left, macros, the "Next" note, then modules.
- [x] **Water module:** oz of goal, a small glass and a progress bar, +8 / +16 and up to two saved bottles. Tapping
      it opens the full **Water** screen (the big glass, every drink, bottle photos, undo), one level below Today.
- [x] **Today's meals:** the timeline now holds meals only, with dashed slots for meals not logged and the Now line.
      Drinks, weigh-ins, training and check-ins moved into their own modules.
- [x] **Activity module:** the day's training sessions and check-ins, shown only when there are some. The sport
      card (class, pace, ways in) still shows above it when a sport is on.
- [x] **Weight module:** shown when a weight was logged that day, or Water weight / Weight trend is on in Profile,
      or a sport tracks the morning weigh-in. It lists the day's weigh-ins and how much is likely water, plus the
      4-week trend if that's on. "Water weight" opens the full scale screen, one level below Today.
- [x] **More nutrition:** fiber, sugar, sodium and the rest are folded away under one row, with the link to every
      vitamin and mineral inside. Profile's "Key nutrients open on Today" opens it without a tap.
- [x] The Wrapped banner moved from the top of Today to the bottom.
- [x] Water and Water weight join the back model (`parentOf` → Today), so the phone's back button returns to Today,
      and a past day shows its orange day pill on both screens.
- [x] Reorder or hide modules from Profile: done in Phase 5 (Profile → Dashboard).

### Phase 3: Logging (done on this branch)
- [x] The + fans out four bubbles on an arc (Food, Water, Weight, Activity, using the app's own drawings), and turns
      into a × to close. Each opens a short step in the sheet, whose back arrow returns to the fan. A past day shows
      "Logging to …" above the fan. The phone's back button and Escape close it.
- [x] **Food:** meal chips, type it, **Snap it** and **Barcode** side by side, Again, and saved meals/pantry. Nutrition
      label and From gallery sit under "More ways".
- [x] **Water:** saved bottles, +8 to +32 oz, any other amount, and a running total; it stays open for several drinks.
      A link opens the full Water screen.
- [x] **Weight:** morning weight, with other weigh-ins (sport on) and the water-weight screen one tap away.
- [x] **Activity:** Practice and Check-in with a sport on, or "Log a workout" without one.
- [x] Add food: "closer match" and "change its nutrition" folded into one "Not quite right?" row per item; the plate's
      Nutrition Facts folded behind one row.
- [x] Each plate item shows where its numbers came from: USDA, Package data, Your label (solid) or Estimate.
- [ ] Ask for confirmation on low-confidence photo matches. The recognizer already says "Not sure about this one"
      below 30%; a stronger step is left for Phase 6 testing with real photos.

### Phase 4: History (done on this branch)
- [x] One selector, one thing at a time: Nutrition, Water, Weight, Activity (replaces the four on/off chips).
      Activity shows for everyone: sessions and minutes per day, plus check-ins and Training history with a sport on.
- [x] The week's recap and Wrapped sit under Nutrition; "Weeks to look at" stays under every view.
- [x] Compare weeks and pinned weeks moved out of Sports into a History sub-screen (`#view-compare`, back → History).
      Sports keeps Today, Check-in and History; its old Compare tab falls back to Today.
- [x] Wrapped plays 5 slides by default (cover, average calories, macros, tips, end) instead of 11. The last slide
      offers "See full report" and "Play every slide".

### Phase 5: Foods, Profile, Sports, dashboard (done on this branch)
- [x] Foods, top to bottom: one search (recent foods, saved meals, my foods), **Recent** (one tap logs it again to
      the day Today shows), **Saved meals** (pinned first), **My foods** (always shown, with a real empty message and
      "See all"), the **Pantry** card, then **More tools**: Eat out, Cook a batch, Containers. The "My foods" tile and
      its toast are gone.
- [x] Profile groups: Daily plan, Goals, Personal information, Sports, Dashboard, App settings, Data and privacy
      (backup, privacy policy, terms).
- [x] Sports: the summary is the sport card on Today; sessions and check-ins go through + → Activity; Compare weeks
      and Training history open from History; setup and "Training details" sit under Profile → Sports. The Sports
      screen is the deeper athlete view only.
- [x] **Today dashboard** (Profile → Dashboard): show or hide Water, Today's meals, Activity, Weight and More
      nutrition, move each up or down, and **Restore default**. The Weight and More nutrition options (water weight
      every day, weight trend, open without a tap) moved here from Profile's old "Today layout". Stored as
      `settings().dash` and kept across reloads; the stomach and macros always stay first.

### Phase 6: Polish and validation (done on this branch)
- [x] One card padding (`--pad-card`) for modules, notes, the sport card, dashboard rows and the Foods pantry card.
- [x] Dark mode: background, surfaces and lines lifted off near-black (`--bg #0C110E`, `--surface #1A211D`,
      `--surface-2 #252E28`, `--line #344039`) so cards separate from the page; same structure as light.
- [x] Water sits beside Protein, Carbs and Fat under the stomach (small glass, oz of goal, opens Water), so calories,
      macros and hydration all show in the first screen on a 390×844 phone. The Water module stays below.
- [x] Low-confidence photo guesses (under 30%) ask before adding: "The app is only N% sure this is X. Is it?" with
      "Yes, add it" and "No, type it".
- [x] A logged saved meal is tagged "Saved meal" on Today instead of its ingredients' source.
- [x] Acceptance tests walked in light and dark with a Playwright script (below).

## Acceptance tests (spec section 8)
- [x] See calories, macros and hydration on Today at a glance.
- [x] Log a food by search into the right meal.
- [x] Log a packaged food by barcode and confirm the match (lookup stubbed in the test; the plate is the confirm step).
- [x] Log a mixed meal from a photo, then fix the portion (Gemini path, answer stubbed in the test).
- [x] Add water from Today without going through several screens.
- [x] Record a weight or an activity session.
- [x] Find and repeat a saved meal.
- [x] Find last week's nutrition and activity summary.
- [x] Change which Today modules show, reorder them, and restore the default.
- [x] Switch light/dark and see the same hierarchy and identity.

### After Phase 6: flat pages
- [x] No outlined, padded boxes stacked on a screen: Today's modules, notes, the sport card, the Foods pantry card,
      dashboard rows, the plate and package cards sit on the page, divided by space and a hairline.
- [x] No outlines on anything in either theme: buttons, inputs, chips, tabs, switches, bars, dots and picture
      frames show by a brighter fill (`--fill`, `--fill-hi`, `--track`) instead. Only the drawings themselves (the
      stomach, the fridge and pantry art, the SVG pictures) keep their lines.
