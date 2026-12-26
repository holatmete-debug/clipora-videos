import json,numpy as np,soundfile as sf,re,warnings;warnings.filterwarnings('ignore')
from piper import PiperVoice,SynthesisConfig
from scipy.signal import resample_poly
from fractions import Fraction
SR=44100
def V(n):return PiperVoice.load(f'tts/vits-piper-de_DE-{n}/de_DE-{n}.onnx')
VO={'M':(V('thorsten-high'),1.13,.80),'L':(V('kerstin-low'),1.10,.98)}  # Stimme, Tonhoehe, Tempo
L=[("M","In dieser Stadt wächst du mit jeder Lüge."),("M","Hausaufgaben? Hat mein Hund gefressen. Zack, größer!"),("M","Und der Bürgermeister? Der ist ein Riese."),
("M","Ich bin Milo. Ich lüge nie. Darum bin ich der Kleinste."),("M","Doch heute fragt mich Lia:"),("L","Findest du meine neue Frisur schön?"),
("M","Auf ihrem Kopf sitzt ein Huhn."),("M","Ich schwitze. Und sage: Ja! Wunderschön!"),("M","Ich wachse. Und wachse. Und wachse!"),("M","Bis ich mir den Kopf am Mond stoße."),
("M","Aber warum steht Lia neben mir? Genauso riesig?"),("M","Weil sie vorhin zu mir gesagt hat:"),("L","Milo, du riechst super!")]
GAP={5:.2,6:.3,9:.3,12:.9}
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
    d=len(x)/SR;tm.append(dict(i=i,start=pos,end=pos+d,words=r));g=GAP.get(i,.09);out+=[x,np.zeros(int(SR*g))];pos+=d+int(SR*g)/SR
out.append(np.zeros(int(SR*.5)));v=np.concatenate(out);sf.write('voice.wav',v*.9,SR);json.dump(dict(total=len(v)/SR,lines=tm),open('timing.json','w'),ensure_ascii=False)
print(round(len(v)/SR,2),[round(q['start'],2) for q in tm],'')
