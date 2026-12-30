// Search screen: history, suggestions, results, movable cart
(()=>{
const $=id=>document.getElementById(id),q=$("q"),B=document.body.classList;
const get=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v.slice(0,8)))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const tile=(i,label)=>`<button data-open="${i}"><i ${P[i].i?`style="background-image:url('${P[i].i}')"`:""}>${P[i].i?"":P[i].e}</i>${esc(label||P[i].n)}</button>`;
document.querySelector("body>header").insertAdjacentHTML("afterbegin",'<button id="back" aria-label="Back">‹</button>');
$("grid").insertAdjacentHTML("beforebegin",'<div id="sp"></div>');
document.body.insertAdjacentHTML("beforeend",'<button id="fab" aria-label="Cart">🛒<b></b></button>');
function count(){$("fab").querySelector("b").textContent=$("open").textContent.replace(/\D/g,"")}
function panel(mode){
B.add("searching");B.toggle("typing",mode!=="results");const sp=$("sp"),t=q.value.trim().toLowerCase();count();
if(mode==="results"){const cats=["All",...new Set(P.filter(p=>!p.h).map(p=>p.c))];
sp.innerHTML=`<div id="tools"><select id="sort" aria-label="Sort by"><option value="">Sort by</option><option value="1">Price: low to high</option><option value="-1">Price: high to low</option></select><select id="scat" aria-label="Category">${cats.map(c=>`<option ${c===cat?"selected":""}>${c}</option>`).join("")}</select></div>`;draw();return}
if(t){const words=[...new Set([...P.filter(p=>!p.h).map(p=>p.c),...P.filter(p=>!p.h).map(p=>p.t||p.n)])].filter(w=>w.toLowerCase().includes(t)).slice(0,9);
sp.innerHTML=`<div id="sug">${(words.length?words:[q.value]).map(w=>`<button data-q="${esc(w)}">🔍 ${esc(w)}</button>`).join("")}</div>`;return}
const r=get("dm-recent"),v=get("dm-viewed").filter(i=>P[i]);
sp.innerHTML=(r.length?`<h3>Recently searched <button data-clear="1" aria-label="Clear">🗑</button></h3><div class="strip">${r.map(w=>`<button data-q="${esc(w)}"><i>🔍</i>${esc(w)}</button>`).join("")}</div>`:"")+
`<h3>You may like</h3><div class="strip">${P.map((p,i)=>i).filter(i=>!P[i].h).sort(()=>Math.random()-.5).slice(0,8).map(i=>tile(i)).join("")}</div>`+
(v.length?`<h3>Browsing history</h3><div class="strip">${v.map(i=>tile(i)).join("")}</div>`:"")}
function run(text){q.value=text;cat="All";if(text.trim())put("dm-recent",[text,...get("dm-recent").filter(x=>x!==text)]);q.blur();panel("results")}
function close(){B.remove("searching","typing");q.value="";cat="All";q.blur();draw()}
q.addEventListener("focus",()=>panel());
q.addEventListener("input",()=>panel());
q.addEventListener("keydown",e=>{if(e.key==="Enter")run(q.value)});
$("sp").addEventListener("change",e=>{if(e.target.id==="scat"){cat=e.target.value;draw()}else sort()});
function sort(){const d=+($("sort")?.value||0);[...$("grid").children].forEach(el=>{const i=el.querySelector("[data-view]")?.dataset.view;el.style.order=d&&i?d*P[i].p:0})}
new MutationObserver(sort).observe($("grid"),{childList:true});
new MutationObserver(count).observe($("open"),{childList:true});
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
if(d.view||d.open){const i=+(d.view||d.open);put("dm-viewed",[i,...get("dm-viewed").filter(x=>x!==i)])}
if(d.open)show(+d.open);
if(d.q)run(d.q);
if(d.clear){put("dm-recent",[]);panel()}
if(b.id==="back"||b.id==="out")close()});
const f=$("fab");let s,moved;
f.addEventListener("pointerdown",e=>{const r=f.getBoundingClientRect();s={x:e.clientX,y:e.clientY,l:r.left,t:r.top};moved=false;f.setPointerCapture(e.pointerId)});
f.addEventListener("pointermove",e=>{if(!s)return;const x=e.clientX-s.x,y=e.clientY-s.y;if(Math.hypot(x,y)<6&&!moved)return;moved=true;
const clamp=(n,max)=>Math.max(8,Math.min(n,max-80));f.style.left=clamp(s.l+x,innerWidth)+"px";f.style.top=clamp(s.t+y,innerHeight)+"px";f.style.right=f.style.bottom="auto"});
f.addEventListener("pointerup",()=>s=null);f.addEventListener("pointercancel",()=>s=null);
f.addEventListener("click",()=>{if(!moved)$("cart").showModal()});
addEventListener("resize",()=>f.removeAttribute("style"));
})();
// Alternatives for empty searches, cart total bubble, delivery address
(()=>{
const $=id=>document.getElementById(id),grid=$("grid");
grid.insertAdjacentHTML("afterend",'<div id="alts"></div>');
function alts(){const box=$("alts");if(!document.body.classList.contains("searching")||grid.querySelector(".item")){box.innerHTML="";return}
const t=$("q").value.toLowerCase();
const score=p=>[...new Set(t.split(/\s+/).filter(w=>w.length>2))].filter(w=>(p.n+" "+p.c).toLowerCase().includes(w.slice(0,4))).length+Math.random()/2;
const list=P.map((p,i)=>[score(p),i]).filter(x=>!P[x[1]].h).sort((a,b)=>b[0]-a[0]).slice(0,6).map(x=>x[1]);
box.innerHTML=`<h3>You might like these instead</h3><div class="grid">${list.map(i=>`<div class="item"><button class="fav" data-fav="${i}" aria-label="Favourite">${fav[i]?"❤️":"🤍"}</button><button class="pic" data-view="${i}">${pic(P[i])}</button><span>${P[i].t||P[i].n}</span><strong>${money(P[i].p)}</strong><button data-view="${i}">View</button></div>`).join("")}</div>`}
new MutationObserver(alts).observe(grid,{childList:true});

const fab=$("fab");
fab.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h3l2 11h10l3-8H7M9 20h.1M17 20h.1"/></svg>Cart<b>0</b><small></small>';
function total(){const t=Object.entries(cart).reduce((s,[i,n])=>s+(P[i]?P[i].p*n:0),0);fab.querySelector("small").textContent=money(window.rewards?.length?t-Math.round(t*.08):t);fab.querySelector("b").textContent=$("open").textContent.replace(/\D/g,"")}
new MutationObserver(total).observe($("lines"),{childList:true});total();

let saved=null;
document.querySelector('#you [data-go="favs"]').insertAdjacentHTML("beforebegin",'<button class="row link" data-addr="1">My delivery address <span>›</span></button>');
document.body.insertAdjacentHTML("beforeend",`<dialog id="addrbox"><h2>Delivery address</h2><p>Needed before you can order. It is sent with your order.</p>
<input id="an" placeholder="Full name" autocomplete="name" aria-label="Full name"><input id="ap" type="tel" placeholder="Phone number" autocomplete="tel" aria-label="Phone number"><textarea id="aa" rows="3" placeholder="Street, area, city, state" autocomplete="street-address" aria-label="Address"></textarea>
<button id="asave">Save address</button><button class="sun" data-shut="1">Close</button></dialog>`);
function use(a){saved=a;$("addr").dataset.has=a?.address?"1":"";const text=a?[a.name,a.phone,a.address].filter(Boolean).join(", "):"";
$("addr").value=text;$("addr").dispatchEvent(new Event("input",{bubbles:true}))}
addEventListener("address",e=>use(e.detail));
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
if(b.dataset.addr||b.id==="deliver"){if($("you").open)$("you").close();$("an").value=saved?.name||"";$("ap").value=saved?.phone||"";$("aa").value=saved?.address||"";$("addrbox").showModal()}
if(b.closest("#addrbox")&&b.dataset.shut)$("addrbox").close();
if(b.id==="yes")use(null);
if(b.id==="asave"){const a={name:$("an").value.trim(),phone:$("ap").value.trim(),address:$("aa").value.trim()};use(a);$("addrbox").close();
if(window.saveAddress)window.saveAddress(a).then(()=>toast("Address saved"),()=>toast("Could not save. Check your internet."));else toast("Address kept for this visit")}});
use(null);
})();
// Profile photo and "invite a friend" reward
(()=>{
const $=id=>document.getElementById(id);
let photo="";
$("me").insertAdjacentHTML("afterend",'<label class="row link" style="cursor:pointer">Change my photo <span>📷</span><input id="pick" type="file" accept="image/*" hidden></label>');
document.querySelector("#you [data-addr]").insertAdjacentHTML("beforebegin",'<button class="row link" data-invite="1">Invite friends, get 8% off <span>🎁</span></button>');
$("hello").insertAdjacentHTML("afterend",'<button id="invite" data-invite="1">🎁 Invite a friend and get <strong>8% off</strong> your next order ›</button>');
document.body.insertAdjacentHTML("beforeend",`<dialog id="invbox"><div class="gift">🎁</div><h2>Give a link, get 8% off</h2><p>After a new friend signs up with your link, 8% off appears in your account for one order.</p><p><strong id="have"></strong></p><button id="share">Share my link</button><button class="sun" data-shut="1">Close</button></dialog>`);
function avatar(){if(!photo)return;const i=new Image();i.referrerPolicy="no-referrer";i.alt="My photo";i.src=photo;$("ava").replaceChildren(i)}
function have(){const n=window.rewards?.length||0;$("have").textContent=n?`🎉 You have ${n} reward${n>1?"s":""}. One is used per order.`:"No rewards yet. Invite your first friend!"}
addEventListener("photo",e=>{photo=e.detail||"";avatar()});
addEventListener("rewards",()=>{have();cartDraw()});
$("pick").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const i=new Image();
i.onload=()=>{const c=document.createElement("canvas"),s=Math.min(i.width,i.height);c.width=c.height=192;
c.getContext("2d").drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,192,192);URL.revokeObjectURL(i.src);photo=c.toDataURL("image/jpeg",.8);avatar();
if(window.savePhoto)window.savePhoto(photo).then(()=>toast("Photo saved"),()=>toast("Could not save your photo"));else toast("Photo kept for this visit")};
i.onerror=()=>toast("That file is not a picture");i.src=URL.createObjectURL(f);e.target.value=""});
document.addEventListener("click",e=>{const b=e.target.closest("button,a");if(!b)return;
if(b.dataset.tab==="you")avatar();
if(b.id==="yes"){photo="";window.rewards=[];$("ava").textContent=""}
if(b.dataset.invite){if($("you").open)$("you").close();have();$("invbox").showModal();party($("invbox"),["🎁","🎉","✨"])}
if(b.dataset.shut&&b.closest("#invbox"))$("invbox").close();
if(b.id==="share"){if(!window.inviteLink){$("have").textContent="Sharing works on your live site. Your reward appears after your friend signs up.";return}
const text="Shop with me on Don Market! Sign up with my link: "+window.inviteLink;
if(navigator.share)navigator.share({text}).catch(()=>{});else window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank")}
if(b.id==="send"&&b.href&&window.rewards?.length)setTimeout(()=>{if(window.useReward)window.useReward(window.rewards[0]);else{window.rewards=[];cartDraw()}},800)});
})();
// No order without a delivery address
(()=>{const $=id=>document.getElementById(id);
addEventListener("click",e=>{const a=e.target.closest("#send");if(!a||!a.getAttribute("href"))return;
if($("addr").dataset.has)return;
e.preventDefault();e.stopPropagation();
document.querySelector("#you [data-addr]").click();
$("addrbox").querySelector("p").textContent="⚠️ Please add your delivery address before ordering. Save it, then tap Order on WhatsApp again."},true);
})();
