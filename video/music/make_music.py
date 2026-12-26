"""Builds the 60 s Munchmark film music: 120 BPM, 30 bars of 2 s, every scene cut on a bar line.
Needs: fluidsynth + FluidR3_GM.sf2 (MIT), ffmpeg, numpy, scipy, mido.  Usage: make_music.py OUTDIR
Two arrangements share one timing map, so either fits the same picture:
  A  hand drums lead, piano behind      B  marimba and kalimba lead, nylon guitar behind"""
import sys, os, subprocess, random, tempfile
from concurrent.futures import ThreadPoolExecutor
import numpy as np, mido
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
SR, SF2, TPB = 48000, '/usr/share/sounds/sf2/FluidR3_GM.sf2', 480
BARS, LEN = 30, 60.0
KICK, RIM, CLAP, TAMB, BONGO_H, BONGO_L, C_MUTE, C_OPEN, C_LOW, SHAK, CLAVE, WB_H, WB_L, COWB, TRI, TOM_L, TOM_M, TOM_H = 36,37,39,54,60,61,62,63,64,70,75,76,77,56,81,43,47,50
# Dadd9 | Bm7 | Gmaj7 | Asus: open and sunny, no big drops
CH = [([62,66,69,76],38),([62,66,69,71],35),([62,66,67,71],43),([62,64,69,71],45)]
RIFF = [(0,74),(.75,78),(1.5,81),(2,78),(2.75,76),(3.5,74)]
RIFF2 = [(0,71),(.75,74),(1.5,78),(2.5,76),(3,74),(3.5,69)]
RIFF3 = [(0,79),(.75,78),(1.5,74),(2,71),(2.75,74),(3.5,76)]
RIFF4 = [(0,76),(.75,74),(1.5,71),(2,69),(3,73),(3.5,76)]
RIFFS = [RIFF,RIFF2,RIFF3,RIFF4]

