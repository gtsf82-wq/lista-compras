/*BC-START*/
const EL=["3211","2221","2122","1411","1132","1231","1114","1312","1213","3112"],EG=EL.map(s=>[...s].reverse().join("")),
 EP=["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"];
function eanOK(s){let a=0;for(let i=0;i<s.length-1;i++)a+=+s[i]*(((s.length-i)%2===0)?3:1);return (10-a%10)%10===+s[s.length-1]}
function eanDig(r,i,sets){let T=r[i]+r[i+1]+r[i+2]+r[i+3];if(!T)return null;const n=[0,1,2,3].map(k=>r[i+k]*7/T);let best=null,be=1e9;
 for(const [name,tab] of sets)for(let d=0;d<10;d++){let e=0;for(let k=0;k<4;k++){const x=n[k]-(+tab[d][k]);e+=x*x}if(e<be){be=e;best=[name,d]}}
 return be<1.3?best:null}
function eanRuns(r){const out=[];
 for(let s=0;s+59<=r.length;s+=2){
  const g=(r[s]+r[s+1]+r[s+2])/3;if(!g||Math.abs(r[s]-g)>g*.6||Math.abs(r[s+1]-g)>g*.6||Math.abs(r[s+2]-g)>g*.6)continue;
  let ok=1,par="",dg="";
  for(let k=0;k<6&&ok;k++){const x=eanDig(r,s+3+k*4,[["L",EL],["G",EG]]);if(!x)ok=0;else{par+=x[0];dg+=x[1]}}
  if(!ok)continue;const m=r.slice(s+27,s+32);if(m.some(v=>Math.abs(v-g)>g*.8))continue;
  let rg="";for(let k=0;k<6&&ok;k++){const x=eanDig(r,s+32+k*4,[["R",EL]]);if(!x)ok=0;else rg+=x[1]}
  if(!ok)continue;const f=EP.indexOf(par);if(f<0)continue;const c=f+dg+rg;if(eanOK(c))return c}
 for(let s=0;s+43<=r.length;s+=2){
  const g=(r[s]+r[s+1]+r[s+2])/3;if(!g||Math.abs(r[s]-g)>g*.6||Math.abs(r[s+1]-g)>g*.6||Math.abs(r[s+2]-g)>g*.6)continue;
  let ok=1,dg="";for(let k=0;k<4&&ok;k++){const x=eanDig(r,s+3+k*4,[["L",EL]]);if(!x)ok=0;else dg+=x[1]}
  if(!ok)continue;let rg="";for(let k=0;k<4&&ok;k++){const x=eanDig(r,s+3+16+5+k*4,[["R",EL]]);if(!x)ok=0;else rg+=x[1]}
  if(!ok)continue;const c=dg+rg;if(eanOK(c))return c}
 return null}
function eanRow(g,w){let sm=new Float32Array(w);for(let i=0;i<w;i++){let a=0,n=0;for(let k=-1;k<=1;k++){const j=i+k;if(j>=0&&j<w){a+=g[j];n++}}sm[i]=a/n}
 const B=8,nb=Math.ceil(w/B),mn=new Float32Array(nb).fill(255),mx=new Float32Array(nb);
 for(let i=0;i<w;i++){const k=(i/B)|0;if(sm[i]<mn[k])mn[k]=sm[i];if(sm[i]>mx[k])mx[k]=sm[i]}
 const bits=new Uint8Array(w),R=10;
 for(let i=0;i<w;i++){const k=(i/B)|0;let lo=255,hi=0;for(let j=Math.max(0,k-R);j<=Math.min(nb-1,k+R);j++){if(mn[j]<lo)lo=mn[j];if(mx[j]>hi)hi=mx[j]}
  bits[i]=(hi-lo>40&&sm[i]<(lo+hi)/2)?1:0}
 const r=[];let cur=bits[0],n=0,first=cur;for(let i=0;i<w;i++){if(bits[i]===cur)n++;else{r.push(n);cur=bits[i];n=1}}r.push(n);
 let ru=r;if(first===0)ru=r.slice(1);if(ru.length%2===0)ru=ru.slice(0,-1);
 return eanRuns(ru)||eanRuns(ru.slice().reverse())}
function eanFrame(data,w,h){const rows=[.5,.46,.54,.42,.58,.38,.62,.34,.66,.3,.7,.26,.74];
 for(const f of rows){const y=Math.floor(h*f),g=new Float32Array(w);for(let x=0;x<w;x++){const p=(y*w+x)*4;g[x]=data[p]*.299+data[p+1]*.587+data[p+2]*.114}const c=eanRow(g,w);if(c)return c}return null}
/*BC-END*/
let scS=null,scTm=0,scPrev="",scLast="",scLastT=0,scBusy=false,scPend="",scDet=null;
const scc=document.createElement("canvas"),sctx=scc.getContext("2d",{willReadFrequently:true});
async function openScan(){if(!cur())return;const d=$("dsc");$("scnf").hidden=true;$("sci").value="";scPrev="";scLast="";scPend="";scBusy=false;$("scm").textContent="A abrir a câmara…";d.showModal();
 try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw 0;
  scS=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:false});
  const v=$("scv");v.srcObject=scS;await v.play();$("scm").textContent="Aponta para o código de barras.";
  scDet=null;if("BarcodeDetector" in window){try{scDet=new BarcodeDetector({formats:["ean_13","ean_8","upc_a","upc_e"]})}catch(e){}}
  scTick()}catch(e){$("scm").textContent="Não foi possível abrir a câmara. Escreve o código abaixo."}}
