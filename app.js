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
S.hist=S.hist||[];S.theme=S.theme||"auto";S.view=S.view||"home";S.open=null;S.rp=S.rp||"r";S.yr=new Date().getFullYear();S.mb=S.mb||{};S.cfg=Object.assign({blur:true,autocat:true,sugg:true,store:"",budget:0,start:"",end:"",cur:"EUR",tr:25},S.cfg||{});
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
const q=i=>i.q||1;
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
const card=l=>`<button class="lc" data-a="open" data-id="${l.id}"><span class="top"><span class="ico">🛒</span><span class="nm"><span class="n">${esc(l.name)}</span>${l.store?`<span class="tag">${esc(l.store)}</span>`:""}</span><span class="on">${l.arch?"Arquivada":done(l)?"Concluída":"Ativa"}</span></span><span class="nums"><span><small>Orçamento</small><b>${l.budget?eur(l.budget):"—"}</b></span><span><small>Utilizado</small><b>${eur(cost(l))}</b></span></span></button>`;
const emptyL=`<div class="empty"><b>Ainda não tens listas</b>Cria a primeira com o botão verde.</div>`;
const row=i=>`<div class="sw"><span class="bgd bg-r">${i.d?"↺ Por comprar":"✓ Comprado"}</span><span class="bgd bg-l">Eliminar</span><div class="it${i.d?" d":""}" data-id="${i.id}"><button class="ck" data-a="tg" data-id="${i.id}" aria-label="${i.d?"Voltar à lista":"Marcar como comprado"}">${i.d?"✓":""}</button><span class="t">${esc(i.t)}${i.m?`<span class="mk"> · ${esc(i.m)}</span>`:""}<button class="pc" data-a="pe" data-id="${i.id}" aria-label="Alterar preço">${i.p?eur(i.p*q(i)):"+ €"}</button></span><span class="qs"><button data-a="qm" data-id="${i.id}" aria-label="Menos uma unidade">−</button><b>${q(i)}</b><button data-a="qp" data-id="${i.id}" aria-label="Mais uma unidade">+</button></span></div></div>`;
const rowI=i=>`<div class="sw lr"><span class="bgd bg-r">${i.d?"↺ Por comprar":"✓ Comprado"}</span><span class="bgd bg-l">Eliminar</span><div class="it${i.d?" d":""}" data-id="${i.id}"><button class="ck" data-a="tg" data-id="${i.id}" aria-label="${i.d?"Voltar à lista":"Marcar como comprado"}">${i.d?"✓":""}</button><span class="t">${esc(i.t)}${i.m?`<span class="mk"> · ${esc(i.m)}</span>`:""}${q(i)>1?`<span class="mk"> ×${q(i)}</span>`:""}<button class="pc" data-a="pe" data-id="${i.id}" aria-label="Alterar preço">${i.p?eur(i.p*q(i)):"+ €"}</button></span><button class="dots" data-a="ei" data-id="${i.id}" aria-label="Mais opções"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button></div></div>`;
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
function rRes(){
 const y=S.yr;$("hrs").textContent="Gastos em "+y;
 const M=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
 const MF=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
 const tot=Array(12).fill(0),cnt=Array(12).fill(0),cat=M.map(()=>Array(CATS.length).fill(0));
 const buy=Array(12).fill(0),ct=Array(CATS.length).fill(0);let n=0,nv=0;
 S.lists.forEach(l=>l.items.forEach(i=>{const d=new Date(Math.floor(i.id));if(d.getFullYear()!==y)return;
  const m=d.getMonth(),v=(i.p||0)*q(i);n++;if(!i.p)nv++;tot[m]+=v;cnt[m]++;cat[m][i.c]+=v;ct[i.c]++}));
 S.lists.forEach(l=>l.items.forEach(i=>{if(!i.d)return;const d=new Date(Math.floor(i.dt||i.id));if(d.getFullYear()===y)buy[d.getMonth()]+=(i.p||0)*q(i)}));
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
  l.items.forEach(i=>{const d=new Date(Math.floor(i.id));if(d.getFullYear()===y)tot[d.getMonth()]+=(i.p||0)*q(i)})});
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
 const sv=L.store||"";
 if(sv&&![...$("ps").options].some(o=>o.value===sv)){const o=document.createElement("option");o.textContent=o.value=sv;$("ps").appendChild(o)}
 $("ps").value=sv;vps();vpc();
 $("psy").textContent=SYM[S.cfg.cur]||"€";$("pp").placeholder=eur(0);
 $("mk").innerHTML=[...new Set(S.lists.flatMap(l=>l.items.map(i=>i.m)).filter(Boolean))].map(m=>`<option value="${esc(m)}">`).join("");
 $("sg").hidden=true;
 rStats();ptot();
 const tot=L.items.length;
 $("lcnt").textContent=tot;$("iht").textContent=L.name;$("ihc").textContent=tot;
 let h="";
 const open=L.items.filter(i=>!i.d),d=L.items.filter(i=>i.d);
 if(itm){
  CATS.forEach((c,ci)=>{const g=open.filter(i=>i.c===ci);
   if(g.length)h+=`<div class="gt"><span>${c[0]}</span></div><div class="gcard">${g.map(rowI).join("")}</div>`});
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
 const L=cur(),v=L?"det":S.view;
 ["home","lists","res","set","det"].forEach(x=>$("v-"+x).hidden=x!==v);
 $("tb").hidden=false;
 document.querySelectorAll("#tb button").forEach(b=>b.classList.toggle("a",b.dataset.v===(v==="det"?"lists":v)));
 document.querySelectorAll(".tseg button").forEach(b=>b.classList.toggle("a",b.dataset.v===S.theme));
 $("rtr").value=S.cfg.tr;
 document.documentElement.dataset.blur="on";document.documentElement.dataset.theme=S.theme;applyTr();applyColor();
 if(v==="home")rHome();
 else if(v==="lists")rLists();
 else if(v==="res")rRes();
 else if(v==="det")rDet(L);
 if(v==="det")fitDet();
 if(v==="home")fitHome();
 fitLists();fitSet();setIc();
 save()}
