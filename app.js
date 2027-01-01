const CATS=[
["Bazar e utilidades domésticas", "🏠", "pilhas,lampada,tesoura,pratos,copos,talheres,panela,frigideira,vassoura,esfregona,balde,cabides,velas,fosforos,isqueiro"],
["Bebidas alcoólicas", "🍷", "cerveja,vinho,gin,vodka,whisky,rum,licor,espumante,champanhe,sangria,porto"],
["Bebidas não alcoólicas", "🥤", "agua,sumo,refrigerante,cola,limonada,ice tea,energetica,nectar,agua com gas"],
["Charcutaria e queijos", "🧀", "queijo,fiambre,presunto,chourico,salsicha,salsichas,paio,mortadela,linguica,alheira,morcela,mozzarella,bacon"],
["Chocolates e doces", "🍫", "chocolate,chocolates,bombom,bombons,rebucados,gomas,chiclete,pastilha,caramelo,gelatina,pudim,doce,doces"],
["Congelados", "🧊", "gelado,gelados,congelado,congelados,pizza,nuggets"],
["Conservas e enlatados", "🥫", "conserva,conservas,enlatado,enlatados,lata,latas,atum"],
["Drogaria e cuidados pessoais", "🧼", "creme,locao,protetor solar,maquilhagem,perfume,algodao,cotonetes,pensos,penso,termometro,vitaminas"],
["Frutas e legumes", "🥬", "maca,pera,banana,laranja,limao,uva,morango,melao,melancia,kiwi,ananas,manga,abacate,pessego,ameixa,cereja,fruta,tomate,cebola,alho,batata,cenoura,alface,espinafre,pepino,curgete,courgette,pimento,couve,brocolo,cogumelo,cebolinho,salsa,coentros,hortela,legume,agriao,rucula,beterraba,abobora,nabo"],
["Higiene oral", "🪥", "dentes,dentifrico,colutorio,elixir,fio dental,escova de dentes,pasta de dentes"],
["Lacticínios e ovos", "🥛", "leite,iogurte,iogurtes,manteiga,natas,ovo,ovos,requeijao,kefir,margarina"],
["Lavandaria", "👕", "amaciador,roupa,tira nodoas,nodoas,lavandaria,detergente roupa,detergente da roupa"],
["Limpeza doméstica", "🧽", "detergente,lixivia,esponja,esfregao,multiusos,desengordurante,lava-loica,loica,vidros,wc,limpa"],
["Mercearia alimentar", "🍝", "arroz,massa,esparguete,macarrao,feijao,grao,lentilhas,farinha,acucar,sal,azeite,oleo,vinagre"],
["Molhos e condimentos", "🧂", "molho,ketchup,maionese,mostarda,especiarias,pimenta,oregaos,caril,colorau,tempero,caldo,pesto"],
["Padaria e pastelaria", "🥖", "pao,broa,bolo,croissant,torrada,tosta,pastel,tarte,donut,baguete,carcaca,bola de berlim,fermento"],
["Papel e descartáveis", "🧻", "papel,guardanapos,descartaveis,aluminio,pelicula,sacos do lixo,sacos lixo,palhinhas,papel de cozinha"],
["Peixaria", "🐟", "peixe,salmao,bacalhau,pescada,camarao,polvo,sardinha,lulas,robalo,dourada,marisco,mexilhao,amijoa,linguado,carapau"],
["Pequeno-almoço", "🥣", "cereais,aveia,cafe,cha,cacau,mel,compota,marmelada,granola,muesli,bolachas,biscoitos,nutella"],
["Produtos biológicos e dietéticos", "🌱", "bio,biologico,biologica,biologicos,dietetico,integral,sem gluten,sem lactose,proteina,soja"],
["Produtos de higiene pessoal", "🧴", "champo,shampoo,sabonete,desodorizante,gel de banho,papel higienico,absorventes,lencos,tampoes"],
["Produtos para animais", "🐾", "racao,areia para gatos,gato,gatos,cao,caes,petisco,animais"],
["Produtos para bebé", "🍼", "fraldas,biberao,leite infantil,papa,toalhitas,bebe,chucha"],
["Snacks e aperitivos", "🥨", "snacks,aperitivos,pipocas,tremocos,amendoins,frutos secos,nozes,cajus,batatas fritas,tapas"],
["Talho e carnes", "🥩", "frango,carne,bife,porco,vaca,peru,coelho,borrego,hamburguer,entrecosto,costeleta,lombo,perna,peito"]];
const K="compras-v1";
const COL=["#C1857B", "#C1957B", "#C1A67B", "#C1B77B", "#BAC17B", "#AAC17B", "#99C17B", "#88C17B", "#7BC17F", "#7BC190", "#7BC1A0", "#7BC1B1", "#7BC0C1", "#7BAFC1", "#7B9FC1", "#7B8EC1", "#7B7DC1", "#8A7BC1", "#9B7BC1", "#AC7BC1", "#BC7BC1", "#C17BB5", "#C17BA4", "#C17B93", "#C17B83"];
let S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!S||!S.lists)S={lists:[],hist:[]};
const UMAP={G:"Grama",L:"Litro",Ml:"Mililitro",Un:"Unidade",Saco:"Pacote"};S.lists.forEach(l=>l.items.forEach(i=>{if(i.u&&UMAP[i.u])i.u=UMAP[i.u]}));
S.hist=S.hist||[];S.led=S.led||[];S.nt=Object.assign({rem:0,bud:0,pend:"off",last:""},S.nt||{});S.theme=S.theme||"auto";S.view=S.view||"home";S.open=null;S.rp=S.rp||"r";S.yr=new Date().getFullYear();S.mb=S.mb||{};S.cfg=Object.assign({blur:true,autocat:true,sugg:true,store:"",budget:0,start:"",end:"",cur:"EUR",tr:25},S.cfg||{});
if(S.cfg.trd!==2){S.cfg.tr=25;S.cfg.trd=2}
const _d=new Date(),_k=_d.getFullYear()+"-"+String(_d.getMonth()+1).padStart(2,"0");
if(!S.cfg.budget&&S.mb[_k])S.cfg.budget=S.mb[_k];
if(S.theme==="auto")S.theme=matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";
S.lists.forEach(l=>{l.created=l.created||Date.now();l.store=l.store||""});
const $=i=>document.getElementById(i);
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const cur=()=>S.lists.find(l=>l.id===S.open);
const q=i=>i.q||1,fq=n=>String(n).replace(".",","),PLU={Kg:"Kg",Garrafão:"Garrafões",Embalagem:"Embalagens"},un=(u,n)=>n>1?(PLU[u]||u+"s"):u,fq1=n=>(+n).toFixed(1).replace(".",",");
const qn=s=>{const n=parseInt(s,10);return n>0?Math.min(n,99):1};
const CURS=[["EUR","Euro (€)"],["USD","Dólar dos EUA ($)"],["GBP","Libra esterlina (£)"],["JPY","Iene japonês (¥)"],["CHF","Franco suíço (CHF)"]];
const SYM={EUR:"€",USD:"$",GBP:"£",JPY:"¥",CHF:"CHF"};
const eur=n=>{const c=(S.cfg&&S.cfg.cur)||"EUR",d=c==="JPY"?0:2;return n.toLocaleString("pt-PT",{minimumFractionDigits:d,maximumFractionDigits:d})+"\u00a0"+SYM[c]};
const n2=n=>n.toLocaleString("pt-PT",{minimumFractionDigits:2,maximumFractionDigits:2});
const num=s=>{let t=String(s).replace(/[^\d,.\-]/g,"");if(t.includes(","))t=t.replace(/\./g,"").replace(",",".");const n=parseFloat(t);return isFinite(n)&&n>0?Math.round(n*100)/100:0};
const cost=l=>Math.round(l.items.reduce((a,i)=>a+(i.p||0)*q(i),0)*100)/100;
const done=l=>l.items.length>0&&l.items.every(i=>i.d);
const cat0=(v,L)=>((L?L.autocat!==false:S.cfg.autocat)?guess(v):FB);
const FB=CATS.findIndex(c=>c[0]==="Mercearia alimentar"),BZ=CATS.findIndex(c=>c[0]==="Bazar e utilidades domésticas");
function guess(t){const n=norm(t),w=n.split(/\s+/);let best=FB,bl=0;
 CATS.forEach((c,i)=>c[2].split(",").forEach(x=>{if(!x)return;const m=x.indexOf(" ")>0?n.includes(x):(w.includes(x)||(x.length>4&&n.includes(x)));if(m&&x.length>bl){bl=x.length;best=i}}));
 return best}