function closeScan(){clearTimeout(scTm);if(scS){scS.getTracks().forEach(x=>x.stop());scS=null}$("scv").srcObject=null;if($("dsc").open)$("dsc").close();render()}
async function scTick(){if(!scS)return;const v=$("scv");let code=null;
 try{if(v.readyState>=2&&v.videoWidth){if(scDet){const r=await scDet.detect(v);if(r.length)code=r[0].rawValue}
  else{const w=640,h=Math.round(w*v.videoHeight/v.videoWidth)||480;scc.width=w;scc.height=h;sctx.drawImage(v,0,0,w,h);code=eanFrame(sctx.getImageData(0,0,w,h).data,w,h);
   if(code){if(code!==scPrev){scPrev=code;code=null}}else scPrev=""}}}catch(e){}
 if(code&&!scBusy)await scGot(code);
 scTm=setTimeout(scTick,code?900:140)}
async function scLook(code){try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),6000);
 const r=await fetch("https://world.openfoodfacts.org/api/v2/product/"+code+".json?fields=product_name,product_name_pt,generic_name_pt,brands",{signal:c.signal});clearTimeout(tm);
 if(!r.ok)return null;const j=await r.json();if(j.status!==1||!j.product)return null;const q=j.product,n=(q.product_name_pt||q.product_name||q.generic_name_pt||"").trim();if(!n)return null;
 return{n:n.slice(0,60),b:(q.brands||"").split(",")[0].trim().slice(0,40)}}catch(e){return null}}
function scAdd(code,p){const L=cur();if(!L)return;S.bc=S.bc||{};S.bc[code]=p;
 const it=L.items.find(i=>i.bc===code&&!i.d);
 if(it)it.q=Math.min(99,it.q+1);else L.items.push({id:Date.now()+Math.random(),t:p.n,c:cat0(p.n,L),d:false,p:lp(norm(p.n)),q:1,m:p.b||"",bc:code});
 if(!S.hist.some(h=>norm(h)===norm(p.n)))S.hist=[p.n,...S.hist].slice(0,60);
 save();$("scm").textContent="✓ "+p.n+" adicionado. Podes ler o seguinte.";$("scnf").hidden=true;scPend=""}
async function scGot(code){if(/^\d{12}$/.test(code))code="0"+code;if(code===scLast&&Date.now()-scLastT<4000)return;scLast=code;scLastT=Date.now();scBusy=true;
 $("scm").textContent="Código "+code+". A procurar o produto…";S.bc=S.bc||{};
 let p=S.bc[code]||await scLook(code);
 if(p&&p.n)scAdd(code,p);
 else{scPend=code;$("scm").textContent="Produto não encontrado (código "+code+"). Escreve o nome para o guardar.";$("scnf").hidden=false;$("scn").value="";$("scn").focus()}
 scBusy=false}
$("scx").onclick=closeScan;$("dsc").addEventListener("cancel",e=>{e.preventDefault();closeScan()});
$("scg").onclick=()=>{const c=$("sci").value.replace(/\D/g,"");if(c.length<8||c.length>14){$("scm").textContent="O código deve ter entre 8 e 14 números.";return}$("sci").value="";scLast="";scGot(c)};
$("scy").onclick=()=>{const n=$("scn").value.trim();if(!n||!scPend){$("scn").focus();return}scAdd(scPend,{n,b:""})};
const SRc=window.SpeechRecognition||window.webkitSpeechRecognition,NW={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10};
let vzR=null,vzUsed=false;
function vzParse(s){return s.replace(/[.!?]+$/,"").split(/\s*(?:,|;|\be\b|\bmais\b)\s*/i).map(x=>x.trim()).filter(Boolean).map(x=>{let q=1;const m=x.match(/^(\d{1,2})\s+(.+)/);
 if(m){q=+m[1];x=m[2]}else{const w=x.split(/\s+/),k=NW[norm(w[0])];if(k&&w.length>1){q=k;x=w.slice(1).join(" ")}}
 x=x.replace(/^(de|do|da|dos|das)\s+/i,"").trim();return x?{t:x.charAt(0).toUpperCase()+x.slice(1),q:Math.max(1,Math.min(99,q))}:null}).filter(Boolean)}
function vzAdd(txt){const L=cur(),r=vzParse(txt);if(!L||!r.length){$("vzm").textContent="Não percebi nenhum produto. Toca em Falar para tentar outra vez.";return}
 r.forEach(({t,q})=>{const it=L.items.find(i=>!i.d&&norm(i.t)===norm(t));
  if(it)it.q=Math.min(99,it.q+q);else L.items.push({id:Date.now()+Math.random(),t,c:cat0(t,L),d:false,p:lp(norm(t)),q,m:""});
  if(!S.hist.some(h=>norm(h)===norm(t)))S.hist=[t,...S.hist].slice(0,60)});
 save();$("vzm").textContent="✓ Adicionado: "+r.map(x=>x.t+(x.q>1?" ×"+x.q:"")).join(", ")+"."}