$("out").addEventListener("click",e=>{const g=e.target.closest("#cg");if(!g)return;S.cc=!S.cc;g.setAttribute("aria-expanded",S.cc);$("cb").classList.toggle("o",S.cc);save()});
let ed=null;
function openDlg(l){ed=l;
 $("dt").textContent=l?"Editar lista":"Nova lista";$("dsub").textContent=l?"Altera o nome, o orçamento ou o supermercado":"Nome, orçamento e supermercado";$("dsy").textContent=SYM[S.cfg.cur]||"€";
 $("dn").value=l?l.name:"";const sv=l?l.store:"";
 if(sv&&![...$("ds").options].some(o=>o.value===sv)){const o=document.createElement("option");o.textContent=o.value=sv;$("ds").appendChild(o)}
 $("ds").value=sv||"";vds();
 $("dac").checked=l?l.autocat!==false:true;$("dsg").checked=l?l.sugg!==false:true;
 $("db").value=l&&l.budget?eur(l.budget):"";
 $("dd").hidden=!l||!!l.perm;$("dfl").hidden=!l;$("dok").textContent=l?"Guardar":"Criar";
 dHint();$("dg").showModal()}
$("dok").onclick=()=>{
 const o={name:$("dn").value.trim()||"Compras",store:$("ds").value.trim(),budget:num($("db").value),autocat:$("dac").checked,sugg:$("dsg").checked};
 if(ed)Object.assign(ed,o);
 else{const l={id:Date.now(),items:[],created:Date.now(),...o};S.lists.unshift(l);S.open=l.id;S.mode="add"}
 $("dg").close();render()};
$("dc").onclick=()=>$("dg").close();
$("dx").onclick=()=>{$("dg").close();S.open=null;S.view="lists";render();scrollTo(0,0)};
function vds(){const v=$("ds").value;$("vds").textContent=v||"Supermercado";$("vds").classList.toggle("ph",!v)}
$("ds").addEventListener("change",vds);
$("dfl").onclick=()=>{if(!ed)return;const o={name:$("dn").value.trim()||ed.name,store:$("ds").value.trim(),budget:num($("db").value),autocat:$("dac").checked,sugg:$("dsg").checked};
 if(!o.budget){$("dh").textContent="Define primeiro o orçamento da lista.";$("dh").className="note over";return}
 Object.assign(ed,o);fillList(ed);$("dg").close();render()};