// migração única das categorias antigas (10) para as novas (25)
const CI=n=>CATS.findIndex(c=>c[0]===n);
if(S.cv!==2){
 const MIG=[["Frutas e legumes"],["Padaria e pastelaria"],["Talho e carnes","Peixaria","Charcutaria e queijos"],["Lacticínios e ovos","Charcutaria e queijos"],["Mercearia alimentar","Conservas e enlatados","Pequeno-almoço","Molhos e condimentos","Chocolates e doces","Snacks e aperitivos","Produtos biológicos e dietéticos"],["Bebidas não alcoólicas","Bebidas alcoólicas"],["Congelados"],["Limpeza doméstica","Lavandaria","Papel e descartáveis","Bazar e utilidades domésticas"],["Produtos de higiene pessoal","Higiene oral","Drogaria e cuidados pessoais"],null];
 S.lists.forEach(l=>l.items.forEach(i=>{const a=MIG[i.c],g=guess(i.t);
  if(norm(i.t)==="produtos diversos")i.c=BZ;
  else if(!a)i.c=g;
  else{const ix=a.map(CI);i.c=ix.includes(g)?g:ix[0]}}));
 S.cv=2}
let omOpen=false,omEdit=false;
const catOrder=L=>{let a;if(L.ord==="manual"){a=(L.co||[]).filter(x=>x>=0&&x<CATS.length);CATS.forEach((c,i)=>{if(!a.includes(i))a.push(i)})}else a=CATS.map((c,i)=>i).sort((x,y)=>CATS[x][0].localeCompare(CATS[y][0],"pt"));return a};
const card=l=>`<button class="lc" data-a="open" data-id="${l.id}"><span class="top"><span class="ico">🛒</span><span class="nm"><span class="n">${esc(l.name)}</span>${l.store?`<span class="tag">${esc(l.store)}</span>`:""}</span><span class="on">${l.arch?"Arquivada":done(l)?"Concluída":"Ativa"}</span></span><span class="nums"><span><small>Orçamento</small><b>${l.budget?eur(l.budget):"—"}</b></span><span><small>Utilizado</small><b>${eur(cost(l))}</b></span></span></button>`;
const emptyL=`<div class="empty"><b>Ainda não tens listas</b>Cria a primeira com o botão verde.</div>`;
const row=i=>`<div class="sw"><span class="bgd bg-r">${i.d?"↺ Por comprar":"✓ Comprado"}</span><span class="bgd bg-l">Eliminar</span><div class="it${i.d?" d":""}" data-id="${i.id}"><button class="ck" data-a="tg" data-id="${i.id}" aria-label="${i.d?"Voltar à lista":"Marcar como comprado"}">${i.d?"✓":""}</button><span class="t">${esc(i.t)}${i.m?`<span class="mk"> · ${esc(i.m)}</span>`:""}<button class="pc" data-a="pe" data-id="${i.id}" aria-label="Alterar preço">${i.p?eur(i.p*q(i)):"+ €"}</button></span><span class="qs"><button data-a="qm" data-id="${i.id}" aria-label="Menos uma unidade">−</button><b>${fq(q(i))}</b><button data-a="qp" data-id="${i.id}" aria-label="Mais uma unidade">+</button></span></div></div>`;
const rowI=i=>`<div class="sw lr"><span class="bgd bg-r">${i.d?"↺ Por comprar":"✓ Comprado"}</span><span class="bgd bg-l">Eliminar</span><div class="it${i.d?" d":""}" data-id="${i.id}"><button class="ck" data-a="tg" data-id="${i.id}" aria-label="${i.d?"Voltar à lista":"Marcar como comprado"}">${i.d?"✓":""}</button><span class="t" data-a="ed" data-id="${i.id}">${esc(i.t)}${i.m?`<span class="mk"> · ${esc(i.m)}</span>`:""}${i.s?`<span class="mk"> · ${esc(i.s)}</span>`:""}${i.u?`<span class="mk"> · ${fq(q(i))} ${esc(un(i.u,q(i)))}</span>`:q(i)!==1?`<span class="mk"> ×${fq(q(i))}</span>`:""}${i.o?`<span class="mk obs">${esc(i.o)}</span>`:""}${i.p?`<button class="pc" data-a="pe" data-id="${i.id}" aria-label="Alterar preço">${eur(i.p*q(i))}</button>`:""}</span><button class="dots" data-a="ed" data-id="${i.id}" aria-label="Mais opções"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button></div></div>`;
const fit=()=>{};
function upd(){rStats()}
function lineP(a,b){
 const L=40,R=312,T=8,B=140,raw=Math.max(...a,...b,40)/4,p=Math.pow(10,Math.floor(Math.log10(raw))),st=[1,2,5,10].map(k=>k*p).find(k=>k>=raw),top=st*4;
 const x=i=>L+i*(R-L)/11,y=v=>B-v/top*(B-T);
 const P=s=>{const p=s.map((v,i)=>[x(i),y(v)]),cl=v=>Math.min(B,Math.max(T,v));let d=`M${p[0]}`;
  for(let i=0;i<11;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
   d+=`C${p1[0]+(p2[0]-p0[0])/6},${cl(p1[1]+(p2[1]-p0[1])/6)},${p2[0]-(p3[0]-p1[0])/6},${cl(p2[1]-(p3[1]-p1[1])/6)},${p2}`}
  return d};
 const ca="#7FA98F",cb="#9A839B",MS=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
 const g=[0,1,2,3,4].map(i=>{const yy=B-i*(B-T)/4;return `<line x1="${L}" x2="${R}" y1="${yy}" y2="${yy}"/><text x="${L-6}" y="${yy+3}" text-anchor="end">${Math.round(i*st)} €</text>`}).join("");
 const mo=MS.map((m,i)=>`<text x="${x(i)}" y="${B+16}" text-anchor="middle">${m}</text>`).join("");
 const dots=(s,c)=>s.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="2.5" fill="${c}"/>`).join("");
 const sa=a.reduce((s,v)=>s+v,0),sb=b.reduce((s,v)=>s+v,0);
 return `<div class="pn"><h3>Adicionado vs comprado</h3><p>Gasto mensal</p><svg class="ch" viewBox="0 0 320 164" role="img" aria-label="Gasto mensal: adicionado versus comprado"><g class="gr">${g}</g><path d="${P(a)}L${R},${B}L${L},${B}Z" fill="${ca}" opacity=".18"/><path d="${P(a)}" fill="none" stroke="${ca}" stroke-width="2.5"/><path d="${P(b)}" fill="none" stroke="${cb}" stroke-width="2.5"/>${dots(a,ca)}${dots(b,cb)}${mo}</svg><div class="lg2"><span style="--c:${ca}">Adicionado<b>${eur(sa)}</b></span><span style="--c:${cb}">Comprado<b>${eur(sb)}</b></span></div></div>`}
function topP(cat,ct){
 const tv=CATS.map((c,ci)=>cat.reduce((a,r)=>a+r[ci],0)),sum=tv.reduce((a,b)=>a+b,0);
 const r=CATS.map((c,ci)=>ci).filter(ci=>ct[ci]>0).sort((a,b)=>tv[b]-tv[a]),mx=Math.max(1e-9,...r.map(ci=>tv[ci]));
 return `<div class="pn"><h3>Top categorias</h3><p>Ordenadas por total gasto</p>${r.map((ci,k)=>{const pc=sum?Math.round(tv[ci]/sum*100):0,c=COL[ci];
  return `<div class="tr"><span class="rk">${String(k+1).padStart(2,"0")}</span><span class="tn"><b>${CATS[ci][1]} ${CATS[ci][0]}</b><small>${ct[ci]} ${ct[ci]===1?"registo":"registos"}</small><span class="tbr"><i style="width:${tv[ci]/mx*100}%;background:${c}"></i></span><span class="tbr"><i style="width:${pc}%;background:${c}"></i></span></span><span class="tbg"><em style="color:${c};border-color:${c}">${eur(tv[ci])}</em><em style="color:${c};border-color:${c}">${pc}%</em></span></div>`}).join("")}</div>`}
function arch(i){if(!i||!i.d)return;const t=i.dt||Math.floor(i.id),a=new Date(t),n=new Date();if(a.getMonth()!==n.getMonth()||a.getFullYear()!==n.getFullYear())S.led.push({t,v:(i.p||0)*q(i)})}
function rRes(){
 const y=S.yr;$("hrs").textContent="Gastos em "+y;
 const M=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
 const MF=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
 const tot=Array(12).fill(0),cnt=Array(12).fill(0),cat=M.map(()=>Array(CATS.length).fill(0));
 const buy=Array(12).fill(0),ct=Array(CATS.length).fill(0);let n=0,nv=0;
 S.lists.forEach(l=>l.items.forEach(i=>{const d=new Date(Math.floor(i.id));if(d.getFullYear()!==y)return;
  const m=d.getMonth(),v=(i.p||0)*q(i);n++;if(!i.p)nv++;tot[m]+=v;cnt[m]++;cat[m][i.c]+=v;ct[i.c]++}));
 S.lists.forEach(l=>l.items.forEach(i=>{if(!i.d)return;const d=new Date(Math.floor(i.dt||i.id));if(d.getFullYear()===y)buy[d.getMonth()]+=(i.p||0)*q(i)}));
 S.led.forEach(e=>{const d=new Date(e.t);if(d.getFullYear()===y)buy[d.getMonth()]+=e.v});
 const sum=tot.reduce((a,b)=>a+b,0),act=cnt.filter(c=>c).length||1,mx=Math.max(0,...tot);

 document.querySelectorAll(".mseg button").forEach(b=>b.classList.toggle("a",b.dataset.v===S.rp));
 let h="";
 if(!n)h=`<div class="pn"><div class="empty" style="padding:20px"><b>Sem registos em ${y}</b>Adiciona produtos às tuas listas para ver os resumos.</div></div>`;
 else if(S.rp==="r")h=`<div class="pn"><h3>Resumo de ${y}</h3><p>Todos os produtos adicionados contam como gasto</p><div class="kp"><div><i style="color:#C9A55B">€</i><b>${eur(sum)}</b><small>Total gasto</small></div><div><i style="color:#7FA98F">Ø</i><b>${eur(sum/act)}</b><small>Média mensal</small></div><div><i style="color:#6A9AB8">≡</i><b>${n}</b><small>Registos</small></div><div><i style="color:#9A839B">!</i><b>${nv}</b><small>Registos sem valor</small></div></div></div><div class="pn"><h3>Total por mês</h3><p>Mês de referência</p><div class="bars">${tot.map((t,k)=>`<div class="bc" title="${MF[k]}: ${eur(t)}"><div class="tk"><i style="height:${mx?t/mx*100:0}%"></i></div><span>${M[k]}</span></div>`).join("")}</div></div>${lineP(tot,buy)}`;
 else if(S.rp==="m")h=`<div class="pn"><h3>Gastos por mês</h3><p>Segundo a data em que o produto foi adicionado</p><div class="mg">${MF.map((m,k)=>`<div><small>${m}</small><b>${eur(tot[k])}</b><em>${cnt[k]} ${cnt[k]===1?"registo":"registos"}</em></div>`).join("")}</div></div>`;
 else{const cm=Math.max(0,...cat.flat());
  h=`<div class="pn"><h3>Despesa mensal por categoria</h3><p>Uma barra por categoria · escala até ${eur(cm)}</p><div class="sc"><div class="sci"><div class="cc">${cat.map((r,k)=>`<div class="cm">${r.map((v,ci)=>v>0?`<i title="${M[k]} · ${CATS[ci][0]}: ${eur(v)}" style="height:${v/cm*100}%;background:${COL[ci]}"></i>`:"").join("")}</div>`).join("")}</div><div class="cl">${M.map(m=>`<span>${m}</span>`).join("")}</div></div></div><div class="lg">${CATS.map((c,ci)=>cat.some(r=>r[ci]>0)?`<span style="--c:${COL[ci]}">${c[0]}</span>`:"").join("")}</div></div>${topP(cat,ct)}`}
 $("rs").innerHTML=h}
function rStats(){
 const [a,b]=per(),inP=t=>t>=a&&t<=b;
 const sl=S.lists.filter(l=>inP(l.created)).reduce((x,l)=>x+(l.budget||0),0),bt=bud()||sl;
 const gt=Math.round(S.lists.reduce((x,l)=>x+l.items.reduce((y,i)=>inP(Math.floor(i.id))?y+(i.p||0)*q(i):y,0),0)*100)/100,dr=draftTotal();
 const put=(k,g)=>{const av=Math.round((bt-g)*100)/100;{const me=$("mbd"+k);if(document.activeElement!==me)me.value=eur(bt)}$("stg"+k).textContent=eur(g);$("std"+k).textContent=eur(av);$("std"+k).classList.toggle("neg",av<0);$("sdl"+k).textContent=av<0?"Excedido":"Disponível"};
 put("",gt);put("2",Math.round((gt+dr)*100)/100);put("3",gt);put("4",gt);
 fitM()}
const MCOL=["#EDB8CB","#F2CBA3","#F5E3AE","#D0E5B1","#B5DDC0","#B2DCD8","#B4D4EE","#BBC5EE","#CBBBEA","#E0B8E8","#E8B6D4","#D3C7B5"],MABR=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
let BK=new Date().getMonth();
function rChart(){const n=new Date(),y=n.getFullYear(),cm=n.getMonth(),tot=Array(12).fill(0),bd=Array(12).fill(0);
 S.lists.forEach(l=>{const d=new Date(l.created);if(d.getFullYear()===y)bd[d.getMonth()]+=l.budget||0;
  l.items.forEach(i=>{if(!i.d)return;const d=new Date(Math.floor(i.dt||i.id));if(d.getFullYear()===y)tot[d.getMonth()]+=(i.p||0)*q(i)})});
 S.led.forEach(e=>{const d=new Date(e.t);if(d.getFullYear()===y)tot[d.getMonth()]+=e.v});
 const B=bud(),bt=bd.map(v=>B||v),r2=v=>Math.round(v*100)/100;
 const mx=Math.max(0,...tot,...bt);
 $("mch").innerHTML=MABR.map((m,k)=>{const v=r2(tot[k]),ex=bt[k]>0&&v>bt[k],h=mx?Math.max(v>0?6:3,v/mx*100):3,ln=bt[k]&&mx?bt[k]/mx*100:0;
  return `<button type="button" class="mbt${k===cm?" cur":""}${k===BK?" sel":""}" data-a="bar" data-k="${k}" aria-label="${m}: ${eur(v)}${bt[k]?" de "+eur(bt[k]):""}"><span class="bw"><i style="height:${h}%;background:${ex?"var(--r)":MCOL[k]}"></i>${k===BK?`<em class="bv" style="bottom:calc(${h}% + 4px)">${eur(v)}</em>`:""}</span><span class="ml">${m}</span></button>`}).join("")}
function rHome(){
 rStats();
 $("hm").textContent="Este mês";
 rChart()}
function rDet(L){
 L.used=Date.now();
 const itm=S.mode==="items";$("v-det").classList.toggle("items",itm);$("lct").textContent=itm?L.name:"Adicionados";
 vps();vpc();
 $("psy").textContent=SYM[S.cfg.cur]||"€";$("pp").placeholder=eur(0);
 $("mk").innerHTML=[...new Set(S.lists.flatMap(l=>l.items.map(i=>i.m)).filter(Boolean))].map(m=>`<option value="${esc(m)}">`).join("");
 $("sg").hidden=true;
 rStats();ptot();
 const tot=L.items.length;
 $("lcnt").textContent=tot;$("iht").textContent=L.name;$("ihc").textContent=tot;
 let h="";
 const open=L.items.filter(i=>!i.d),d=L.items.filter(i=>i.d);
 if(itm){
  const od=catOrder(L),man=L.ord==="manual"&&omEdit,vis=od.filter(ci=>open.some(i=>i.c===ci));
  if(vis.length>1)h+=`<div class="ordb"><span>Categorias</span><button class="ordi${man?" a":""}" data-a="om" aria-haspopup="menu" aria-expanded="${omOpen}" aria-label="Organizar categorias"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>${omOpen?`<div class="ordm" role="menu"><button role="menuitem" data-a="ord" data-v="manual"><span>Manual</span>${L.ord==="manual"?"<b>✓</b>":""}</button><button role="menuitem" data-a="ord" data-v="az"><span>A-Z</span>${L.ord==="manual"?"":"<b>✓</b>"}</button></div>`:""}</div>`;
  od.forEach(ci=>{const c=CATS[ci],g=open.filter(i=>i.c===ci);
   if(g.length){const ct=g.reduce((x,i)=>x+(i.p||0)*q(i),0),cv=ct>0?`<span class="cva">${eur(ct)}${L.budget>0?` · ${Math.round(ct/L.budget*100)}%`:""}</span>`:"",cl=!!(L.cl&&L.cl[ci]),mv=man&&vis.length>1?`<span class="dh" aria-label="Arrastar para reordenar" role="img"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg></span>`:"";
    h+=`<div class="cgrp" data-ci="${ci}"><div class="gt ctg${mv?" mn":""}" role="button" tabindex="0" data-a="ct" data-id="${ci}" aria-expanded="${!cl}"><span class="cnm">${c[0]}</span><span class="cn">${g.length}</span>${cv}${mv}<svg class="cv" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></div>`+(cl?"":`<div class="gcard">${g.map(rowI).join("")}</div>`)+`</div>`}});
  if(d.length){const sum=d.reduce((t,i)=>t+(i.p||0)*q(i),0);h+=`<button class="cg" id="cg" aria-expanded="${S.cc?"true":"false"}"><span class="cc">✓</span><span>Comprados</span><span class="n">${d.length}</span><svg class="cv" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button><div class="cbody${S.cc?" o":""}" id="cb"><div><div class="gcard">${d.map(rowI).join("")}</div><button class="crm" data-a="clrask">Remover comprados</button></div></div>`}
  if(!tot)h=`<div class="empty"><b>Ainda não adicionaste produtos</b>Toca em “Adicionar produto” para começar.</div>`;
  $("out").innerHTML=h;$("ft").innerHTML="";return}
 CATS.forEach((c,ci)=>{const g=open.filter(i=>i.c===ci);
  if(g.length)h+=`<h2 class="gh">${c[0]} <span>${g.length}</span></h2>`+g.map(row).join("")});
 if(d.length)h+=`<h2 class="gh">No carrinho <span>${d.length}</span></h2>`+d.map(row).join("");
 if(!tot)h=`<div class="empty"><b>Ainda não adicionaste produtos</b>Preenche o cartão “Produtos” e toca em Adicionar.</div>`;
 $("out").innerHTML=h;
 $("ft").innerHTML=d.length?`<button data-a="clr">Limpar ${d.length} no carrinho</button>`:""}
function setIc(){const d=S.theme!=="light";document.querySelectorAll("link[data-dark]").forEach(l=>{l.href=d?l.dataset.dark:l.dataset.light})}
function render(){
 S.mode="items";$("tb").classList.remove("tbh");sy0=0;const L=cur(),v=L?"det":S.view;
 ["home","lists","res","set","det"].forEach(x=>$("v-"+x).hidden=x!==v);
 $("tb").hidden=false;
 document.querySelectorAll("#tb button").forEach(b=>b.classList.toggle("a",b.dataset.v===(v==="det"?"lists":v)));
 document.querySelectorAll(".tseg button").forEach(b=>b.classList.toggle("a",b.dataset.v===S.theme));if(typeof ntUI==="function"){ntUI();ntBud()}
 $("rtr").value=S.cfg.tr;
 document.documentElement.dataset.blur="on";document.documentElement.dataset.theme=S.theme;{let m=document.querySelector("meta[name=theme-color]");if(!m){m=document.createElement("meta");m.name="theme-color";document.head.appendChild(m)}m.content={dark:"#0C120E",pure:"#000000"}[S.theme]||"#FFFFFF"}applyTr();applyColor();
 if(v==="home")rHome();
 else if(v==="lists")rLists();
 else if(v==="res")rRes();
 else if(v==="det")rDet(L);
 if(v==="det")fitDet();
 if(v==="home")fitHome();
 fitLists();fitSet();setIc();
 save()}
$("out").addEventListener("click",e=>{const g=e.target.closest("#cg");if(!g)return;S.cc=!S.cc;g.setAttribute("aria-expanded",S.cc);$("cb").classList.toggle("o",S.cc);save()});

/* ===== Notificações ===== */
const NSUP="Notification" in window;
function ntToast(t,b){const e=$("ntoast");$("ntt").textContent=t;$("ntb").textContent=b||"";e.classList.add("shw");clearTimeout(ntToast.h);ntToast.h=setTimeout(()=>e.classList.remove("shw"),6500)}
$("ntoast").addEventListener("click",()=>$("ntoast").classList.remove("shw"));
async function ntSys(t,b,tag){try{if(!NSUP||Notification.permission!=="granted")return false;const o={body:b,tag,icon:"icon-192.png?v=127"};const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(reg&&reg.showNotification)await reg.showNotification(t,o);else new Notification(t,o);return true}catch(e){return false}}
function notify(t,b,tag){if(document.visibilityState==="visible")ntToast(t,b);else ntSys(t,b,tag)}
const pendN=L=>L.items.filter(i=>!i.d).length;
function ntRem(){if(!S.nt.rem)return;const n=Date.now();let ch=0;S.lists.forEach(L=>{if(L.rem&&!L.remDone&&L.rem<=n){L.remDone=true;ch=1;const k=pendN(L);notify("Lembrete: "+L.name,k?k+(k===1?" produto por comprar":" produtos por comprar"):"Hora de ir às compras","rem"+L.id)}});if(ch)save()}
function ntBud(){let ch=0;S.lists.forEach(L=>{const B=L.budget||0;if(!(B>0)){return}const tot=L.items.reduce((x,i)=>x+(i.p||0)*q(i),0),pc=tot/B,lv=pc>=1?2:pc>=.8?1:0;if(L.nb===undefined){L.nb=lv;ch=1;return}if(lv!==L.nb){if(lv>L.nb&&S.nt.bud)notify(lv===2?"Orçamento ultrapassado":"Orçamento quase no limite",L.name+": "+eur(tot)+" de "+eur(B)+" ("+Math.round(pc*100)+"%)","bud"+L.id);L.nb=lv;ch=1}});if(ch)save()}
function ntPend(){if(S.nt.pend==="off")return;const d=new Date();if(d.getHours()<18)return;if(S.nt.pend==="weekly"&&d.getDay()!==0)return;const key=d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());if(S.nt.last===key)return;S.nt.last=key;const ls=S.lists.filter(L=>pendN(L)>0),k=ls.reduce((x,L)=>x+pendN(L),0);save();if(k)notify("Produtos por comprar",k+(k===1?" produto":" produtos")+" em "+ls.length+(ls.length===1?" lista":" listas"),"pend")}
function ntTick(){try{ntRem();ntPend();ntBud()}catch(e){}}
function ntUI(){const n=S.nt;document.querySelectorAll("#nseg button").forEach(b=>{const k=b.dataset.nt;b.classList.toggle("a",k==="pend"?n.pend!=="off":!!n[k])});$("npb").textContent="Por comprar"+(n.pend==="daily"?" · diário":n.pend==="weekly"?" · semanal":"");
 const any=n.rem||n.bud||n.pend!=="off";$("nm").textContent=!NSUP?"Neste navegador os avisos só aparecem dentro da app. No iPhone, adiciona a app ao ecrã principal.":Notification.permission==="denied"?"As notificações estão bloqueadas. Ativa-as nas definições do iPhone; os avisos aparecem na app.":any?(Notification.permission==="granted"?"Avisos ativos com a app aberta ou em segundo plano.":"Toca de novo para permitir as notificações."):"Toca para ativar. Os avisos precisam da app aberta ou em segundo plano."}
async function ntAsk(){if(NSUP&&Notification.permission==="default"){try{await Notification.requestPermission()}catch(e){}}}
$("nseg").addEventListener("click",async e=>{const b=e.target.closest("button[data-nt]");if(!b)return;const k=b.dataset.nt;
 if(k==="pend")S.nt.pend=S.nt.pend==="off"?"daily":S.nt.pend==="daily"?"weekly":"off";else S.nt[k]=S.nt[k]?0:1;
 save();ntUI();if(b.classList.contains("a")){await ntAsk();ntUI()}ntTick()});
function vdr(){const v=$("dr").value;$("vdr").textContent=v?new Date(v).toLocaleString("pt-PT",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).replace(",", " ·"):"Lembrete";$("vdr").classList.toggle("ph",!v);$("drc").hidden=!v}
$("dr").addEventListener("change",vdr);$("drc").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();$("dr").value="";vdr()});
const toLoc=t=>{const d=new Date(t);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())+"T"+p2(d.getHours())+":"+p2(d.getMinutes())};
document.addEventListener("visibilitychange",()=>{if(!document.hidden)ntTick()});
setInterval(ntTick,30000);setTimeout(()=>{ntUI();ntTick()},1500);
let ed=null;
function openDlg(l){ed=l;
 $("dt").textContent=l?"Editar lista":"Nova lista";$("dsub").textContent=l?"Altera o nome, o orçamento ou o supermercado":"Nome, orçamento e supermercado";$("dsy").textContent=SYM[S.cfg.cur]||"€";
 $("dn").value=l?l.name:"";const sv=l?l.store:"";
 if(sv&&![...$("ds").options].some(o=>o.value===sv)){const o=document.createElement("option");o.textContent=o.value=sv;$("ds").appendChild(o)}
 $("ds").value=sv||"";vds();
 
 $("db").value=l&&l.budget?eur(l.budget):"";
 $("dr").value=l&&l.rem?toLoc(l.rem):"";vdr();
 $("dd").hidden=!l||!!l.perm;$("dfl").hidden=!l;$("dok").textContent=l?"Guardar":"Criar lista";
 dHint();$("dg").showModal()}
$("dok").onclick=()=>{
 const o={name:$("dn").value.trim()||"Compras",store:$("ds").value.trim(),budget:num($("db").value),autocat:ed?ed.autocat!==false:true,sugg:ed?ed.sugg!==false:true,rem:$("dr").value?new Date($("dr").value).getTime():0};
 if(o.rem&&(!ed||ed.rem!==o.rem)){o.remDone=false;if(!S.nt.rem){S.nt.rem=1;ntAsk().then(ntUI)}}
 if(ed)Object.assign(ed,o);
 else{const l={id:Date.now(),items:[],created:Date.now(),...o};S.lists.unshift(l);S.open=l.id;S.mode="items";S.popAdd=1}
 $("dg").close();render();if(S.popAdd){S.popAdd=0;padd(true)}};
$("dx").onclick=()=>$("dok").click();
let dgd=0;$("dg").addEventListener("pointerdown",e=>{dgd=e.target===$("dg")});$("dg").addEventListener("click",e=>{if(dgd&&e.target===$("dg"))$("dg").close();dgd=0});
function vds(){const v=$("ds").value;$("vds").textContent=v||"Supermercado";$("vds").classList.toggle("ph",!v)}
$("ds").addEventListener("change",vds);
$("dfl").onclick=()=>{if(!ed)return;const o={name:$("dn").value.trim()||ed.name,store:$("ds").value.trim(),budget:num($("db").value),autocat:ed?ed.autocat!==false:true,sugg:ed?ed.sugg!==false:true};
 if(!o.budget){$("dh").textContent="Define primeiro o orçamento da lista.";$("dh").className="note over";return}
 Object.assign(ed,o);fillList(ed);$("dg").close();render()};
$("dd").onclick=()=>{const l=ed;ask("Apagar a lista “"+l.name+"”?","Apagar",true).then(y=>{if(y){S.lists=S.lists.filter(x=>x!==l);S.open=null;$("dg").close();render()}})};
let ei=null;
$("iq").innerHTML=Array.from({length:199},(_,i)=>`<option value="${i/2}">${fq1(i/2)}</option>`).join("");
$("ic").innerHTML=CATS.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join("");
function openItem(i){ei=i;$("in2").value=i.t;$("im").value=i.m||"";$("iu").value=i.u||"";$("io").value=i.o||"";$("iq").value=i.q==null?1:i.q;$("ip").value=i.p?eur(i.p):"";$("ip").placeholder=eur(0);$("ic").value=i.c;$("ice").textContent=CATS[i.c][1];$("di").showModal()}
function closeItem(){$("di").close()}
$("di").addEventListener("close",()=>{ei=null});
$("ic").addEventListener("change",()=>{$("ice").textContent=CATS[+$("ic").value][1]});
$("in2").addEventListener("keydown",e=>{if(e.key==="Enter")$("iok").click()});
$("iok").onclick=()=>{const t=$("in2").value.trim();if(t)ei.t=t;ei.m=$("im").value.trim();ei.u=$("iu").value;ei.o=$("io").value.trim();ei.q=+$("iq").value;ei.p=num($("ip").value);ei.c=+$("ic").value;closeItem();render()};
$("ix").onclick=closeItem;
$("idl").onclick=()=>{const L=cur();if(L)L.items=L.items.filter(x=>x!==ei);closeItem();render()};
const mk=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+"-"+p2(d.getMonth()+1)};
const fitM=()=>{["mbd","mbd2","mbd3","mbd4"].forEach(i=>{const e=$(i);e.style.width=Math.max(4,(e.value||e.placeholder).length)+"ch"})};
function dHint(){const [a,b]=per(),mb=bud(),h=$("dh");
 if(!mb){h.textContent="";h.className="note";return}
 const used=S.lists.filter(l=>l!==ed&&l.created>=a&&l.created<=b).reduce((x,l)=>x+(l.budget||0),0),free=Math.round((mb-used)*100)/100,v=num($("db").value);
  const left=Math.round((free-v)*100)/100;
 h.className="note"+(left<0?" over":"");
 h.textContent=left<0?"Excede o orçamento em "+eur(-left):"Disponível do orçamento: "+eur(left)}
$("db").addEventListener("input",dHint);
const DEMOR=[["Bananas", "Frutas e legumes", 1.49], ["Maçãs", "Frutas e legumes", 2.19], ["Tomate", "Frutas e legumes", 2.49], ["Batata", "Frutas e legumes", 1.19], ["Cenoura", "Frutas e legumes", 0.99], ["Alface", "Frutas e legumes", 1.29], ["Cebola", "Frutas e legumes", 1.09], ["Laranjas", "Frutas e legumes", 1.79], ["Courgette", "Frutas e legumes", 1.69], ["Pão de forma", "Padaria e pastelaria", 1.65], ["Broa", "Padaria e pastelaria", 2.2], ["Croissants", "Padaria e pastelaria", 2.49], ["Frango", "Talho e carnes", 5.9], ["Bife de vaca", "Talho e carnes", 9.5], ["Salmão", "Peixaria", 8.9], ["Bacalhau", "Peixaria", 11.5], ["Pescada", "Peixaria", 6.8], ["Camarão", "Peixaria", 9.9], ["Fiambre", "Charcutaria e queijos", 2.3], ["Queijo", "Charcutaria e queijos", 3.4], ["Presunto", "Charcutaria e queijos", 3.9], ["Leite", "Lacticínios e ovos", 0.89], ["Iogurtes", "Lacticínios e ovos", 2.1], ["Manteiga", "Lacticínios e ovos", 2.3], ["Ovos", "Lacticínios e ovos", 2.6], ["Gelado", "Congelados", 4.2], ["Pizza", "Congelados", 3.6], ["Ervilhas", "Congelados", 1.9], ["Arroz", "Mercearia alimentar", 1.4], ["Massa", "Mercearia alimentar", 1.1], ["Azeite", "Mercearia alimentar", 7.9], ["Feijão", "Mercearia alimentar", 1.05], ["Açúcar", "Mercearia alimentar", 1.15], ["Atum", "Conservas e enlatados", 1.45], ["Grão-de-bico", "Conservas e enlatados", 1.2], ["Ketchup", "Molhos e condimentos", 1.9], ["Maionese", "Molhos e condimentos", 2.1], ["Café", "Pequeno-almoço", 3.2], ["Cereais", "Pequeno-almoço", 3.1], ["Compota", "Pequeno-almoço", 2.4], ["Batatas fritas", "Snacks e aperitivos", 1.8], ["Amendoins", "Snacks e aperitivos", 2.2], ["Chocolate", "Chocolates e doces", 1.5], ["Bolachas", "Chocolates e doces", 1.35], ["Água", "Bebidas não alcoólicas", 0.45], ["Sumo", "Bebidas não alcoólicas", 1.8], ["Cerveja", "Bebidas alcoólicas", 0.99], ["Vinho", "Bebidas alcoólicas", 4.5], ["Champô", "Produtos de higiene pessoal", 3.9], ["Sabonete", "Produtos de higiene pessoal", 1.2], ["Papel higiénico", "Produtos de higiene pessoal", 4.6], ["Pasta de dentes", "Higiene oral", 2.1], ["Detergente da loiça", "Limpeza doméstica", 5.4], ["Esponjas", "Limpeza doméstica", 1.6], ["Amaciador", "Lavandaria", 3.8], ["Papel de cozinha", "Papel e descartáveis", 2.9], ["Fraldas", "Produtos para bebé", 7.9], ["Ração para gatos", "Produtos para animais", 6.5], ["Pilhas", "Bazar e utilidades domésticas", 4.5], ["Protetor solar", "Drogaria e cuidados pessoais", 9.9], ["Barras proteicas", "Produtos biológicos e dietéticos", 4.2]];
const DEMO=DEMOR.map(d=>[d[0],CI(d[1]),d[2]]);

function fillList(l){
 const now=new Date(),y=now.getFullYear(),m=now.getMonth(),day=now.getDate(),rnd=n=>Math.floor(Math.random()*n);
 let R=Math.round(((l.budget||0)-cost(l))*100),n=0;if(R<=0)return 0;
 const used=l.items.map(i=>norm(i.t)),pool=DEMO.filter(p=>!used.includes(norm(p[0])));
 const add=(t,c,p,qq)=>{const at=Math.min(new Date(y,m,1+rnd(day),8+rnd(12),rnd(60)).getTime(),Date.now()-rnd(3600000)),d=Math.random()<.5;
  l.items.push({id:at+Math.random(),t,c,d,dt:d?Math.min(at+rnd(6)*3600000,Date.now()):0,p,q:qq});n++;
  if(!S.hist.some(h=>norm(h)===norm(t)))S.hist.unshift(t)};
 while(R>=600&&pool.length){const [t,c,p]=pool.splice(rnd(pool.length),1)[0],cs=Math.round(p*100);
  let qq=1+rnd(p<2?6:p<6?3:2);if(cs*qq>R)qq=Math.floor(R/cs);if(qq<1)continue;
  add(t,c,cs/100,qq);R-=cs*qq}
 if(R>0)add("Produtos diversos",BZ,R/100,1);
 S.hist=S.hist.slice(0,60);return n}

const acct=(el,ns)=>{let c=0;el.classList.add("acct");const eu=n=>ns?eur(n).replace(/\u00a0\D*$/,""):eur(n);
 const f=()=>S.cfg.cur==="JPY"?1:100;
 const show=()=>{el.value=eu(c/f());const n=el.value.length;try{el.setSelectionRange(n,n)}catch(_){}};
 const ping=()=>el.dispatchEvent(new Event("input",{bubbles:true}));
 el.addEventListener("focus",()=>{c=Math.round(num(el.value)*f());show();setTimeout(show,0)});
 el.addEventListener("beforeinput",e=>{const t=e.inputType||"";e.preventDefault();
  if(t==="insertText"&&/^\d$/.test(e.data||"")){c=Math.min(c*10+ +e.data,99999999999)}
  else if(t.indexOf("delete")===0){c=Math.floor(c/10)}
  else if(t==="insertFromPaste"){const x=e.dataTransfer?e.dataTransfer.getData("text"):"";c=Math.round(num(x)*f())}
  else return;
  show();ping()});
 el.addEventListener("blur",()=>{el.value=c?eur(c/f()):""});
 el.addEventListener("select",()=>show());
 document.addEventListener("selectionchange",()=>{if(document.activeElement===el){const n=el.value.length;if(el.selectionStart!==n||el.selectionEnd!==n){try{el.setSelectionRange(n,n)}catch(_){}}}})};
const money=(el,f=eur)=>{el.addEventListener("focus",()=>{const v=num(el.value);el.value=v?String(v).replace(".",","):"";setTimeout(()=>{try{el.select()}catch(_){}},0)});el.addEventListener("blur",()=>{const v=num(el.value);el.value=v?f(v):""})};
money($("ip"));acct($("pp"),1);acct($("db"));
$("mbd4").addEventListener("focus",()=>{if(!S.cfg.budget)$("mbd4").value=""});
acct($("mbd4"));
$("mbd4").addEventListener("input",()=>{S.cfg.budget=num($("mbd4").value);save();rStats();rChart()});
$("mbd4").addEventListener("blur",()=>{rStats();rChart()});

function fitLists(){const v=$("v-lists");document.documentElement.style.overflow="";if(v.hidden)return;const a=$("all"),hb=v.querySelector(".hb");
 a.style.transform="";a.style.width="";a.style.marginBottom="";hb.style.minHeight="";
 const fit=S.lists.length<=3;v.classList.toggle("fit",fit);if(!fit)return;document.documentElement.style.overflow="hidden";
 const lim=$("tb").getBoundingClientRect().top-10;
 const ap=z=>{a.style.transformOrigin="top left";a.style.transform=z<1?"scale("+z+")":"";a.style.width=(100/z)+"%";a.style.marginBottom="0px";const nat=a.offsetHeight;a.style.marginBottom=(-nat*(1-z))+"px";return a.getBoundingClientRect().bottom<=lim};
 if(!ap(1)){let lo=.5,hi=1;ap(lo);for(let i=0;i<8;i++){const m=(lo+hi)/2;if(ap(m))lo=m;else hi=m}ap(lo)}
}
function fitHome(){const v=$("v-home");if(v.hidden)return;const D=document.documentElement,mc=v.querySelector(".mcard");let z=1.6;
 v.style.marginBottom="";v.style.setProperty("--bwh","162px");v.style.zoom=z;
 while(z>0.7&&D.scrollHeight>window.innerHeight+1){z=Math.round((z-0.05)*100)/100;v.style.zoom=z}
 /* o gráfico ocupa o espaço livre até à barra de menu */
 const tb=$("tb"),sb=Math.max(0,(window.innerHeight-tb.offsetTop-tb.offsetHeight-6)/.8),free=tb.offsetTop-26-sb*.2-(mc.getBoundingClientRect().bottom+window.scrollY);
 v.style.setProperty("--bwh",Math.max(110,Math.min(420,Math.floor(162+free/z)))+"px");
 const ov=D.scrollHeight-window.innerHeight;if(ov>0)v.style.marginBottom=-Math.ceil(ov/z)+"px"}
function fitSet(){const v=$("v-set");if(v.hidden)return;const ks=[...v.children].filter(e=>!e.classList.contains("hb")),zz=z=>ks.forEach(e=>e.style.zoom=z),lim=()=>$("tb").getBoundingClientRect().top-10,ovf=()=>Math.max(document.documentElement.scrollHeight-window.innerHeight-1,ks[ks.length-1].getBoundingClientRect().bottom-lim());
 zz(1);let z=1;while(z>.4&&ovf()>0){z=Math.round((z-.02)*100)/100;zz(z)}
 document.documentElement.style.overflow=ovf()<=0?"hidden":""}
function fitDet(){const v=$("v-det");if(v.hidden||v.classList.contains("items"))return;const f=$("fixdet");f.style.zoom=1;
 const hf=f.getBoundingClientRect().height,avail=v.getBoundingClientRect().height-8-($("ih").offsetHeight+14);
 f.style.zoom=Math.round(Math.max(.6,Math.min(1,avail/hf))*100)/100}
try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("portrait").catch(()=>{})}catch(e){}
["gesturestart","gesturechange","gestureend"].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false}));
document.addEventListener("touchmove",e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
document.addEventListener("wheel",e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
const capOK=x=>x&&x.tagName==="INPUT"&&(x.type==="text"||x.type==="search")&&!x.readOnly&&x.id!=="sci"&&x.id!=="ccu"&&!x.classList.contains("acct")&&!/decimal|numeric|tel/.test(x.inputMode||"");
const capF=x=>{const v=x.value,m=v.match(/^(\s*)(\p{Ll})/u);if(!m)return;const s=x.selectionStart,e=x.selectionEnd,i=m[1].length;x.value=v.slice(0,i)+m[2].toLocaleUpperCase("pt-PT")+v.slice(i+1);try{x.setSelectionRange(s,e)}catch(_){}};
document.querySelectorAll("input").forEach(x=>{if(capOK(x))x.setAttribute("autocapitalize","sentences")});
document.addEventListener("input",e=>{if(capOK(e.target))capF(e.target)},true);
let sy0=0;
addEventListener("scroll",()=>{const y=Math.max(0,scrollY),tb=$("tb"),d=y-sy0;
 const bot=y+innerHeight>=document.documentElement.scrollHeight-6;
 if(y<40||d<-6||bot)tb.classList.remove("tbh");else if(d>8&&y>80&&document.documentElement.scrollHeight>innerHeight+40&&!document.querySelector("dialog[open]"))tb.classList.add("tbh");
 if(Math.abs(d)>6||y<40)sy0=y},{passive:true});
const refit=()=>{try{fitHome();fitDet();fitLists();fitSet()}catch(e){}};
addEventListener("resize",refit);addEventListener("orientationchange",()=>setTimeout(refit,250));addEventListener("pageshow",()=>{refit();setTimeout(refit,300)});addEventListener("load",()=>{refit();[150,500,1200,2500].forEach(d=>setTimeout(refit,d))});
document.addEventListener("visibilitychange",()=>{if(!document.hidden){refit();setTimeout(refit,300)}});
if(window.visualViewport)visualViewport.addEventListener("resize",refit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(refit);
if(window.ResizeObserver){let lh=0;new ResizeObserver(()=>{if(innerHeight!==lh){lh=innerHeight;refit()}}).observe(document.documentElement)}
const inF=e=>{const t=e.target&&e.target.nodeType===3?e.target.parentNode:e.target;return t&&t.closest&&t.closest("input,textarea")};
document.addEventListener("contextmenu",e=>{if(!inF(e)||(e.target.classList&&e.target.classList.contains("acct")))e.preventDefault()});
document.addEventListener("selectstart",e=>{if(!inF(e))e.preventDefault()});
const per=()=>{const n=new Date();return[new Date(n.getFullYear(),n.getMonth(),1).getTime(),new Date(n.getFullYear(),n.getMonth()+1,0,23,59,59).getTime(),false]};
const fdt=t=>t.split("-").reverse().join("/");
const bud=()=>S.cfg.budget||0;
const DEFC="#2f7de1";
const hsl2hex=(h,s,l)=>{h=((h%360)+360)%360;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12,c=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(255*c).toString(16).padStart(2,"0")};return"#"+f(0)+f(8)+f(4)};
const hex2hsl=x=>{const r=parseInt(x.slice(1,3),16)/255,g=parseInt(x.slice(3,5),16)/255,b=parseInt(x.slice(5,7),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,s,l]};
const applyColor=()=>{const st=document.documentElement.style,c=(S.cfg.color||DEFC).toLowerCase(),V=["--bg","--surf-s","--card-s","--ink","--mute","--line","--g","--g1","--g2","--gs"],sc=[...document.querySelectorAll("button.sc")];
 sc.forEach(b=>b.classList.toggle("on2",b.dataset.v.toLowerCase()===c));$("ccu").value=c;$("ccl").classList.toggle("on2",!sc.some(b=>b.dataset.v.toLowerCase()===c));
  const [h,s0]=hex2hsl(c),s=Math.max(.3,Math.min(.85,s0)),th=S.theme,pu=th==="pure",o=th==="light"?{"--bg":"#ffffff","--surf-s":hsl2hex(h,.15,.97),"--card-s":"#ffffff","--ink":hsl2hex(h,.25,.07),"--mute":hsl2hex(h,.07,.45),"--line":hsl2hex(h,.12,.90),"--g":hsl2hex(h,s,.40),"--g1":hsl2hex(h,s*.85,.59),"--g2":hsl2hex(h,s*.85,.47),"--gs":hsl2hex(h,s*.5,.92)}:{"--bg":pu?"#000000":hsl2hex(h,.20,.06),"--surf-s":hsl2hex(h,.18,pu?.06:.10),"--card-s":hsl2hex(h,.19,pu?.04:.08),"--ink":hsl2hex(h,.20,.94),"--mute":hsl2hex(h,.08,.58),"--line":hsl2hex(h,.17,pu?.12:.17),"--g":hsl2hex(h,s*.75,.58),"--g1":hsl2hex(h,s*.6,.40),"--g2":hsl2hex(h,s*.6,.32),"--gs":hsl2hex(h,.35,pu?.10:.14)};
 Object.keys(o).forEach(k=>st.setProperty(k,o[k]))};
const applyTr=()=>{const r=document.documentElement;r.style.setProperty("--pct",Math.max(8,S.cfg.tr)+"%");r.style.setProperty("--tv",S.cfg.tr/100)};

function openYr(){const cy=new Date().getFullYear(),set=new Set([cy-3,cy-2,cy-1,cy,cy+1]);
 S.lists.forEach(l=>l.items.forEach(i=>set.add(new Date(Math.floor(i.id)).getFullYear())));
 $("yrl").innerHTML=[...set].sort((a,b)=>b-a).map(y=>`<button class="rw2" data-a="setyr" data-v="${y}"><span class="rt2">${y}</span><span class="rv2">${y===S.yr?"✓":""}</span></button>`).join("");$("dyr").showModal()}
$("dyc").onclick=()=>$("dyr").close();
(()=>{const b=$("byr");let t=null,fired=false;
 const stop=()=>{clearTimeout(t);t=null};
 b.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"&&e.button>0)return;fired=false;stop();t=setTimeout(()=>{fired=true;if(navigator.vibrate)navigator.vibrate(15);openYr()},500)});
 ["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,stop));
 b.addEventListener("contextmenu",e=>e.preventDefault());
 b.addEventListener("click",e=>{if(fired){e.stopPropagation();e.preventDefault();fired=false}},true)})();
function openCur(){$("cul").innerHTML=CURS.map(c=>`<button class="rw2" data-a="setcur" data-v="${c[0]}"><span class="rt2">${c[1]}</span><span class="rv2">${c[0]===S.cfg.cur?"✓":""}</span></button>`).join("");$("dcu").showModal()}
$("dcc").onclick=()=>$("dcu").close();
function ask(msg,ok,danger){return new Promise(res=>{const d=$("dq");$("dqm").textContent=msg;$("dqy").textContent=ok||"Confirmar";$("dqy").className="fillb"+(danger?" dng":"");
 $("dqn").onclick=()=>{d.close();res(false)};$("dqy").onclick=()=>{d.close();res(true)};d.addEventListener("close",()=>res(false),{once:true});d.showModal()})}
const permMsg=()=>{ask("Esta lista de exemplo é permanente e não pode ser apagada nem arquivada.","OK")};
const delList=id=>{const l=S.lists.find(x=>x.id===id);if(!l){render();return}if(l.perm){render();permMsg();return}
 ask("Apagar a lista “"+l.name+"”? Esta ação não pode ser desfeita.","Apagar",true).then(y=>{if(y)S.lists=S.lists.filter(x=>x.id!==id);render()})};
const dupList=id=>{const l=S.lists.find(x=>x.id===id);if(!l)return;const t=Date.now(),c=JSON.parse(JSON.stringify(l));
 delete c.perm;delete c.arch;delete c.archAt;delete c.rem;delete c.remDone;delete c.nb;
 c.id=t;c.created=t;c.name=l.name+" (cópia)";c.items=l.items.map((i,k)=>{const n=Object.assign({},i);n.id=t+k+1;n.d=false;delete n.dt;return n});
 S.lists.splice(S.lists.indexOf(l)+1,0,c);render();ntToast("Lista duplicada",c.name)};
const arcList=id=>{const l=S.lists.find(x=>x.id===id);if(l&&l.perm){render();permMsg();return}if(l){l.arch=!l.arch;if(l.arch)l.archAt=Date.now()}render()};
const slw=(l)=>`<div class="sw sl${l.arch?" arc":""}"><span class="bgd bg-d">Apagar</span><span class="bgd bg-a">${l.arch?"Restaurar":"Arquivar"}</span><span class="bgd bg-c">Duplicar</span>${card(l)}</div>`;
function rLists(){rStats();const act=S.lists.filter(l=>!l.arch),arc=S.lists.filter(l=>l.arch);
 $("all").innerHTML=(act.length?act.map(slw).join(""):emptyL)+(arc.length?`<h2 class="sec">Arquivadas <span class="chip">${arc.length}</span></h2>`+arc.map(slw).join(""):"")}
const lp=k=>{let r=0,t=0;S.lists.forEach(l=>l.items.forEach(i=>{if(i.p&&norm(i.t)===k&&i.id>t){t=i.id;r=i.p}}));return r};
const STORES=["Continente","Mercadona","Pingo Doce","Lidl","Froiz","Auchan","El Corte Inglés","Aldi"];
function fillSt(sel){sel.innerHTML='<option value="">Nenhum</option>'+STORES.map(x=>`<option>${x}</option>`).join("")}
["ds","ps"].forEach(i=>fillSt($(i)));
$("pc").innerHTML='<option value="">Automática</option>'+CATS.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join("");
const UNI=["Kg","Grama","Litro","Mililitro","Pacote","Peça","Pack","Caixa","Garrafa","Garrafão","Lata","Dúzia","Unidade","Embalagem","Metro","Rolo"];
const uOpts=z=>`<option value="">${z}</option>`+UNI.map(u=>`<option>${u}</option>`).join("");
$("pu").innerHTML=uOpts("Nenhuma");$("iu").innerHTML=uOpts("Sem unidade");
function vpu(){const v=$("pu").value;$("vpu").textContent=v||"Unidade";$("vpu").classList.toggle("ph",!v)}
$("pu").addEventListener("change",vpu);
let Dq=0;
const draftTotal=()=>Math.round(num($("pp").value)*(Dq||1)*100)/100;
function ptot(){const t=draftTotal();$("ptot").hidden=!(t>0);$("ptot").textContent="Total do produto: "+eur(t)}
function setQ(n){Dq=Math.max(0,Math.min(99,Math.round(n*2)/2));$("pqv").textContent=fq1(Dq);rStats();ptot()}
function vpc(){const v=$("pc").value;$("vpc").textContent=v===""?"Categoria":CATS[+v][0];$("vpc").classList.toggle("ph",v==="")}
function vps(){const v=$("ps").value;$("vps").textContent=v||"Supermercado";$("vps").classList.toggle("ph",!v)}
function clearDraft(){$("pn").value="";$("pp").value="";$("pm").value="";Dq=0;$("pqv").textContent=fq1(0);$("pc").value="";vpc();$("pu").value="";vpu();$("po").value="";$("ps").value="";vps();$("sg").hidden=true;rStats();ptot()}
function showSg(force){const L=cur();if(!L)return;if(L.sugg===false){$("sg").hidden=true;return}
 const t=norm($("pn").value.trim()),open=L.items.filter(i=>!i.d).map(i=>norm(i.t));
 const r=S.hist.filter(h=>!open.includes(norm(h))&&(!t||norm(h).includes(t))).slice(0,10);
 $("sg").innerHTML=r.map(h=>`<button data-a="sg" data-v="${esc(h)}">${esc(h)}</button>`).join("");
 $("sg").hidden=!(r.length&&(force||t))}
function pushSg(v){const L=cur();if(!L)return;const sel=$("pc").value;
 L.items.push({id:Date.now()+Math.random(),t:v,c:sel===""?cat0(v,L):+sel,d:false,p:num($("pp").value)||lp(norm(v)),q:Dq,m:$("pm").value.trim()});clearDraft()}
let pEd=null;
function editP(i){pEd=i;clearDraft();$("pn").value=i.t;$("pm").value=i.m||"";$("po").value=i.o||"";$("pp").value=i.p?eur(i.p):"";$("pu").value=i.u||"";vpu();if(i.s&&![...$("ps").options].some(o=>o.value===i.s)){const o=document.createElement("option");o.textContent=o.value=i.s;$("ps").appendChild(o)}$("ps").value=i.s||"";vps();Dq=i.q==null?1:i.q;$("pqv").textContent=fq1(Dq);$("pc").value=i.c==null?"":String(i.c);vpc();ptot();
 $("ptt").textContent="Editar produto";$("pts").textContent="Altera os dados do produto";$("pbt").textContent="Guardar";$("v-det").classList.add("padd")}
function pReset(){if(pEd){pEd=null;clearDraft()}$("ptt").textContent="Adicionar produto";$("pts").textContent="Nome, preço e categoria";$("pbt").textContent="Adicionar produto"}
function add(){const v=$("pn").value.trim(),L=cur();if(!v||!L){$("pn").focus();return}
 const sel=$("pc").value;
 if(pEd){const i=pEd;i.t=v;i.m=$("pm").value.trim();i.o=$("po").value.trim();i.u=$("pu").value;i.s=$("ps").value;i.p=num($("pp").value);i.q=Dq;i.c=sel===""?cat0(v,L):+sel;
  if(!S.hist.some(h=>norm(h)===norm(v)))S.hist=[v,...S.hist].slice(0,60);
  padd(false);render();return}
 L.items.push({id:Date.now()+Math.random(),t:v,c:sel===""?cat0(v,L):+sel,d:false,p:num($("pp").value),q:Dq,m:$("pm").value.trim(),u:$("pu").value,s:$("ps").value,o:$("po").value.trim()});
 if(!S.hist.some(h=>norm(h)===norm(v)))S.hist=[v,...S.hist].slice(0,60);
 clearDraft();render();$("pn").focus()}
$("rtr").addEventListener("input",e=>{S.cfg.tr=+e.target.value;applyTr();save()});
$("ccu").addEventListener("input",e=>{S.cfg.color=e.target.value;applyColor();save()});
$("pqm").onclick=()=>setQ(Dq-.5);$("pqp").onclick=()=>setQ(Dq+.5);
$("pp").addEventListener("input",()=>{rStats();ptot()});
$("pc").addEventListener("change",vpc);
$("ps").addEventListener("change",vps);
$("pn").addEventListener("input",()=>showSg(false));
$("pn").addEventListener("focus",()=>showSg(true));
document.addEventListener("pointerdown",e=>{if(e.target.closest("#sg,#pn,#abar"))return;$("sg").hidden=true},true);
document.addEventListener("focusin",e=>{const x=e.target;if(x.id!=="pn"&&!x.closest("#sg"))$("sg").hidden=true});
["pn","pp","pm","po"].forEach(i=>$(i).addEventListener("keydown",e=>{if(e.key==="Enter")add()}));
$("pad").onclick=add;$("pxk").onclick=()=>{if(!$("pn").value.trim()){$("pn").focus();return}add();padd(false);$("pn").blur()};
const padd=o=>{$("v-det").classList.toggle("padd",!!o);if(!o){$("sg").hidden=true;pReset();if(typeof pdKill==="function")pdKill()}};
$("pbk").addEventListener("click",()=>padd(false));