let vzW=0,vzGot=0,vzRt=0;
function vzFall(m){clearTimeout(vzW);try{if(vzR){vzUsed=true;vzR.abort()}}catch(e){}$("dvz").classList.remove("vzon");$("vzm").textContent=m||"A voz direta não funciona aqui. Toca no campo e usa o microfone do teclado para ditar.";setTimeout(()=>{try{$("vzi").focus()}catch(e){}},50)}
function vzStart(){vzUsed=false;vzGot=0;clearTimeout(vzW);$("vzt").textContent="";
 try{if(vzR)vzR.abort()}catch(e){}
 const r=vzR=new SRc;r.lang="pt-PT";r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
 r.onstart=()=>{vzGot=1;clearTimeout(vzW);vzW=setTimeout(()=>{if(!$("vzt").textContent)vzFall("Não ouvi nada. Fala outra vez ou usa o microfone do teclado.")},9000);$("dvz").classList.add("vzon");$("vzm").textContent="A ouvir… Diz por exemplo: “leite, dois pães e 6 ovos”."};
 r.onresult=e=>{clearTimeout(vzW);let t="";for(const x of e.results)t+=x[0].transcript;$("vzt").textContent=t};
 r.onerror=e=>{clearTimeout(vzW);const c=e.error;if(c==="aborted")return;if(c==="audio-capture"&&!vzRt){vzRt=1;setTimeout(vzStart,500);return}vzFall(c==="no-speech"?"Não ouvi nada. Toca em Falar ou usa o microfone do teclado.":"A voz direta não está disponível ("+c+"). Usa o microfone do teclado no campo abaixo.")};
 r.onend=()=>{clearTimeout(vzW);$("dvz").classList.remove("vzon");const t=$("vzt").textContent.trim();if(t&&!vzUsed){vzUsed=true;vzAdd(t)}};
 vzW=setTimeout(()=>{if(!vzGot)vzFall()},3500);
 try{r.start()}catch(e){vzFall()}}
function openVoice(){if(!cur())return;vzRt=0;$("vzt").textContent="";$("dvz").showModal();
 if(!SRc){vzFall("Este navegador não tem reconhecimento de voz. Usa o microfone do teclado no campo abaixo.");return}vzStart()}
let pdR=null,pdT="",pdCancel=false,pdRt=0,pdOn=false;
function pdOff(){pdOn=false;$("pn").closest(".pf").classList.remove("lis")}
function pdKill(){pdCancel=true;try{if(pdR)pdR.abort()}catch(e){}pdR=null;pdOff()}
function pdFill(t){t=t.trim().replace(/[.!?]+$/,"");if(!t)return;const a=vzParse(t);let n;if(a.length===1){n=a[0].t;if(a[0].q>1)setQ(a[0].q)}else n=t.charAt(0).toUpperCase()+t.slice(1);$("pn").value=n;$("pn").dispatchEvent(new Event("input",{bubbles:true}))}
function pdFall(m){pdKill();const i=$("pn");i.placeholder=m||"Usa o microfone do teclado";setTimeout(()=>{try{i.focus()}catch(e){}},50)}
function pdStart(){if(!SRc){pdFall();return}
 pdT="";pdCancel=false;try{if(pdR)pdR.abort()}catch(e){}
 const r=pdR=new SRc;r.lang="pt-PT";r.interimResults=true;r.continuous=true;r.maxAlternatives=1;
 r.onstart=()=>{pdOn=true;$("pn").closest(".pf").classList.add("lis");$("sg").hidden=true};
 r.onresult=e=>{let t="";for(const x of e.results)t+=x[0].transcript+" ";pdT=t};
 r.onerror=e=>{const c=e.error;if(c==="aborted")return;if(c==="audio-capture"&&!pdRt){pdRt=1;pdCancel=true;setTimeout(pdStart,500);return}pdCancel=true;pdFall(c==="no-speech"?"Não ouvi nada. Toca no microfone":"Usa o microfone do teclado")};
 r.onend=()=>{if(pdR!==r)return;pdR=null;const ok=!pdCancel&&pdOn;pdOff();if(ok)pdFill(pdT)};
 try{r.start()}catch(e){pdFall()}}
