import numpy as np,json,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
sr=44100;v,a=sf.read('voice.wav');T=json.load(open('timing.json'));n=int(T['total']*sr)+1;v=np.pad(v,(0,max(0,n-len(v))))[:n]
L=T['lines'];rng=np.random.default_rng(1);fx=np.zeros(n);mu=np.zeros(n);S=[l['start'] for l in L];w=lambda i,j:L[i]['words'][j][1]
def add(b,t,x,g=1):
    i=int(t*sr)
    if i<n: x=x[:n-i];b[i:i+len(x)]+=x*g
tt=lambda d:np.arange(int(d*sr))/sr
def tone(f,d,k=8):t=tt(d);return (np.sin(6.283*f*t)+.35*np.sin(12.566*f*t))*np.exp(-t*k)*np.minimum(1,t*300)
def coin(t,g=.16):add(fx,t,tone(1318,.12,14),g);add(fx,t+.07,tone(1760,.4,9),g)
def noise(d,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),rng.standard_normal(int(d*sr)))
def whoosh(t,g=.22):x=noise(.28,500,5000);add(fx,t-.1,x*np.sin(np.linspace(0,np.pi,len(x)))**2,g)
def pop(t,g=.2):q=tt(.09);add(fx,t,np.sin(6.283*(380*q+3200*q*q))*np.exp(-q*28),g)
for s in S[1:]:whoosh(s)
for t in [max(0,S[0]-.12+k*.24) for k in range(5)]+[w(1,1)+.47]+[S[2]+.05+k*.18 for k in range(8)]+[w(9,k)+.05 for k in(2,3,4)]+[w(15,k)+.05 for k in range(3)]:coin(t,.1)
for t in [w(4,3),*[S[5]+.12+k*.3 for k in range(3)],S[13]+.1,w(15,0),w(15,1)]:pop(t)
t0=S[8]+.4;q=tt(.12);add(fx,t0,noise(.12,1500,9000)*np.exp(-q*40),.7)
q=tt(S[10]+.42-t0);add(fx,t0,np.sin(6.283*(1300*q-330*q*q))*.1)
c=S[10]+.42;q=tt(1.6);add(fx,c,noise(1.6,40,3500)*np.exp(-q*5),.8);add(fx,c,np.sin(6.283*50*q)*np.exp(-q*6),.8)
for f in(98,139,185,262,277,370,523,554):add(fx,c,tone(f,2,2),.09)
for k,f in enumerate((392,330,262)):add(fx,S[11]+.1+k*.17,tone(f,.4,6),.15)
for k,f in enumerate((523,659,784,1047)):add(fx,S[14]+.05+k*.11,tone(f,.9,4),.13)
add(fx,w(15,2),noise(.35,300,2500)*np.exp(-tt(.35)*9),.5);add(fx,w(15,2),tone(70,.5,7),.5)
for k,f in enumerate((311,294,277,262)):
    q=tt(.9 if k==3 else .3);add(fx,S[16]-.62+k*.3,np.tanh(3*np.sin(6.283*f*q+1.2*np.sin(6.283*6*q)*(k==3)))*np.minimum(1,q*40)*np.exp(-q*(2 if k==3 else 3)),.09)
b=60/124
P=[(262,(523,659,784)),(196,(494,587,784)),(220,(523,659,880)),(175,(523,698,880))]
k=0
while k*b/2*1<T['total']:
    t=k*b/2;B,ch=P[(k//8)%4]
    if t>=w(15,2)-.05:break
    if S[14]<=t:
        if k%2==0:add(mu,t,tone(ch[(k//2)%3]*2,.9,3.5),.22)
        if k%8==0:add(mu,t,tone(B,1.8,1.6),.3)
    elif S[7]<=t<S[11]:
        if k%2==0:add(mu,t,tone(98 if k%4 else 104,.3,9),.5)
        add(mu,t,tone(392 if k%2 else 415,.14,18),.16)
    elif S[11]<=t<S[13]:
        if k%4==0:add(mu,t,tone(B,1.2,2.5),.28);add(mu,t,tone(ch[(k//4)%3],1.2,2.5),.2)
    else:
        if k%4==0:q=tt(.18);add(mu,t,np.sin(6.283*(48*q-9*np.exp(-q*30)/3))*np.exp(-q*18),.7)
        if k%4==2:q=tt(.1);add(mu,t,noise(.1,1200,7000)*np.exp(-q*35),.35)
        if k%2==0:add(mu,t,tone(B/2,.25,7),.45)
        add(mu,t,tone(ch[(0,1,2,1,2,0,1,2)[k%8]],.22,13),.2)
    k+=1
e=sosfilt(butter(2,5,fs=sr,output='sos'),abs(v));d=1-.45*np.clip(e/.08,0,1)
m=v*.95+fx*.75+mu*.2*d;m=np.tanh(m*1.15);m[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr));sf.write('mix.wav',np.stack([m,m],1)*.95,sr)
