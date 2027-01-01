# Aufruf im Folgen-Ordner: python3 voice.py  (liest L und GAP aus say.py, schreibt voice.wav und timing.json)
import sherpa_onnx as S,numpy as np,soundfile as sf,re,json,glob,difflib,os
SR=44100;src=open('say.py').read();i=src.index('L=[(');exec(src[i:src.index('def syn')])
SPRICH=json.load(open('sprich.json')) if os.path.exists('sprich.json') else {}
d=glob.glob('tts/sherpa-onnx-supertonic*')[0]+'/';a=glob.glob('tts/sherpa-onnx-nemo*')[0]+'/'
t=S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(supertonic=S.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=4)))
R=S.OfflineRecognizer.from_nemo_ctc(model=a+'model.onnx',tokens=a+'tokens.txt',num_threads=4)
VO={'N':(6,1.02),'M':(5,1.2),'L':(1,1.1),'P':(8,1.1)}
n=lambda s:re.sub(r'[^a-zäöüß]','',s.lower())
def take(v,s,j=0):
    g=S.GenerationConfig();g.sid,g.speed=VO[v];g.speed*=(1,.95,1.04,.9,.98,.86,1,.92,.88,.95)[j];g.num_steps=14;g.extra["lang"]="de";p=SPRICH.get(s,[s]);o=t.generate(p[j%len(p)],g);x=np.array(o.samples);x=x/abs(x).max()
    z=np.where(abs(x)>.02)[0];x=x[max(0,z[0]-700):z[-1]+2200].copy();x[-900:]*=np.linspace(1,0,900)
    st=R.create_stream();st.accept_waveform(SR,x.astype('float32'));R.decode_stream(st);r=st.result
    ch=[];
    for k,q in zip(r.tokens,r.timestamps):ch+=[(c,q) for c in n(k)]
    return x,ch,difflib.SequenceMatcher(None,n(s),''.join(c for c,_ in ch),False).ratio(),r.text
out=[];tm=[];pos=0
import pickle
CA=pickle.load(open('stimmen.pkl','rb')) if os.path.exists('stimmen.pkl') else {}
for i,(v,s) in enumerate(L):
    best=CA.get((v,s))
    for j in range(0 if best else 6):
        c=take(v,s,j)
        if best is None or c[2]>best[2]:best=c
        if c[2]>.985 or j>4 and best[2]>.94:break
    if best[2]<.85:  # satzweise aufnehmen und zusammensetzen
        xs=[];ch=[];o=0;tx=[];qs=[]
        for p in re.findall(r'[^.!?]+[.!?]',s):
            c=max((take(v,p.strip(),j) for j in range(5)),key=lambda c:c[2]);m=n(p);dd=len(c[0])/SR
            ch+=[(z,o+dd*k/len(m)*.9+(.05 if o else 0)) for k,z in enumerate(m)];xs+=[c[0],np.zeros(int(SR*.06))];o+=dd+.06;tx.append(c[3]);qs.append(c[2])
        best=(np.concatenate(xs[:-1]),ch,min(qs),'SATZWEISE '+' / '.join(tx))
    CA[(v,s)]=best;pickle.dump(CA,open('stimmen.pkl','wb'))
    x,ch,q,txt=best;D=len(x)/SR;e=n(s);px=[0.];py=[0.]
    for b in difflib.SequenceMatcher(None,e,''.join(c for c,_ in ch),False).get_matching_blocks():
        for k in range(b.size):
            if b.a+k>px[-1] and ch[b.b+k][1]>py[-1]:px.append(b.a+k);py.append(ch[b.b+k][1])
    px.append(len(e));py.append(max(D-.05,py[-1]+.01));r=[];c=0
    for w in s.split():r.append([w,round(pos+max(0,float(np.interp(c,px,py))-(.05 if c else 0)),3)]);c+=len(n(w))
    x*=.12/np.sqrt((x[abs(x)>.02]**2).mean());g=GAP.get(i,.12);out+=[x,np.zeros(int(SR*g))];tm.append(dict(i=i,start=pos,end=pos+D,words=r));pos+=(len(x)+int(SR*g))/SR
    print(f'{q:.2f}',s,'|',txt)
out.append(np.zeros(int(SR*float(re.search(r'SR\*([\d.]+)\)\)\);v=',src).group(1)))));y=np.concatenate(out);y=np.tanh(y*1.6)/1.0;sf.write('voice.wav',y/abs(y).max()*.92,SR)
json.dump(dict(total=len(y)/SR,lines=tm),open('timing.json','w'),ensure_ascii=False);print(round(len(y)/SR,2),[round(q['start'],2) for q in tm])