$("pmic").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();pdRt=0;pdStart()});
$("pwx").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();pdKill()});
$("pwk").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(pdR){try{pdR.stop()}catch(x){pdKill()}}else pdOff()});
function closeVoice(){clearTimeout(vzW);try{if(vzR){vzUsed=true;vzR.abort()}}catch(e){}if($("dvz").open)$("dvz").close();render()}
$("vzi").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();const v=$("vzi").value.trim();if(v){vzAdd(v);$("vzi").value=""}}});
$("vzx").onclick=()=>{const v=$("vzi").value.trim();if(v)vzAdd(v);$("vzi").value="";closeVoice()};$("vzg").onclick=()=>{if(SRc)vzStart();else vzFall()};$("dvz").addEventListener("cancel",e=>{e.preventDefault();closeVoice()});
document.addEventListener("click",e=>{
 if(omOpen&&!e.target.closest(".ordb")){omOpen=false;render()}
 const b=e.target.closest("[data-a]");if(!b)return;
 const a=b.dataset.a,id=+b.dataset.id,L=cur();let keep=false;
 if(a==="new")return openDlg(null);
 if(a==="scan")return openScan();
 if(a==="voice")return openVoice();
 if(a==="edit")return openDlg(L);
 if(a==="tab"){S.view=b.dataset.v;S.open=null}
 else if(a==="open"){omEdit=false;omOpen=false;S.open=id;S.mode="items";S.sw=false}
 else if(a==="addp"){S.mode="items";render();padd(true);return}
 else if(a==="bar"){BK=+b.dataset.k}
 else if(a==="col"){S.cfg.color=b.dataset.v}
 else if(a==="clrask"&&L){const n=L.items.filter(x=>x.d).length;ask("Remover os "+n+" produtos comprados desta lista?","Remover",true).then(y=>{if(y){L.items.forEach(arch);L.items=L.items.filter(x=>!x.d)}render()});return}
 else if(a==="back"){omEdit=false;omOpen=false;S.open=null;S.sw=false;S.view="lists"}
 else if(a==="sg"&&L){$("pn").value=b.dataset.v;$("sg").hidden=true;$("pn").blur();return}
 else if(a==="cur"){openCur();return}
 else if(a==="setyr"){S.yr=+b.dataset.v;S.rp="r";$("dyr").close()}
 else if(a==="setcur"){S.cfg.cur=b.dataset.v;$("dcu").close()}
 else if(a==="ex"){doExp(b.dataset.v);return}
 else if(a==="rp")S.rp=b.dataset.v;
 else if(a==="yr")S.yr+=+b.dataset.v;
 else if(a==="th")S.theme=b.dataset.v;
 else if(L){const i=L.items.find(x=>x.id===id);
  if(a==="tg"){if(i){arch(i);i.d=!i.d;i.dt=i.d?Date.now():0}}
  else if(a==="rm")L.items=L.items.filter(x=>x.id!==id);
  else if(a==="qp"||a==="qm"){if(i)i.q=Math.min(99,Math.max(.5,q(i)+(a==="qp"?.5:-.5)))}
  else if(a==="ed"){if(i){editP(i)}return}
  else if(a==="om"){if(omEdit){omEdit=false;omOpen=false}else omOpen=!omOpen}
  else if(a==="ord"){omOpen=false;const v=b.dataset.v;if(v==="manual"&&!L.co)L.co=catOrder(L);L.ord=v;omEdit=v==="manual"}
  else if(a==="cu"||a==="cd"){const o=catOrder(L),vs=o.filter(c=>L.items.some(x=>!x.d&&x.c===c)),k=vs.indexOf(id),n=vs[k+(a==="cu"?-1:1)];if(n!=null){const x=o.indexOf(id),y=o.indexOf(n);o[x]=n;o[y]=id;L.co=o}}
  else if(a==="ct"){L.cl=L.cl||{};if(L.cl[id])delete L.cl[id];else L.cl[id]=1}
  else if(a==="pe"||a==="ei"){if(i)openItem(i)}
  else if(a==="clr"){L.items.forEach(arch);L.items=L.items.filter(x=>!x.d)}}
 render();
 if(keep)showSg(true);
 if(a==="tab"||a==="open"||a==="back")scrollTo(0,0)});
let g=null,sup=false;
const SWT=80;
$("out").addEventListener("pointerdown",e=>{
 const r=e.target.closest(".it");if(!r||(e.pointerType==="mouse"&&e.button>0))return;
 g={r,id:+r.dataset.id,x:e.clientX,y:e.clientY,dx:0,drag:false,lp:false};
 g.t=setTimeout(()=>{if(!g||g.drag)return;g.lp=true;sup=true;if(navigator.vibrate)navigator.vibrate(15);
  const L=cur(),i=L&&L.items.find(x=>x.id===g.id);if(i)editP(i)},550)});
$("out").addEventListener("pointermove",e=>{if(!g)return;
 const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(!g.drag){
  if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.5){g.drag=true;clearTimeout(g.t);try{g.r.setPointerCapture(e.pointerId)}catch(_){}}
  else if(Math.abs(dx)>10||Math.abs(dy)>10)clearTimeout(g.t)}
 if(g.drag){g.dx=dx;g.r.style.transition="none";g.r.style.transform=`translateX(${dx}px)`;g.r.parentNode.dataset.dir=dx>0?"r":"l"}});
const endG=e=>{if(!g)return;clearTimeout(g.t);const {r,dx,drag,lp,id}=g;g=null;
 if(lp){setTimeout(()=>{sup=false},400);return}
 if(!drag)return;
 const L=cur();r.style.transition="transform .2s";sup=true;setTimeout(()=>{sup=false},400);
 if(e.type==="pointerup"&&Math.abs(dx)>SWT&&L){
  r.style.transform=`translateX(${dx>0?"100%":"-100%"})`;
  setTimeout(()=>{
   if(dx>0){const i=L.items.find(x=>x.id===id);if(i){arch(i);i.d=!i.d;i.dt=i.d?Date.now():0}}
   else L.items=L.items.filter(x=>x.id!==id);
   render()},180)}
 else{r.style.transform="";setTimeout(()=>{delete r.parentNode.dataset.dir},220)}};
