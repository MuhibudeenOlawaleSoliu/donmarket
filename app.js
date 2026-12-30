const PHONE="2348163372675",P=[{"n": "SABR black & white Arabic watch", "c": "Arabic dial", "i": "images/sabr-black-white-arabic-watch.jpg"}, {"n": "SABR orange Arabic watch", "c": "Arabic dial", "i": "images/sabr-orange-arabic-watch.jpg"}, {"n": "Navy strap Arabic quartz watch", "c": "Arabic dial", "i": "images/navy-strap-arabic-quartz-watch.jpg"}, {"n": "White Arabic dial watch", "c": "Arabic dial", "i": "images/white-arabic-dial-watch.jpg"}, {"n": "Poedagar teal day-date watch", "c": "Classic", "i": "images/poedagar-teal-day-date-watch.jpg"}, {"n": "Geneva black watch, red markers", "c": "Classic", "i": "images/geneva-black-watch-red-markers.jpg"}, {"n": "All-black steel-style watch", "c": "Classic", "i": "images/all-black-steel-style-watch.jpg"}, {"n": "Rose-brown square dial watch", "c": "Classic", "i": "images/rose-brown-square-dial-watch.jpg"}, {"n": "Gemius Army black watch", "c": "Sport", "i": "images/gemius-army-black-watch.jpg"}, {"n": "Gemius navy watch", "c": "Sport", "i": "images/gemius-navy-watch.jpg"}, {"n": "Rinnandy blue chronograph-style watch", "c": "Sport", "i": "images/rinnandy-blue-chronograph-style-watch.jpg"}, {"n": "Ouki clear and white watch", "c": "Sport", "i": "images/ouki-clear-and-white-watch.jpg"}, {"n": "QiQi-Jinrui smart watch", "c": "Smart", "i": "images/qiqi-jinrui-smart-watch.jpg"}, {"n": "Black rectangle sunglasses", "c": "Sunglasses", "i": "images/black-rectangle-sunglasses.jpg"}, {"n": "Perfumes", "c": "Perfumes", "e": "\ud83e\uddf4"}, {"n": "Wrist beads", "c": "Beads", "e": "\ud83d\udcff"}, {"n": "Waist beads", "c": "Beads", "e": "\ud83d\udcff"}];
const $=id=>document.getElementById(id);
// EDIT YOUR PRICES HERE (naira)
const PRICES={
"SABR black & white Arabic watch":12000,
"SABR orange Arabic watch":12000,
"Navy strap Arabic quartz watch":10000,
"White Arabic dial watch":11000,
"Poedagar teal day-date watch":18000,
"Geneva black watch, red markers":13000,
"All-black steel-style watch":12000,
"Rose-brown square dial watch":14000,
"Gemius Army black watch":9000,
"Gemius navy watch":9000,
"Rinnandy blue chronograph-style watch":13000,
"Ouki clear and white watch":11000,
"QiQi-Jinrui smart watch":25000,
"Black rectangle sunglasses":5000,
"Perfumes":8000,
"Wrist beads":2500,
"Waist beads":4000};
P.forEach(p=>p.p=PRICES[p.n]||0);
const money=n=>"₦"+n.toLocaleString("en-NG");
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const save=()=>{try{localStorage.setItem("dm-cart",JSON.stringify(cart));localStorage.setItem("dm-fav",JSON.stringify(fav))}catch(e){}window.cloud?.()};
let cart=load("dm-cart"),fav=load("dm-fav"),cat="All",timer;
const pic=p=>p.i?`<img src="${p.i}" alt="${p.n}" loading="lazy">`:`<span style="font-size:5rem">${p.e}</span>`;
function draw(){
const q=$("q").value.trim().toLowerCase();
$("filters").innerHTML=["All",...new Set(P.filter(p=>!p.h).map(p=>p.c))].map(c=>`<button data-c="${c}" aria-pressed="${c===cat}">${c}</button>`).join("");
$("grid").innerHTML=P.map((p,i)=>(cat==="All"||p.c===cat||(cat==="Favourites"&&fav[i]))&&!p.h&&(p.n+" "+p.c+" "+(p.s||"")).toLowerCase().includes(q)?`<div class="item"><button class="fav" data-fav="${i}" aria-label="Favourite ${p.n}" aria-pressed="${!!fav[i]}">${fav[i]?"❤️":"🤍"}</button><button class="pic" data-view="${i}">${pic(p.cover?{...p,i:p.cover}:p)}</button><span>${p.t||p.n}</span><strong>${money(p.p)}</strong>${p.g===undefined?`<button data-add="${i}">Add to cart</button>`:`<button data-view="${i}">Choose design</button>`}</div>`:"").join("")||"<p>Nothing here yet. Try another search or choose All.</p>";
favDraw();cartDraw()}
function favDraw(){const f=P.map((p,i)=>i).filter(i=>fav[i]&&P[i]&&!P[i].x);$("favn").textContent=f.length;$("addall").hidden=!f.length;
$("favlist").innerHTML=f.map(i=>`<div class="row">${P[i].i?`<img src="${P[i].i}" alt="">`:P[i].e}<span>${P[i].n}<br><strong>${money(P[i].p)}</strong></span><button data-add="${i}">Add to cart</button><button data-fav="${i}" aria-label="Remove ${P[i].n} from favourites">✕</button></div>`).join("")||"<p>No favourites yet. Tap 🤍 on anything you like.</p>"}
function party(el,e){const r=el.getBoundingClientRect();for(let k=0;k<12;k++){const s=document.createElement("span");s.className="bit";s.textContent=e[k%e.length];s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top}px;--x:${Math.random()*200-100}px;--y:${Math.random()*-160-20}px`;(document.querySelector("dialog[open]")||document.body).append(s);setTimeout(()=>s.remove(),900)}}
function cartDraw(){
const l=Object.entries(cart).filter(([i])=>P[i]&&!P[i].x),count=l.reduce((s,[,n])=>s+n,0);
$("lines").innerHTML=l.map(([i,n])=>`<div class="row"><span>${P[i].n}<br><strong>${money(P[i].p*n)}</strong></span><span style="white-space:nowrap"><button data-less="${i}" aria-label="Remove one">−</button> ${n} <button data-add="${i}" aria-label="Add one">+</button></span></div>`).join("")||"<p>Your cart is waiting 🛒 Go find something you love.</p>";
const total=l.reduce((s,[i,n])=>s+P[i].p*n,0),off=count&&window.rewards?.length?Math.round(total*.08):0;
if(count)$("lines").innerHTML+=`<div class="row" style="font-size:1.4rem"><strong>Total</strong><strong>${money(total-off)}</strong></div>${off?`<p class="off">🎁 8% invite reward: you save ${money(off)}</p>`:""}<p>${count>2?"🔥 Great picks! You're on a roll.":"✨ Nice choice!"}</p>`;
$("open").textContent=`Cart (${count})`;
const text=`Hello Don Market, I want to order:\n${l.map(([i,n])=>n+" x "+P[i].n+" ("+money(P[i].p*n)+")").join("\n")}${off?`\nSubtotal: ${money(total)}\nInvite reward 8% off: -${money(off)} (code ${window.rewards[0].slice(0,6)})`:""}\nTotal: ${money(total-off)}\nName: ${$("name").value}${$("addr").value?"\nDelivery: "+$("addr").value:""}`;
if(count)$("send").href=`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;else $("send").removeAttribute("href");save()}
function toast(t){$("toast").textContent=t;$("toast").classList.add("on");clearTimeout(timer);timer=setTimeout(()=>$("toast").classList.remove("on"),1600)}
function show(i){const p=P[i];$("view").innerHTML=`${pic(p)}<h2>${p.n}</h2><h2>${money(p.p)}</h2><p><button data-add="${i}">Add to cart</button> <button class="sun" data-close="1">Close</button></p>`;$("view").showModal()}
document.addEventListener("click",e=>{const t=e.target.closest("button,a");if(!t)return;const d=t.dataset;
if(d.c){cat=d.c;draw()}
if(d.fav){fav[d.fav]=!fav[d.fav];if(fav[d.fav]){party(t,["❤️","💛","💚"]);toast("Saved to favourites")}draw()}
if(t.id==="gofav")$("favs").showModal();
if(d.shut)t.closest("dialog").close();
if(t.id==="addall"){P.forEach((p,i)=>{if(fav[i]&&!cart[i])cart[i]=1});party(t,["🎉","✨"]);cartDraw();toast("Favourites are in your cart")}
if(d.view)show(d.view);
if(d.close)$("view").close();
if(d.add){party(t,["🎉","✨","🛍️"]);cart[d.add]=(cart[d.add]||0)+1;cartDraw();if($("view").open)$("view").close();toast("Added to cart")}
if(d.less){if(--cart[d.less]<1)delete cart[d.less];cartDraw()}
if(t.id==="surprise"){const all=P.map((p,i)=>i).filter(i=>P[i].i&&!P[i].h);let k=0;t.disabled=true;const spin=setInterval(()=>{const i=all[Math.random()*all.length|0];$("slide").src=P[i].i;if(++k>12){clearInterval(spin);t.disabled=false;show(i);party($("view"),["🎉","🎁"])}},100)}
if(t.id==="open")$("cart").showModal();
if(t.id==="send"&&t.href)party(t,["🎉","🥳","✨"]);
if(t.id==="send")$("msg").textContent=t.href?"":"Add an item before ordering."});
document.addEventListener("click",e=>{if(e.target.tagName==="DIALOG")e.target.close()});
document.addEventListener("input",e=>e.target.id==="q"?draw():cartDraw());
$("chat").href=`https://wa.me/${PHONE}?text=Hello%20Don%20Market`;
let s=0;const next=()=>{const S=P.filter(p=>p.i&&!p.h);$("slide").src=S[s++%S.length].i};next();
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)setInterval(next,3000);
draw();
