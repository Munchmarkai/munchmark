# Launch film (60 s): storyboard and music
- `music/make_music.py OUTDIR` renders both tracks (120 BPM, 30 bars, cuts on bar lines). Samples: FluidR3_GM (MIT).
- `storyboard/frames.js`, `monkey.js`: the scene drawings and the green monkey rig. Serve the repo root and run `node video/storyboard/render.js http://localhost:8123 OUTDIR`.
- `storyboard/index.html` is the review page; it expects `frame-*.jpg` and `music-A.mp3` / `music-B.mp3` beside it.

## The film (`film/`)

`film/film.js` draws the whole film as a function of time, `frame(seconds, vertical)`, so every frame is repeatable. `film/lib.js` holds the easing, text, logo and monkey-pose helpers. Open `film/index.html?play` (or `?play&v` for vertical) from a local server to watch it without sound.

- **Prices:** `PLANS` and `PLANS_LINE` at the top of `film/film.js`. They come from the business plan of Dec 26, 2026, and must match Stripe.
- **Web address:** `SITE`, same place.
- **Render:** serve the repo root, then `node video/film/render.js http://localhost:8123 out.mp4 h` (or `v`). About 3 minutes each.
- **Sound:** `python3 video/music/make_sfx.py music.wav mix.wav` adds the sound effects, then ffmpeg joins sound and picture.
- **Checks:** `film/sheet.js` makes contact sheets; `film/track.js` lists any frame where the monkey vanishes or jumps. `film/motion.js` flags any single frame where his place, size or a limb snaps (cuts at 4 and 8 s and quick turns are expected).

The finished MP4s are not in the repo because of their size. The storyboard shows the older single Plus price.