$("out").addEventListener("pointerup",endG);
$("out").addEventListener("pointercancel",endG);
document.addEventListener("click",e=>{if(sup){e.stopPropagation();e.preventDefault()}},true);
$("out").addEventListener("contextmenu",e=>e.preventDefault());
(()=>{const out=$("out");let d=null;
 out.addEventListener("pointerdown",e=>{const h=e.target.closest(".dh");if(!h)return;const el=h.closest(".cgrp");if(!el)return;e.preventDefault();e.stopPropagation();
  d={el,id:e.pointerId,y:e.clientY,h};try{h.setPointerCapture(e.pointerId)}catch(_){}el.classList.add("drag");el.style.transition="none";if(navigator.vibrate)navigator.vibrate(8)},true);
 out.addEventListener("pointermove",e=>{if(!d||e.pointerId!==d.id)return;e.preventDefault();
  if(e.clientY<170)scrollBy(0,-12);else if(e.clientY>innerHeight-130)scrollBy(0,12);
  const el=d.el;el.style.transform="translateY("+(e.clientY-d.y)+"px)";
  for(let n=0;n<3;n++){const r=el.getBoundingClientRect(),c=(r.top+r.bottom)/2,pv=el.previousElementSibling,nx=el.nextElementSibling;let sw=null;
   if(pv&&pv.classList.contains("cgrp")){const q=pv.getBoundingClientRect();if(c<(q.top+q.bottom)/2)sw=["p",pv]}
   if(!sw&&nx&&nx.classList.contains("cgrp")){const q=nx.getBoundingClientRect();if(c>(q.top+q.bottom)/2)sw=["n",nx]}
   if(!sw)break;
   const vt=el.getBoundingClientRect().top;el.style.transform="";
   if(sw[0]==="p")el.parentNode.insertBefore(el,sw[1]);else el.parentNode.insertBefore(sw[1],el);
   const nt=el.getBoundingClientRect().top;d.y=e.clientY-(vt-nt);el.style.transform="translateY("+(e.clientY-d.y)+"px)"}});
 const end=e=>{if(!d||(e&&e.pointerId!==d.id))return;const L=cur(),el=d.el;d=null;el.classList.remove("drag");el.style.transform="";
  if(L){const vis=[...out.querySelectorAll(".cgrp")].map(x=>+x.dataset.ci),o=catOrder(L),slots=o.map((c,i)=>vis.includes(c)?i:-1).filter(i=>i>=0);slots.forEach((s,k)=>{o[s]=vis[k]});L.co=o;}
  render()};
 out.addEventListener("pointerup",end,true);out.addEventListener("pointercancel",end,true)})();
const MESES=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
const p2=x=>String(x).padStart(2,"0");
const dstr=n=>p2(n.getDate())+"/"+p2(n.getMonth()+1)+"/"+n.getFullYear();
const grp=l=>CATS.map((c,ci)=>[ci,l.items.filter(i=>i.c===ci)]).filter(g=>g[1].length);
const stl=l=>l.arch?"Arquivada":done(l)?"Concluída":"Ativa";
function xd(){
 const n=new Date(),y=n.getFullYear(),m=n.getMonth();
 const ml=S.lists.filter(l=>{const d=new Date(l.created);return d.getFullYear()===y&&d.getMonth()===m});
 const bt=bud()||ml.reduce((a,l)=>a+(l.budget||0),0),gt=ml.reduce((a,l)=>a+cost(l),0);
 const tot=Array(12).fill(0),cnt=Array(12).fill(0),tv=Array(CATS.length).fill(0),ct=Array(CATS.length).fill(0);
 S.lists.forEach(l=>l.items.forEach(i=>{const d=new Date(Math.floor(i.id));if(d.getFullYear()!==y)return;const v=(i.p||0)*q(i);tot[d.getMonth()]+=v;cnt[d.getMonth()]++;tv[i.c]+=v;ct[i.c]++}));
 return{n,y,bt,gt,av:Math.round((bt-gt)*100)/100,tot,cnt,tv,ct,top:CATS.map((c,i)=>i).filter(i=>ct[i]).sort((a,b)=>tv[b]-tv[a])}}