def compose(v):
    rnd = random.Random(7); T = {}
    def n(tr, bar, beat, note, vel, dur=.4):
        b = bar*4 + beat
        if round((beat*4) % 2, 3) == 1: b += .025           # a touch of swing on the off sixteenths
        b += rnd.uniform(-.006, .006) if beat % 1 else 0     # downbeats stay exact, for the picture cuts
        T.setdefault(tr, []).append((max(0,b), note, max(1,min(127,int(vel+rnd.uniform(-6,6)))), dur))
    def shaker(bar, k=1.0):
        for i in range(16): n('shaker', bar, i/4, SHAK, (78 if i%4==0 else 40 if i%2 else 58)*k)
    def congas(bar, k=1.0, fill=False):
        pat = [(0,C_LOW,88),(.5,C_MUTE,52),(1,C_MUTE,84),(1.5,C_OPEN,74),(1.75,C_OPEN,58),(2,C_MUTE,60),(2.5,C_LOW,82),(3,C_MUTE,80),(3.5,C_OPEN,92),(3.75,C_OPEN,70)]
        if fill: pat = pat[:6] + [(2.5+i*.25,[C_OPEN,C_OPEN,C_LOW,C_MUTE,C_LOW,C_OPEN][i],70+i*8) for i in range(6)]
        for b,x,vel in pat: n('hand', bar, b, x, vel*k)
    def bongos(bar, k=1.0):
        for b,x,vel in [(0,BONGO_H,80),(.5,BONGO_H,46),(.75,BONGO_H,56),(1,BONGO_L,66),(1.5,BONGO_H,74),(2,BONGO_H,60),(2.25,BONGO_H,48),(2.75,BONGO_H,70),(3,BONGO_L,80),(3.5,BONGO_H,62)]: n('hand', bar, b, x, vel*k)
    def kick(bar, k=1.0):
        for b,vel in [(0,104),(1.75,66),(2,96),(3.5,60)]: n('kick', bar, b, KICK, vel*k)
    def clap(bar, k=1.0):
        for b in (1,3): n('clap', bar, b, CLAP, 86*k)
    def bass(bar, k=1.0):
        r = CH[bar%4][1]
        for b,x,d in [(0,r,.7),(1.5,r,.4),(2,r+7,.6),(3.5,r+(5 if r<43 else -5),.4)]: n('bass', bar, b, x, 78*k, d)
    def piano(bar, k=1.0, hits=((0,1.4),(1.5,.5),(2.5,1.2))):
        for b,d in hits:
            for i,x in enumerate(CH[bar%4][0]): n('piano', bar, b+i*.008, x, (56-i*3)*k, d)
    def guitar(bar, k=1.0):
        c = CH[bar%4][0]; order = [0,2,1,3,2,1,3,2]
        for i,o in enumerate(order): n('guitar', bar, i*.5, c[o]-(12 if i==0 else 0), (64 if i%4==0 else 50)*k, .9)
    def mallet(bar, k=1.0, oct=0):
        for b,x in RIFFS[bar%4]: n('mallet', bar, b, x+oct, (88 if b in (0,2) else 72)*k, .5)
    B = v == 'B'
    def groove(bar, k=1.0, fill=False, mal=1.0):
        kick(bar,k); clap(bar,k); shaker(bar,k); bass(bar,k)
        if B: bongos(bar,.72*k); mallet(bar,mal*k); guitar(bar,k)
        else: congas(bar,k,fill); piano(bar,k); (mallet(bar,.62*mal*k) if mal>.9 else None)
        if fill:
            for i in range(4): n('wood', bar, 3+i*.25, [WB_H,WB_H,WB_L,WB_H][i], 66+i*9)
    # 1  0-4 s  the price wall: tiptoe wood blocks, a tail-off and a held breath before the logo
    for bar in (0,1):
        for b,x in [(0,WB_L),(.5,WB_H),(1,WB_L),(1.5,WB_H),(1.75,WB_H),(2,WB_L),(2.5,WB_H)] + ([(3,WB_L),(3.5,WB_H)] if bar==0 else []): n('wood', bar, b, x, 84)
        for b,x in ([(0,47),(1,50),(2,54),(3,50)] if bar==0 else [(0,47),(1,45),(2,42)]): n('pizz', bar, b, x, 84, .3); n('pizz', bar, b, x+12, 60, .3)
    for i in range(3): n('hand', 0, 3+i*.25, BONGO_H, 48+i*10)
    n('kick',1,2,KICK,100); n('hand',1,2,C_LOW,110)                    # the bonk at 3.0 s
    # 2  4-8 s  logo bite
    groove(2,1.0,mal=0); groove(3,1.0,True,mal=0)
    for i,x in enumerate([62,69,74,78,81]): n('guitar' if B else 'piano', 2, i*.03, x, 84, 3)
    n('tri',2,0,TRI,70)
    # 3-4  8-18 s  the + fan, then snap / barcode / type
    for bar in range(4,9): groove(bar, .95 if bar<6 else 1.0, bar in (5,8))
    for bar,x in ((6,CLAVE),(7,TRI),(8,RIM)): n('wood',bar,0,x,96)
    # 5  18-24 s  the stomach fills: one rising run per macro
    for j,bar in enumerate((9,10,11)):
        groove(bar,1.0,bar==11,mal=.8)
        run = [62,66,69,74,78] if j==0 else [66,69,74,78,81] if j==1 else [69,74,78,81,86]
        for i,x in enumerate(run): n('bell', bar, 2+i*.25, x+12, 60+i*7, .5)
    # 6  24-28 s  nutrition label unrolls
    for bar in (12,13):
        groove(bar,.92,mal=.8)
        for i in range(16): n('tamb', bar, i/4, TAMB, 52 if i%4==2 else 28)
    # 7  28-32 s  water: drums drop out, soft instruments come forward, single drops
    for bar in (14,15):
        shaker(bar,.6); guitar(bar,1.05); piano(bar,1.0,((0,3.6),)); n('bass',bar,0,CH[bar%4][1],66,3)
        for b,x in ([(0,86),(1.5,81),(2.5,78)] if bar==14 else [(0,83),(1,81),(1.5,78),(2,74)]): n('bell', bar, b, x, 72, 1)
    for i in range(6): n('hand',15,2.5+i*.25,[C_MUTE,C_MUTE,C_LOW,C_OPEN,C_LOW,C_OPEN][i],52+i*11)
    # 8  32-38 s  kitchen: pots, lids and blocks join in
    for bar in (16,17,18):
        groove(bar,1.0,bar==18)
        for b,x,vel in [(.5,COWB,34),(1.25,WB_H,62),(1.5,WB_L,70),(2.5,COWB,38),(3.25,WB_H,60),(3.5,WB_L,66)]: n('wood',bar,b,x,vel)
    # 9  38-42 s  history bars pop up, one per eighth
    for bar in (19,20): groove(bar,.95,bar==20,mal=.8)
    for i,x in enumerate([62,64,66,69,71,74,76]): n('bell',19,i*.5,x+12,74,.5)
    # 10  42-46 s  goals and sport: stomp, stomp, clap
    for bar in (21,22):
        shaker(bar,.8); bass(bar,.9); (guitar if B else piano)(bar,.9)
        for b in (0,.5,2,2.5): n('kick',bar,b,KICK,108); n('toms',bar,b,TOM_L,92)
        for b in (1,3): n('clap',bar,b,CLAP,104); n('tamb',bar,b,TAMB,66)
    for i in range(6): n('toms',22,2.5+i*.25,[TOM_H,TOM_H,TOM_M,TOM_M,TOM_L,TOM_L][i],70+i*7)
    # 11  46-52 s  free: the fullest eight beats, then a stop for the price line
    for bar in (23,24,25):
        groove(bar,1.06,bar==25)
        for i in range(8): n('tamb',bar,i/2,TAMB,60 if i%2 else 34)
        (piano if B else guitar)(bar,.8)
    # 12  52-60 s  finale: the theme once more, last hit at 56.0 s, ring out, two cheeky blocks
    for bar in (26,27):
        groove(bar,1.06,bar==27); mallet(bar,.55,12)
        for i in range(8): n('tamb',bar,i/2,TAMB,60 if i%2 else 34)
    for i,x in enumerate([38,50,62,66,69,74,78]): n('piano',28,i*.02,x,80,7); n('guitar',28,i*.03,max(x,50),66,7)
    n('kick',28,0,KICK,118); n('clap',28,0,CLAP,100); n('hand',28,0,C_LOW,112); n('tri',28,0,TRI,76); n('bass',28,0,38,86,6)
    for b,x in ((2,WB_H),(2.5,WB_L)): n('wood',28,b,x,86)
    n('bell',28,3,86,60,2)
    return T