$("dd").onclick=()=>{const l=ed;ask("Apagar a lista “"+l.name+"”?","Apagar",true).then(y=>{if(y){S.lists=S.lists.filter(x=>x!==l);S.open=null;$("dg").close();render()}})};
let ei=null;
$("iq").innerHTML=Array.from({length:99},(_,i)=>`<option>${i+1}</option>`).join("");
$("ic").innerHTML=CATS.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join("");
function openItem(i){ei=i;$("in2").value=i.t;$("im").value=i.m||"";$("iq").value=q(i);$("ip").value=i.p?eur(i.p):"";$("ip").placeholder=eur(0);$("ic").value=i.c;$("ice").textContent=CATS[i.c][1];$("di").showModal()}
function closeItem(){$("di").close()}
$("di").addEventListener("close",()=>{ei=null});
$("ic").addEventListener("change",()=>{$("ice").textContent=CATS[+$("ic").value][1]});
$("in2").addEventListener("keydown",e=>{if(e.key==="Enter")$("iok").click()});
$("iok").onclick=()=>{const t=$("in2").value.trim();if(t)ei.t=t;ei.m=$("im").value.trim();ei.q=+$("iq").value;ei.p=num($("ip").value);ei.c=+$("ic").value;closeItem();render()};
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

const acct=el=>{let c=0;el.classList.add("acct");
 const f=()=>S.cfg.cur==="JPY"?1:100;
 const show=()=>{el.value=eur(c/f());const n=el.value.length;try{el.setSelectionRange(n,n)}catch(_){}};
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
money($("ip"));["pp","db"].forEach(i=>acct($(i)));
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
function fitHome(){const v=$("v-home");if(v.hidden)return;let z=1.6;v.style.zoom=z;
 while(z>0.7&&document.documentElement.scrollHeight>window.innerHeight+1){z=Math.round((z-0.05)*100)/100;v.style.zoom=z}}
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
addEventListener("resize",()=>{fitHome();fitDet();fitLists();fitSet()});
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
const arcList=id=>{const l=S.lists.find(x=>x.id===id);if(l&&l.perm){render();permMsg();return}if(l){l.arch=!l.arch;if(l.arch)l.archAt=Date.now()}render()};
const slw=(l)=>`<div class="sw sl${l.arch?" arc":""}"><span class="bgd bg-d">Apagar</span><span class="bgd bg-a">${l.arch?"Restaurar":"Arquivar"}</span>${card(l)}</div>`;
function rLists(){rStats();const act=S.lists.filter(l=>!l.arch),arc=S.lists.filter(l=>l.arch);
 $("all").innerHTML=(act.length?act.map(slw).join(""):emptyL)+(arc.length?`<h2 class="sec">Arquivadas <span class="chip">${arc.length}</span></h2>`+arc.map(slw).join(""):"")}
const lp=k=>{let r=0,t=0;S.lists.forEach(l=>l.items.forEach(i=>{if(i.p&&norm(i.t)===k&&i.id>t){t=i.id;r=i.p}}));return r};
const STORES=["Continente","Mercadona","Pingo Doce","Lidl","Froiz","Auchan","El Corte Inglés","Aldi"];
function fillSt(sel){sel.innerHTML='<option value="">Nenhum</option>'+STORES.map(x=>`<option>${x}</option>`).join("")}
["ds","ps"].forEach(i=>fillSt($(i)));
$("pc").innerHTML='<option value="">Automática</option>'+CATS.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join("");
let Dq=1;
const draftTotal=()=>Math.round(num($("pp").value)*Dq*100)/100;
function ptot(){const t=draftTotal();$("ptot").hidden=!(t>0);$("ptot").textContent="Total do produto: "+eur(t)}
function setQ(n){Dq=Math.max(1,Math.min(99,n));$("pqv").textContent=Dq;rStats();ptot()}
function vpc(){const v=$("pc").value;$("vpc").textContent=v===""?"Categoria":CATS[+v][0];$("vpc").classList.toggle("ph",v==="")}
function vps(){const v=$("ps").value;$("vps").textContent=v||"Supermercado";$("vps").classList.toggle("ph",!v)}
function clearDraft(){$("pn").value="";$("pp").value="";$("pm").value="";Dq=1;$("pqv").textContent=1;$("pc").value="";vpc();$("sg").hidden=true;rStats();ptot()}
function showSg(force){const L=cur();if(!L)return;if(L.sugg===false){$("sg").hidden=true;return}
 const t=norm($("pn").value.trim()),open=L.items.filter(i=>!i.d).map(i=>norm(i.t));
 const r=S.hist.filter(h=>!open.includes(norm(h))&&(!t||norm(h).includes(t))).slice(0,10);
 $("sg").innerHTML=r.map(h=>`<button data-a="sg" data-v="${esc(h)}">${esc(h)}</button>`).join("");
 $("sg").hidden=!(r.length&&(force||t))}
function pushSg(v){const L=cur();if(!L)return;const sel=$("pc").value;
 L.items.push({id:Date.now()+Math.random(),t:v,c:sel===""?cat0(v,L):+sel,d:false,p:num($("pp").value)||lp(norm(v)),q:Dq,m:$("pm").value.trim()});clearDraft()}
function add(){const v=$("pn").value.trim(),L=cur();if(!v||!L){$("pn").focus();return}
 const sel=$("pc").value;
 L.items.push({id:Date.now()+Math.random(),t:v,c:sel===""?cat0(v,L):+sel,d:false,p:num($("pp").value),q:Dq,m:$("pm").value.trim()});
 if(!S.hist.some(h=>norm(h)===norm(v)))S.hist=[v,...S.hist].slice(0,60);
 clearDraft();render();$("pn").focus()}
$("rtr").addEventListener("input",e=>{S.cfg.tr=+e.target.value;applyTr();save()});
$("ccu").addEventListener("input",e=>{S.cfg.color=e.target.value;applyColor();save()});
$("pqm").onclick=()=>setQ(Dq-1);$("pqp").onclick=()=>setQ(Dq+1);
$("pp").addEventListener("input",()=>{rStats();ptot()});
$("pc").addEventListener("change",vpc);
$("ps").addEventListener("change",()=>{const L=cur();if(!L)return;L.store=$("ps").value;render()});
$("pn").addEventListener("input",()=>showSg(false));
$("pn").addEventListener("focus",()=>showSg(true));
["pn","pp","pm"].forEach(i=>$(i).addEventListener("keydown",e=>{if(e.key==="Enter")add()}));
$("pad").onclick=add;$("pcl").onclick=clearDraft;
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
function closeVoice(){clearTimeout(vzW);try{if(vzR){vzUsed=true;vzR.abort()}}catch(e){}if($("dvz").open)$("dvz").close();render()}
$("vzi").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();const v=$("vzi").value.trim();if(v){vzAdd(v);$("vzi").value=""}}});
$("vzx").onclick=()=>{const v=$("vzi").value.trim();if(v)vzAdd(v);$("vzi").value="";closeVoice()};$("vzg").onclick=()=>{if(SRc)vzStart();else vzFall()};$("dvz").addEventListener("cancel",e=>{e.preventDefault();closeVoice()});
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-a]");if(!b)return;
 const a=b.dataset.a,id=+b.dataset.id,L=cur();let keep=false;
 if(a==="new")return openDlg(null);
 if(a==="scan")return openScan();
 if(a==="voice")return openVoice();
 if(a==="edit")return openDlg(L);
 if(a==="tab"){S.view=b.dataset.v;S.open=null}
 else if(a==="open"){S.open=id;S.mode="items";S.sw=false}
 else if(a==="addp"){S.mode="add"}
 else if(a==="bar"){BK=+b.dataset.k}
 else if(a==="col"){S.cfg.color=b.dataset.v}
 else if(a==="clrask"&&L){const n=L.items.filter(x=>x.d).length;ask("Remover os "+n+" produtos comprados desta lista?","Remover",true).then(y=>{if(y)L.items=L.items.filter(x=>!x.d);render()});return}
 else if(a==="back"){S.open=null;S.sw=false;S.view="lists"}
 else if(a==="sg"&&L){keep=!$("pn").value.trim();pushSg(b.dataset.v)}
 else if(a==="cur"){openCur();return}
 else if(a==="setyr"){S.yr=+b.dataset.v;S.rp="r";$("dyr").close()}
 else if(a==="setcur"){S.cfg.cur=b.dataset.v;$("dcu").close()}
 else if(a==="ex"){doExp(b.dataset.v);return}
 else if(a==="rp")S.rp=b.dataset.v;
 else if(a==="yr")S.yr+=+b.dataset.v;
 else if(a==="th")S.theme=b.dataset.v;
 else if(L){const i=L.items.find(x=>x.id===id);
  if(a==="tg"){if(i){i.d=!i.d;i.dt=i.d?Date.now():0}}
  else if(a==="rm")L.items=L.items.filter(x=>x.id!==id);
  else if(a==="qp"||a==="qm"){if(i)i.q=Math.min(99,Math.max(1,q(i)+(a==="qp"?1:-1)))}
  else if(a==="pe"||a==="ei"){if(i)openItem(i)}
  else if(a==="clr")L.items=L.items.filter(x=>!x.d)}
 render();
 if(keep)showSg(true);
 if(a==="tab"||a==="open"||a==="back")scrollTo(0,0)});
