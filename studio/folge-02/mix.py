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
def grow(t,f=180,g=.2):q=tt(.45);add(fx,t,np.sin(6.283*(f*q+f*1.8*q*q))*np.exp(-q*4)*(1+.4*np.sin(6.283*18*q)),g)
for k in range(4):grow(S[0]+.12+k*.5,170+40*k,.17)
grow(w(1,5),220,.3);pop(S[1]+.1);pop(S[7]+.1)
for k in range(3):q=tt(.5);add(fx,S[2]+.15+k*.55,np.sin(6.283*46*q)*np.exp(-q*8),.8)
for k in range(5):q=tt(.09);add(fx,S[6]+.75+k*.12+(k==4)*.05,np.sign(np.sin(6.283*(620+(k==4)*380)*q))*np.exp(-q*(30-(k==4)*14)),.1)
for k,f in enumerate((S[8]+.1,w(8,3),w(8,5))):grow(f,160+70*k,.32)
h=w(9,7);q=tt(.8);add(fx,h,tone(620,.9,5),.3);add(fx,h,noise(.8,60,1800)*np.exp(-q*12),.6)
for k,f in enumerate((659,784,988)):add(fx,S[11]+.05+k*.1,tone(f,.8,4),.11)
grow(w(12,3)+.1,260,.32);e=L[12]['end']
for k,f in enumerate((392,330,262)):add(fx,e+.08+k*.15,tone(f,.35,7),.16)
b=60/124
P=[(262,(523,659,784)),(196,(494,587,784)),(220,(523,659,880)),(175,(523,698,880))]
k=0
while k*b/2*1<T['total']:
    t=k*b/2;B,ch=P[(k//8)%4]
    if t>=L[12]['end']:break
    if S[9]<=t<S[11]:
        if k%2==0:add(mu,t,tone(ch[(k//2)%3]*2,.9,3.5),.22)
        if k%8==0:add(mu,t,tone(B,1.8,1.6),.3)
    elif S[6]<=t<S[8]:
        if k%2==0:add(mu,t,tone(98 if k%4 else 104,.3,9),.5)
        add(mu,t,tone(392 if k%2 else 415,.14,18),.16)
    elif False:
        if k%4==0:add(mu,t,tone(B,1.2,2.5),.28);add(mu,t,tone(ch[(k//4)%3],1.2,2.5),.2)
    else:
        if k%4==0:q=tt(.18);add(mu,t,np.sin(6.283*(48*q-9*np.exp(-q*30)/3))*np.exp(-q*18),.7)
        if k%4==2:q=tt(.1);add(mu,t,noise(.1,1200,7000)*np.exp(-q*35),.35)
        if k%2==0:add(mu,t,tone(B/2,.25,7),.45)
        add(mu,t,tone(ch[(0,1,2,1,2,0,1,2)[k%8]],.22,13),.2)
    k+=1
e=sosfilt(butter(2,5,fs=sr,output='sos'),abs(v));d=1-.45*np.clip(e/.08,0,1)
m=v*.95+fx*.75+mu*.2*d;m=np.tanh(m*1.15);m[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr));sf.write('mix.wav',np.stack([m,m],1)*.95,sr)