PROG = {'piano':0,'guitar':24,'bass':32,'pizz':45,'bell':108}
#            gain  pan  highpass lowpass reverb
MIX = {'kick':(1.0,0,30,6500,.03),'hand':(1.0,.18,90,12000,.14),'clap':(.85,-.08,300,11000,.22),'shaker':(.6,-.35,2500,14000,.08),
 'tamb':(.36,.4,2500,13000,.12),'wood':(.95,-.22,250,12000,.2),'toms':(.95,0,45,8000,.18),'tri':(.3,.3,1500,15000,.4),
 'bass':(.46,0,35,3000,.0),'pizz':(.95,.1,60,9000,.22),'piano':(.5,-.2,170,7500,.3),'guitar':(.46,.28,140,8500,.24),'mallet':(.6,.12,150,11000,.24),'bell':(.55,-.1,250,12000,.34)}

def render(name, notes, v, tmp):
    prog = PROG.get(name); drum = prog is None and name != 'mallet'; ch = 9 if drum else 0
    if name == 'mallet': prog = 12
    ev = []
    for b,x,vel,d in notes: ev += [(int(b*TPB),1,x,vel),(int((b+d)*TPB),0,x,0)]
    ev.sort(key=lambda e:(e[0],e[1])); m = mido.MidiFile(ticks_per_beat=TPB); t = mido.MidiTrack(); m.tracks.append(t)
    t.append(mido.MetaMessage('set_tempo', tempo=500000)); 
    if not drum: t.append(mido.Message('program_change', program=prog, channel=ch))
    last = 0
    for tk,on,x,vel in ev: t.append(mido.Message('note_on', note=x, velocity=vel, channel=ch, time=tk-last)); last = tk
    t.append(mido.MetaMessage('end_of_track', time=TPB*8)); f = f'{tmp}/{v}_{name}'; m.save(f+'.mid')
    subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','0.6','-r',str(SR),'-F',f+'.wav',SF2,f+'.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    a = wavfile.read(f+'.wav')[1].astype(np.float32)/32768; N = int(LEN*SR); out = np.zeros((N,2),np.float32); a = a[:N]; out[:len(a)] = a
    g,pan,hp,lp,rv = MIX[name]
    out = sosfilt(butter(2,[hp,lp],'band',fs=SR,output='sos'),out,axis=0)
    pk = np.percentile(np.abs(out[np.abs(out)>1e-4]),99.7); out = out/pk*.35*g          # level each stem the same, then the mix gain
    return name, out*np.array([1-max(0,pan),1+min(0,pan)]), rv