function htmlDoc(d){
 const sum=d.tv.reduce((a,b)=>a+b,0),mx=Math.max(1,...d.tv),rg=n=>n===1?"registo":"registos";
 const css=`*{box-sizing:border-box}body{margin:0;background:#fff;color:#0E1511;font:16px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}main{max-width:720px;margin:0 auto;padding:24px 16px 48px}h1{font-size:34px;letter-spacing:-.03em;margin:4px 0}h2{font-size:22px;letter-spacing:-.02em;margin:32px 0 12px}small{display:block;font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#6B7770}.hero{border-radius:32px;padding:22px;color:#fff;background:linear-gradient(135deg,#7AB974,#58A150)}.hero small{color:#fff}.hero p{margin:0;opacity:.92}.stats{display:grid;grid-template-columns:repeat(3,1fr);background:#F7F8FA;border:1px solid #E4E9E5;border-radius:28px;padding:18px 6px;text-align:center}.stats b{font-size:20px}.neg{color:#D9432B}.l{border:1.5px solid #E4E9E5;border-radius:30px;padding:16px;margin-bottom:14px;break-inside:avoid}.top{display:flex;justify-content:space-between;gap:12px}.n{font-size:22px;font-weight:800;letter-spacing:-.02em}.st{color:#6B7770;font-size:14px}.on{align-self:flex-start;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#3F9A3C;background:#E4F3E2;border-radius:99px;padding:6px 12px}.nums{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 6px;background:#F7F8FA;border:1px solid #E4E9E5;border-radius:22px;padding:14px 16px}.nums b{font-size:18px}table{width:100%;border-collapse:collapse;margin-top:10px}th,td{text-align:left;padding:7px 6px;border-top:1px solid #E4E9E5;font-size:14px}th{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#3F9A3C}.r{text-align:right}.d td{color:#6B7770;text-decoration:line-through}.mg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.mg div{background:#F7F8FA;border:1px solid #E4E9E5;border-radius:18px;padding:10px 12px}.mg b{display:block;font-size:17px}.tc{display:grid;grid-template-columns:28px 1fr 110px;gap:4px 10px;align-items:center;padding:10px 0;border-top:1px solid #E4E9E5}.bar{height:6px;background:#E4E9E5;border-radius:3px;overflow:hidden}.bar i{display:block;height:100%}.v{text-align:right;font-weight:700}@media print{.l,.mg div{break-inside:avoid}}`;
 const lists=S.lists.map(l=>{const g=cost(l),b=l.budget||0;return `<section class="l"><div class="top"><div><div class="n">${esc(l.name)}</div>${l.store?`<div class="st">${esc(l.store)}</div>`:""}</div><span class="on">${stl(l)}</span></div><div class="nums"><div><small>Orçamento</small><b>${b?eur(b):"—"}</b></div><div><small>Gasto até agora</small><b>${eur(g)}</b></div><div><small>Disponível</small><b class="${b&&g>b?"neg":""}">${b?eur(b-g):"—"}</b></div></div>${grp(l).map(([ci,its])=>`<table><thead><tr><th>${esc(CATS[ci][1]+" "+CATS[ci][0])}</th><th class="r">Qtd</th><th class="r">Total</th><th>Estado</th></tr></thead><tbody>${its.map(i=>`<tr class="${i.d?"d":""}"><td>${esc(i.t)}${i.m?` <span style="color:#6B7770">· ${esc(i.m)}</span>`:""}</td><td class="r">${fq(q(i))}</td><td class="r">${i.p?eur(i.p*q(i)):"—"}</td><td>${i.d?"Comprado":"Por comprar"}</td></tr>`).join("")}</tbody></table>`).join("")}</section>`}).join("")||"<p>Ainda não há listas.</p>";
 const top=d.top.map((ci,k)=>{const pc=sum?Math.round(d.tv[ci]/sum*100):0;return `<div class="tc"><span>${p2(k+1)}</span><div><b>${esc(CATS[ci][1]+" "+CATS[ci][0])}</b><small>${d.ct[ci]} ${rg(d.ct[ci])}</small></div><div class="v" style="color:${COL[ci]}">${eur(d.tv[ci])} · ${pc}%</div><span></span><div class="bar" style="grid-column:2/4"><i style="width:${Math.max(1,d.tv[ci]/mx*100)}%;background:${COL[ci]}"></i></div></div>`}).join("");
 return `<!DOCTYPE html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Compras</title><style>${css}</style></head><body><main><header class="hero"><small>Compras</small><h1>Resumo de compras</h1><p>Exportado a ${dstr(d.n)}</p></header><h2>Este mês</h2><div class="stats"><div><small>Orçamento</small><b>${eur(d.bt)}</b></div><div><small>Gasto</small><b>${eur(d.gt)}</b></div><div><small>Disponível</small><b class="${d.av<0?"neg":""}">${eur(d.av)}</b></div></div><h2>Listas</h2>${lists}<h2>Resumo de ${d.y}</h2><div class="mg">${MESES.map((m,i)=>`<div><small>${m}</small><b>${eur(d.tot[i])}</b><small>${d.cnt[i]} ${rg(d.cnt[i])}</small></div>`).join("")}</div><h2>Top categorias</h2>${top||"<p>Sem registos.</p>"}</main></body></html>`}
