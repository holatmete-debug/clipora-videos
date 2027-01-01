import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
sr=44100;v,_=sf.read('voice.wav');T=json.load(open('timing.json'));n=int(T['total']*sr)+1;v=np.pad(v,(0,max(0,n-len(v))))[:n]
L=T['lines'];S=[l['start'] for l in L];w=lambda i,j:L[i]['words'][j][1];rng=np.random.default_rng(2);mu=np.zeros((n,2));fx=np.zeros((n,2))
tt=lambda d:np.arange(int(d*sr))/sr
def add(b,t,x,g=1,p=0):
    i=int(max(0,t)*sr);x=x[:max(0,n-i)];b[i:i+len(x),0]+=x*g*(1-max(0,p));b[i:i+len(x),1]+=x*g*(1+min(0,p))
def filt(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),x)
def piano(f,d=2.6):t=tt(d);return sum(a*np.sin(6.283*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.3+.8*k)) for k,a in((1,1),(2,.42),(3,.2),(4,.1),(5,.05)))*np.minimum(1,t*220)
def pad(f,d):t=tt(d);return sum(np.sin(6.283*f*q*t+p)+.3*np.sin(12.566*f*q*t) for q,p in((1,0),(1.004,1),(.996,2)))/3*np.minimum(1,t/1.1)*np.minimum(1,(d-t)/1.1)
def hit(t,g=.8):q=tt(1.1);add(fx,t,np.sin(6.283*(46*q+38*(1-np.exp(-q*18))/18))*np.exp(-q*4.5),g);add(fx,t,filt(rng.standard_normal(int(.3*sr)),120,1400)*np.exp(-tt(.3)*18),g*.6)
def whoosh(t,d=.5,g=.16):x=filt(rng.standard_normal(int(d*sr)),300,2600);add(fx,t-d*.7,x*np.sin(np.linspace(0,np.pi,len(x)))**2,g)
m=lambda k:440*2**((k-69)/12)
warm=w(6,5)-.1
A=[(45,(57,60,64,71)),(41,(57,60,65,69)),(36,(55,60,64,67)),(43,(55,59,62,69))]  # Am F C G
B=[(36,(60,64,67,74)),(43,(59,62,67,71)),(45,(60,64,69,72)),(41,(60,65,69,76))] # C G Am F
bt=60/76;bar=4*bt;k=0
while k*bar<T['total']:
    t=k*bar;b,c=(A if t<warm-bar*.5 else B)[k%4];hot=t>=warm-bar*.5
    for q in c[:3]:add(mu,t,pad(m(q-12),bar+1),.15 if hot else .11,(q%3-1)*.4)
    add(mu,t,pad(m(b-12),bar+.8),.24)
    for j,q in enumerate((0,1,2,3,2,1,3,2) if hot else (0,2,1,3)):
        x=t+j*bt*(.5 if hot else 1);add(mu,x,piano(m(c[q]+(12 if hot and j%4==3 else 0))),.15 if hot else .17,(j%3-1)*.35)
    k+=1
for x in S[1:]:whoosh(x-.1)
hit(.02,.55);hit(w(0,6)-.03,.5);hit(w(2,1)+.23,1);hit(w(4,2)+.1,.4);hit(w(5,6)+.12,1);hit(w(6,5)+.33,.8)
for j in range(5):add(fx,S[1]+.25+j*.5,filt(rng.standard_normal(int(.12*sr)),90,700)*np.exp(-tt(.12)*30),.35)
for j in range(4):add(fx,S[3]+.2+j*.45,filt(rng.standard_normal(int(.03*sr)),1800,5000)*np.exp(-tt(.03)*130),.3)
br=filt(rng.standard_normal(int(1.5*sr)),350,1800)*np.sin(np.linspace(0,np.pi,int(1.5*sr)))**2;add(fx,w(7,4)-.1,br,.09)
for j,q in enumerate((72,76,79,84)):add(fx,w(9,3)+.75+j*.09,piano(m(q),1.8),.12)
ir=rng.standard_normal((int(2.2*sr),2))*np.exp(-tt(2.2)*3)[:,None];ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([fftconvolve((mu+fx*.4)[:,c],ir[:,c])[:n] for c in(0,1)],1)
e=sosfilt(butter(2,4,fs=sr,output='sos'),abs(v));d=(1-.4*np.clip(e/.08,0,1))[:,None]
vr=fftconvolve(v,ir[:,0])[:n]*.035
y=v[:,None]*.95+vr[:,None]+(mu*.55+wet*.4)*d*.75+fx*.55;y=np.tanh(y*1.1);f=int(.5*sr);y[-f:]*=np.linspace(1,0,f)[:,None];sf.write('mix.wav',y*.93,sr)
print('voice/music rms',np.sqrt((v**2).mean()).round(3),np.sqrt((((mu*.55+wet*.4)*d*.75)**2).mean()).round(3))