def room():
    r = np.random.default_rng(3); n = int(1.5*SR); t = np.arange(n)/SR
    ir = r.normal(size=(n,2))*np.exp(-t*5.2)[:,None]; ir[:int(.012*SR)] = 0
    ir = sosfilt(butter(2,[300,6500],'band',fs=SR,output='sos'),ir,axis=0); return ir/np.sqrt((ir**2).sum(0))

def master(v, out):
    T = compose(v)
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(4) as ex: S = list(ex.map(lambda kv: render(kv[0],kv[1],v,tmp), T.items()))
    lead = {'A':{'hand':1.15,'mallet':.75,'guitar':.6},'B':{'mallet':1.15,'hand':1.2,'piano':.7}}[v]
    dry = sum(a*lead.get(n,1) for n,a,_ in S); wet = sum(a*lead.get(n,1)*rv for n,a,rv in S); ir = room()
    mix = dry + np.stack([fftconvolve(wet[:,c],ir[:,c])[:len(wet)] for c in (0,1)],1)*1.1
    # held breath: 3.5-4.0 s is near silent so the logo lands
    t = np.arange(len(mix))/SR; mix *= np.where((t>3.62)&(t<3.99),.12,1)[:,None]
    mix *= np.clip((LEN-t)/1.6,0,1)[:,None]
    mix = mix/np.percentile(np.abs(mix),99.95)*.8; mix = np.where(np.abs(mix)>.6, np.sign(mix)*(.6+.35*np.tanh((np.abs(mix)-.6)/.35)), mix)   # only the peaks are rounded
    if os.environ.get('REPORT'):
        P={'kick','hand','clap','shaker','tamb','wood','toms','tri'}; e={n:float(((a*lead.get(n,1))**2).sum()) for n,a,_ in S}; tot=sum(e.values())
        print(v,'unpitched %.0f%%'%(100*sum(e[n] for n in e if n in P)/tot), {n:round(100*x/tot,1) for n,x in e.items()})
        print('  dB per bar',[round(float(20*np.log10(np.sqrt((mix[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)),1) for i in range(BARS)])
    w = f'{out}/munchmark-music-{v}.wav'; wavfile.write(w,SR,(mix*.8*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','volume=3dB,alimiter=limit=0.8:attack=4:release=60:level=disabled','-ar',str(SR),'-t','60','-b:a','256k',w[:-3]+'mp3'],check=True)
    return w

if __name__ == '__main__':
    o = sys.argv[1]; os.makedirs(o,exist_ok=True)
    for v in 'AB': print(master(v,o))