function pdfDoc(d){
 const W0=595,H=842,M=40,CW=W0-2*M,pages=[],INK=[14,21,17],MUTE=[107,119,112],G=[63,154,60],SURF=[247,248,250],LINE=[228,233,229],RED=[217,67,43];
 let pg,y;const np=()=>{pg=[];pages.push(pg);y=M};
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),col=c=>c.map(v=>(v/255).toFixed(3)).join(" ");
 const enc=s=>{let o="";for(const ch of String(s)){let c=ch.charCodeAt(0);if(c===8364)c=128;else if(c>255||c<32)c=63;o+=(c===40||c===41||c===92)?"\\"+String.fromCharCode(c):String.fromCharCode(c)}return o};
 const tw=(s,z,b)=>[...String(s)].reduce((a,ch)=>a+(/\d/.test(ch)||ch==="€"?556:/[,. \u00a0]/.test(ch)?278:ch==="-"?333:b?600:520),0)*z/1000;
 const tr=(s,w,z)=>{s=String(s);if(tw(s,z)<=w)return s;while(s.length>1&&tw(s+"...",z)>w)s=s.slice(0,-1);return s+"..."};
 const T=(x,yy,s,z,b,c,al)=>{if(al==="r")x-=tw(s,z,b);if(al==="c")x-=tw(s,z,b)/2;pg.push(`BT /F${b?2:1} ${z} Tf ${col(c||INK)} rg ${x.toFixed(1)} ${(H-yy-z*.8).toFixed(1)} Td (${enc(s)}) Tj ET`)};
 const Q=(x,yy,w,h,c)=>pg.push(`${col(c)} rg ${x} ${H-yy-h} ${w} ${h} re f`);
 const R=(x,yy,w,h,r,c)=>{const b=H-yy-h,k=r*.5523;pg.push(`${col(c)} rg ${x+r} ${b} m ${x+w-r} ${b} l ${x+w-r+k} ${b} ${x+w} ${b+r-k} ${x+w} ${b+r} c ${x+w} ${b+h-r} l ${x+w} ${b+h-r+k} ${x+w-r+k} ${b+h} ${x+w-r} ${b+h} c ${x+r} ${b+h} l ${x+r-k} ${b+h} ${x} ${b+h-r+k} ${x} ${b+h-r} c ${x} ${b+r} l ${x} ${b+r-k} ${x+r-k} ${b} ${x+r} ${b} c f`)};
 const sec=t=>{if(y>H-90)np();T(M,y,t,15,1,INK);y+=26},rg=n=>n===1?" registo":" registos";
 np();
 R(M,y,CW,78,18,[88,161,80]);T(M+20,y+14,"COMPRAS",9,1,[255,255,255]);T(M+20,y+30,"Resumo de compras",22,1,[255,255,255]);T(M+20,y+58,"Exportado a "+dstr(d.n),10,0,[255,255,255]);y+=100;
 sec("Este mês");
 const cw=(CW-20)/3;[["ORÇAMENTO",d.bt],["GASTO",d.gt],["DISPONÍVEL",d.av]].forEach(([l,v],i)=>{const x=M+i*(cw+10);R(x,y,cw,54,14,SURF);T(x+cw/2,y+11,l,8,1,MUTE,"c");T(x+cw/2,y+27,eur(v),15,1,i===2&&v<0?RED:INK,"c")});y+=76;
 sec("Listas");
 if(!S.lists.length){T(M,y,"Ainda não há listas.",10,0,MUTE);y+=20}
 S.lists.forEach(l=>{
  if(y>H-130)np();
  const g=cost(l),b=l.budget||0;
  R(M,y,CW,54,14,SURF);T(M+14,y+10,tr(l.name,300,13),13,1,INK);if(l.store)T(M+14,y+30,l.store,9,0,MUTE);
  T(W0-M-14,y+10,stl(l).toUpperCase(),8,1,G,"r");
  T(W0-M-14,y+34,"Orçamento "+(b?eur(b):"-")+"    Gasto "+eur(g)+(b?"    Disponível "+eur(b-g):""),9,0,b&&g>b?RED:INK,"r");
  y+=68;
  grp(l).forEach(([ci,its])=>{
   if(y>H-70)np();
   T(M+4,y,CATS[ci][0],10,1,G);y+=16;
   its.forEach(i=>{if(y>H-50)np();
    const c=i.d?MUTE:INK;
    T(M+14,y,tr(i.t+(i.m?" · "+i.m:""),250,10),10,0,c);T(M+305,y,"x"+fq(q(i)),10,0,MUTE,"r");T(M+410,y,i.p?eur(i.p*q(i)):"-",10,0,c,"r");T(W0-M,y,i.d?"Comprado":"Por comprar",9,0,i.d?G:MUTE,"r");
    Q(M+14,y+13,CW-14,.5,LINE);y+=17});
   y+=6});
  if(!l.items.length){T(M+14,y,"Sem produtos.",10,0,MUTE);y+=18}
  y+=10});
 if(y>H-240)np();else y+=6;
 sec("Resumo de "+d.y);
 const mw=(CW-30)/4;
 MESES.forEach((m,i)=>{const x=M+(i%4)*(mw+10),yy=y+Math.floor(i/4)*58;R(x,yy,mw,50,12,SURF);T(x+10,yy+9,m,9,0,MUTE);T(x+10,yy+21,eur(d.tot[i]),11,1,INK);T(x+10,yy+37,d.cnt[i]+rg(d.cnt[i]),8,0,MUTE)});
 y+=3*58+14;
 const sum=d.tv.reduce((a,b)=>a+b,0),mx=Math.max(1,...d.tv);
 sec("Top categorias");
 d.top.forEach((ci,k)=>{if(y>H-50)np();const c=rgb(COL[ci]),pc=sum?Math.round(d.tv[ci]/sum*100):0;
  T(M,y,p2(k+1),10,0,MUTE);T(M+26,y,CATS[ci][0],10,1,INK);T(M+26,y+13,d.ct[ci]+rg(d.ct[ci]),8,0,MUTE);
  Q(M+190,y+6,190,4,LINE);Q(M+190,y+6,Math.max(2,190*d.tv[ci]/mx),4,c);
  T(W0-M-50,y,eur(d.tv[ci]),10,1,c,"r");T(W0-M,y,pc+"%",10,1,c,"r");y+=32});
 const objs=[`<</Type/Catalog/Pages 2 0 R>>`,`<</Type/Pages/Kids[${pages.map((_,i)=>`${5+i*2} 0 R`).join(" ")}]/Count ${pages.length}>>`,`<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>`,`<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>`];
 pages.forEach((p,i)=>{const c=p.join("\n");objs.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W0} ${H}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${6+i*2} 0 R>>`,`<</Length ${c.length}>>\nstream\n${c}\nendstream`)});
 let out="%PDF-1.4\n";const off=[];
 objs.forEach((o,i)=>{off.push(out.length);out+=`${i+1} 0 obj\n${o}\nendobj\n`});
 const xr=out.length;out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<</Size ${objs.length+1}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
 const u=new Uint8Array(out.length);for(let i=0;i<out.length;i++)u[i]=out.charCodeAt(i)&255;return u}
const loadLib=u=>new Promise((ok,no)=>{if(window.XLSX)return ok();const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=()=>no(new Error("Não foi possível carregar o gerador de Excel."));document.head.appendChild(s)});
async function xlsxFile(d){
 await loadLib("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js");
 const X=window.XLSX,wb=X.utils.book_new(),r2=v=>Math.round(v*100)/100,SY=SYM[S.cfg.cur||"EUR"];
 const E=v=>({t:"n",v:r2(v),z:'#,##0.00 "'+SY+'"'}),P=v=>({t:"n",v:v,z:"0%"});
 const add=(n,rows,w)=>{const ws=X.utils.aoa_to_sheet(rows);ws["!cols"]=w.map(c=>({wch:c}));X.utils.book_append_sheet(wb,ws,n)};
 const sum=d.tv.reduce((a,b)=>a+b,0);
 add("Resumo",[["Este mês"],["Orçamento",E(d.bt)],["Gasto",E(d.gt)],["Disponível",E(d.av)],[],["Resumo de "+d.y,"Registos","Total"],...MESES.map((m,i)=>[m,d.cnt[i],E(d.tot[i])]),[],["Top categorias","Registos","Valor","Peso"],...d.top.map(ci=>[CATS[ci][0],d.ct[ci],E(d.tv[ci]),P(sum?d.tv[ci]/sum:0)])],[26,12,14,10]);
 add("Listas",[["Lista","Supermercado","Estado","Orçamento","Gasto","Disponível"],...S.lists.map(l=>[l.name,l.store||"",stl(l),l.budget?E(l.budget):"",E(cost(l)),l.budget?E(l.budget-cost(l)):""])],[26,16,12,14,14,14]);
 add("Produtos",[["Lista","Categoria","Produto","Marca","Qtd","Preço unitário","Total","Estado"],...S.lists.flatMap(l=>grp(l).flatMap(([ci,its])=>its.map(i=>[l.name,CATS[ci][0],i.t,i.m||"",q(i),i.p?E(i.p):"",i.p?E(i.p*q(i)):"",i.d?"Comprado":"Por comprar"])))],[24,18,28,16,8,16,14,14]);
 return new Uint8Array(X.write(wb,{bookType:"xlsx",type:"array"}))}
async function doExp(f){
 const msg=t=>{$("xm").textContent=t};
 try{
  const dl=typeof claude!=="undefined"?await claude.use("downloads"):null;
  if(!dl){msg("A exportação só está disponível quando a app é aberta no Claude.");return}
  msg("A preparar o ficheiro…");
  const d=xd(),data=f==="pdf"?pdfDoc(d):f==="html"?htmlDoc(d):await xlsxFile(d);
  await dl.save({filename:"compras-"+d.n.getFullYear()+"-"+p2(d.n.getMonth()+1)+"-"+p2(d.n.getDate())+"."+(f==="excel"?"xlsx":f),data});
  msg("Ficheiro exportado.")
 }catch(e){msg(e&&e.code==="declined"?"Exportação cancelada.":"Não foi possível exportar: "+((e&&(e.message||e.code))||"erro desconhecido"))}}

(()=>{let g=null;const T=80,root=$("all");
 root.addEventListener("pointerdown",e=>{const r=e.target.closest(".lc");if(!r||(e.pointerType==="mouse"&&e.button>0))return;g={r,id:+r.dataset.id,x:e.clientX,y:e.clientY,drag:false,dx:0}});
 root.addEventListener("pointermove",e=>{if(!g)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.drag&&Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.5){g.drag=true;try{g.r.setPointerCapture(e.pointerId)}catch(_){}}
  if(g.drag){g.dx=dx;g.r.style.transition="none";g.r.style.transform=`translateX(${dx}px)`;g.r.parentNode.dataset.dir=dx>0?"r":"l";g.r.parentNode.classList.toggle("del",dx>Math.min(innerWidth/2,g.r.parentNode.offsetWidth*.7))}});
 const end=e=>{if(!g)return;const {r,dx,drag,id}=g;g=null;if(!drag)return;
  sup=true;setTimeout(()=>{sup=false},400);r.style.transition="transform .2s";
  const sw=r.parentNode,far=dx>Math.min(innerWidth/2,sw.offsetWidth*.7);
  if(e.type==="pointerup"&&dx>T){r.style.transform="translateX(100%)";setTimeout(()=>{far?delList(id):arcList(id)},180)}
  else if(e.type==="pointerup"&&dx<-T){r.style.transform="";setTimeout(()=>{delete sw.dataset.dir;sw.classList.remove("del");dupList(id)},220)}
  else{r.style.transform="";setTimeout(()=>{delete sw.dataset.dir;sw.classList.remove("del")},220)}};
 root.addEventListener("pointerup",end);root.addEventListener("pointercancel",end)})();

render();
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
