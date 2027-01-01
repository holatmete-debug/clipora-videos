import json,numpy as np,soundfile as sf,re,warnings;warnings.filterwarnings('ignore')
from piper import PiperVoice,SynthesisConfig
from scipy.signal import resample_poly
from fractions import Fraction
SR=44100
def V(n):return PiperVoice.load(f'tts/vits-piper-de_DE-{n}/de_DE-{n}.onnx')
VO={'M':(V('thorsten-high'),1.13,.85),'L':(V('kerstin-low'),1.10,.98)}  # Stimme, Tonhoehe, Tempo
L=[("N","Alle sagen, du bist einfach nur faul."),("N","Aber keiner sieht, was du jeden Tag trägst."),("N","Die Sorgen, über die du nie redest."),
("N","Die Nächte, in denen du wach liegst."),("N","Und das Lächeln, damit keiner nachfragt."),("N","Du bist nicht faul. Du bist müde."),
("N","Also leg heute eine Sache ab. Nur eine."),("N","Du gibst nicht auf. Du holst nur Luft."),("N","Und dann gehst du weiter. In deinem Tempo."),
("N","Schick das jemandem, der gerade viel trägt.")]
GAP={0:.35,1:.35,2:.3,3:.3,4:.5,5:.6,6:.45,7:.5,8:.5}
def syn(v,s):
    m,p,l=VO[v];ch=list(m.synthesize(s,SynthesisConfig(length_scale=l*p)));sr=ch[0].sample_rate
    x=np.concatenate([c.audio_float_array for c in ch]);f=Fraction(SR/(sr*p)).limit_denominator(400);x=resample_poly(x,f.numerator,f.denominator)
    x=x/abs(x).max();z=np.where(abs(x)>.02)[0];return x[max(0,z[0]-700):z[-1]+1500]
out=[];tm=[];pos=0
for i,(v,s) in enumerate(L):
    ws=s.split();r=[]
    if False:
        xs=[];p=0
        for k in ws:
            y=syn(v,k);r.append([k,round(pos+p/SR,3)]);xs+=[y,np.zeros(int(.16*SR))];p+=len(y)+int(.16*SR)
        x=np.concatenate(xs[:-1])
    else:
        x=syn(v,s);w=[len(re.sub(r'\W','',k))+1.6+(2.5 if k[-1] in '.?!:,' else 0) for k in ws];w[-1]-=2.5;c=0
        for k,q in zip(ws,w):r.append([k,round(pos+len(x)/SR*c/sum(w),3)]);c+=q
    d=len(x)/SR;tm.append(dict(i=i,start=pos,end=pos+d,words=r));g=GAP.get(i,.15);out+=[x,np.zeros(int(SR*g))];pos+=d+int(SR*g)/SR
out.append(np.zeros(int(SR*2.0)));v=np.concatenate(out);sf.write('voice.wav',v*.9,SR);json.dump(dict(total=len(v)/SR,lines=tm),open('timing.json','w'),ensure_ascii=False)
print(round(len(v)/SR,2),[round(q['start'],2) for q in tm],'')
