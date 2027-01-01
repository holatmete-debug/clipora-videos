const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');
const [,,mode,arg]=process.argv;const mt={'.js':'text/javascript','.html':'text/html','.json':'application/json'};
const srv=http.createServer((q,s)=>{const f=path.join(__dirname,decodeURI(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{s.writeHead(e?404:200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});s.end(d)})}).listen(0,async()=>{const P=srv.address().port;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const open=async()=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));await p.goto(`http://localhost:${P}/index.html`);await p.waitForFunction('window.ready',null,{timeout:60000});return p};
const save=async(p,t,f)=>fs.writeFileSync(f,Buffer.from((await p.evaluate(t=>frame(t),t)).split(',')[1],'base64'));
if(mode=='test'){const p=await open();const ts=arg.split(',').map(Number);const t0=Date.now();for(let i=0;i<ts.length;i++)await save(p,ts[i],`test/${String(i).padStart(3,'0')}.jpg`);console.log((Date.now()-t0)/ts.length,'ms/frame')}
else{const FPS=30,n=Math.ceil(JSON.parse(fs.readFileSync(__dirname+'/timing.json')).total*FPS);let k=+(process.env.START||0);await Promise.all([0,1,2,3].map(async()=>{const p=await open();while(k<n){const i=k++;await save(p,i/FPS,`frames/${String(i).padStart(5,'0')}.jpg`);if(i%100==0)console.log(i,n)}}))}
await b.close();srv.close()});
