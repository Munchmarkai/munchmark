# Launch film (60 s): storyboard and music
- `music/make_music.py OUTDIR` renders both tracks (120 BPM, 30 bars, cuts on bar lines). Samples: FluidR3_GM (MIT).
- `storyboard/frames.js`, `monkey.js`: the scene drawings and the green monkey rig. Serve the repo root and run `node video/storyboard/render.js http://localhost:8123 OUTDIR`.
- `storyboard/index.html` is the review page; it expects `frame-*.jpg` and `music-A.mp3` / `music-B.mp3` beside it.
