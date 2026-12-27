"""Small synthesized sound effects for the film, placed on the same beats as the drawing.
python3 make_sfx.py MUSIC.wav OUT.wav   (mixes them quietly under the music)"""
import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; rng = np.random.default_rng(4)
t_ = lambda d: np.arange(int(d * SR)) / SR
def env(n, a=.004, k=5): t = np.linspace(0, 1, n); e = np.exp(-k * t); m = int(a * SR); e[:m] *= np.linspace(0, 1, m); e[-200:] *= np.linspace(1, 0, 200); return e
def tone(f0, f1, d, k=5): t = t_(d); f = f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), k=k)
def noise(d, lo, hi, k=5): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), rng.standard_normal(int(d * SR))) * env(int(d * SR), k=k)
def whoosh(d=.4, lo=300, hi=2600):
    n = int(d * SR); x = rng.standard_normal(n); out = np.zeros(n); w = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    for i, f in enumerate(np.geomspace(lo, hi, 6)): out += sosfilt(butter(2, [f * .8, f * 1.25], 'band', fs=SR, output='sos'), x) * np.exp(-((np.linspace(0, 1, n) - i / 5) / .22) ** 2)
    return out * w
def add(*xs): n = max(map(len, xs)); o = np.zeros(n); [o.__setitem__(slice(0, len(x)), o[:len(x)] + x) for x in xs]; return o
pop = lambda f=520: tone(f, f * 1.9, .09, 4)
hop = lambda f=380: tone(f, f * 1.6, .11, 4) * .7
bonk = lambda: add(tone(190, 75, .32, 6) * 1.2, noise(.05, 500, 3000, 6) * .7, tone(720, 640, .2, 8) * .25)
bite = lambda: add(noise(.07, 900, 6000, 6), np.r_[np.zeros(1700), noise(.06, 1500, 8000, 6) * .8], tone(240, 150, .06, 5) * .5)
stamp = lambda: add(tone(150, 60, .16, 6), noise(.05, 200, 1800, 6) * .8)
click = lambda: noise(.025, 1800, 7000, 6)
shutter = lambda: add(noise(.03, 1500, 8000, 6), np.r_[np.zeros(3300), noise(.045, 900, 6000, 6)])
beep = lambda: tone(1480, 1480, .11, 1.5) * .5
ding = lambda: add(tone(1318, 1318, .5, 6), tone(1976, 1976, .5, 7) * .5) * .5
splash = lambda: add(noise(.7, 500, 5000, 5), tone(300, 110, .25, 5) * .6)
bloop = lambda: tone(260, 620, .16, 3)
S = [(.05, whoosh, .5), (2.42, lambda: whoosh(.5), .5), (3, bonk, 1.25), (3.45, stamp, .5), (3.5, whoosh, .6),
     (4.1, whoosh, .4), (5, bite, 1), (5.5, bite, 1), (6, bite, 1), (6.25, whoosh, .35), (6.75, ding, .6), (7.35, lambda: whoosh(.6), .8), (8.5, lambda: pop(420), .8)]
S += [(8.5 + i * .5, lambda f=520 + 90 * i: pop(f), .7) for i in range(4)] + [(10.75, whoosh, .5), (11.4, lambda: whoosh(.55), .7)]
S += [(13, shutter, 1), (13.5, ding, .5), (13.7, whoosh, .3), (14.9, beep, .8), (15.5, ding, .5), (15.75, whoosh, .45)] + [(16.35 + i * .055, click, .3) for i in range(18)] + [(17.5, ding, .5), (17.55, lambda: whoosh(.5), .7)]
S += [(18.5 + i * .5, lambda i=i: bloop() if i % 2 else hop(300), .4) for i in range(10)] + [(23.05, whoosh, .4), (23.5, lambda: whoosh(.5), .8)]
S += [(24.4 + i * .16, click, .16) for i in range(18)] + [(27.55, lambda: whoosh(.75, 2400, 400), .7), (28.5, splash, .9), (29.5, bloop, .6), (30.35, bloop, .6), (31.2, lambda: whoosh(.8, 200, 1500), .9)]
S += [(32.55, whoosh, .4), (33, ding, .4), (33.95, whoosh, .45), (34.5, lambda: tone(180, 120, .1), .7)] + [(35 + i * .16, lambda i=i: hop(300 + 40 * i), .6) for i in range(5)] + [(35.85, whoosh, .45), (36.5, pop, .6), (36.7, lambda: pop(600), .6), (36.9, lambda: pop(700), .6), (37.4, lambda: whoosh(.55), .6)]
S += [(38 + i * .25 + .12, lambda i=i: pop(330 * 2 ** (([0, 2, 4, 5, 7, 9, 12][i]) / 12)), .6) for i in range(7)] + [(39.58 + i * .28, lambda: hop(420), .35) for i in range(6)] + [(41, ding, .7), (41.4, whoosh, .6)]
S += [(42.5, stamp, .8), (43.5, stamp, .8), (45.4, lambda: whoosh(.6, 2200, 300), .8), (46.05, whoosh, .5), (46.95, whoosh, .7), (47.14, ding, .9), (47.5, stamp, 1), (47.75, stamp, 1), (48, stamp, 1), (48.5, pop, .5), (48.75, lambda: pop(600), .5), (49, lambda: pop(700), .5), (51.15, lambda: whoosh(.7), .8)]
S += [(52.5, bite, .9), (53, bite, .9), (53.5, bite, .9), (53.7, whoosh, .3), (54.25, ding, .5), (54.5, pop, .7), (56.05, lambda: whoosh(.5), .3), (57, bite, 1), (57.25, ding, .35), (58, bite, .7)]
sr, m = wavfile.read(sys.argv[1]); assert sr == SR; m = m.astype(float) / (32768 if m.dtype == np.int16 else 1)
fx = np.zeros(len(m) + SR)
for at, f, v in S: x = f(); x = x / np.abs(x).max() * v; i = int(at * SR); fx[i:i + len(x)] += x[:len(fx) - i]
y = m + fx[:len(m), None] * .2
pk = np.abs(y).max(); print('sfx', len(S), 'music rms %.3f  sfx rms %.3f  peak before limiter %.2f' % (m.std(), fx.std() * .2, pk))
y = np.where(np.abs(y) > .8, np.sign(y) * (.8 + .12 * np.tanh((np.abs(y) - .8) / .12)), y)   # soft ceiling at about -0.7 dB
wavfile.write(sys.argv[2], SR, (y * 32767).astype(np.int16))