let g=null,sup=false;
const SWT=80;
$("out").addEventListener("pointerdown",e=>{
 const r=e.target.closest(".it");if(!r||(e.pointerType==="mouse"&&e.button>0))return;
 g={r,id:+r.dataset.id,x:e.clientX,y:e.clientY,dx:0,drag:false,lp:false};
 g.t=setTimeout(()=>{if(!g||g.drag)return;g.lp=true;sup=true;if(navigator.vibrate)navigator.vibrate(15);
  const L=cur(),i=L&&L.items.find(x=>x.id===g.id);if(i)openItem(i)},550)});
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
   if(dx>0){const i=L.items.find(x=>x.id===id);if(i){i.d=!i.d;i.dt=i.d?Date.now():0}}
   else L.items=L.items.filter(x=>x.id!==id);
   render()},180)}
 else{r.style.transform="";setTimeout(()=>{delete r.parentNode.dataset.dir},220)}};
$("out").addEventListener("pointerup",endG);
$("out").addEventListener("pointercancel",endG);
document.addEventListener("click",e=>{if(sup){e.stopPropagation();e.preventDefault()}},true);
$("out").addEventListener("contextmenu",e=>e.preventDefault());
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
 const lists=S.lists.map(l=>{const g=cost(l),b=l.budget||0;return `<section class="l"><div class="top"><div><div class="n">${esc(l.name)}</div>${l.store?`<div class="st">${esc(l.store)}</div>`:""}</div><span class="on">${stl(l)}</span></div><div class="nums"><div><small>Orçamento</small><b>${b?eur(b):"—"}</b></div><div><small>Gasto até agora</small><b>${eur(g)}</b></div><div><small>Disponível</small><b class="${b&&g>b?"neg":""}">${b?eur(b-g):"—"}</b></div></div>${grp(l).map(([ci,its])=>`<table><thead><tr><th>${esc(CATS[ci][1]+" "+CATS[ci][0])}</th><th class="r">Qtd</th><th class="r">Total</th><th>Estado</th></tr></thead><tbody>${its.map(i=>`<tr class="${i.d?"d":""}"><td>${esc(i.t)}${i.m?` <span style="color:#6B7770">· ${esc(i.m)}</span>`:""}</td><td class="r">${q(i)}</td><td class="r">${i.p?eur(i.p*q(i)):"—"}</td><td>${i.d?"Comprado":"Por comprar"}</td></tr>`).join("")}</tbody></table>`).join("")}</section>`}).join("")||"<p>Ainda não há listas.</p>";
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
    T(M+14,y,tr(i.t+(i.m?" · "+i.m:""),250,10),10,0,c);T(M+305,y,"x"+q(i),10,0,MUTE,"r");T(M+410,y,i.p?eur(i.p*q(i)):"-",10,0,c,"r");T(W0-M,y,i.d?"Comprado":"Por comprar",9,0,i.d?G:MUTE,"r");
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
  if(g.drag){g.dx=dx;g.r.style.transition="none";g.r.style.transform=`translateX(${dx}px)`;g.r.parentNode.dataset.dir=dx>0?"r":"l"}});
 const end=e=>{if(!g)return;const {r,dx,drag,id}=g;g=null;if(!drag)return;
  sup=true;setTimeout(()=>{sup=false},400);r.style.transition="transform .2s";
  if(e.type==="pointerup"&&Math.abs(dx)>T){r.style.transform=`translateX(${dx>0?"100%":"-100%"})`;setTimeout(()=>{dx>0?delList(id):arcList(id)},180)}
  else{r.style.transform="";setTimeout(()=>{delete r.parentNode.dataset.dir},220)}};
 root.addEventListener("pointerup",end);root.addEventListener("pointercancel",end)})();

render();
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
