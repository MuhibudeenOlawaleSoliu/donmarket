// Shopping-app layout: search, category tabs, category circles, bottom bar, loader
(()=>{
const $=id=>document.getElementById(id),head=document.querySelector("body>header"),main=document.querySelector("main");
head.append($("q"));
const trust=document.createElement("div");trust.className="trust";trust.innerHTML="<span>✓ Secure Google sign-in</span><span>✓ Order on WhatsApp</span>";
const cats=document.createElement("div");cats.id="cats";
cats.innerHTML=[...new Set(P.filter(p=>!p.h).map(p=>p.c))].map(c=>{const p=P.find(x=>x.c===c);return `<button data-cat="${c}"><i ${p.i?`style="background-image:url('${p.i}')"`:""}>${p.i?"":p.e}</i>${c}</button>`}).join("");
main.prepend($("filters"),trust,cats);
main.insertBefore($("how"),$("about"));
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
document.body.insertAdjacentHTML("beforeend",`<nav id="tabs">
<button data-tab="home">${icon("M3 11l9-8 9 8v10H3z")}Home</button>
<button data-tab="cats">${icon("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z")}Categories</button>
<button data-tab="you">${icon("M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-8 16-8 16 0")}You</button>
<button data-tab="cart">${icon("M3 4h3l2 11h10l3-8H7M9 20h.1M17 20h.1")}Cart <b id="badge">0</b></button></nav>
<dialog id="you"><div class="ava" id="ava"></div><h2 id="me"></h2>
<button class="row link" data-go="favs">My favourites <span>›</span></button>
<button class="row link" data-go="cart">My cart <span>›</span></button>
<button class="row link" data-go="contact">Contact us <span>›</span></button>
<button class="row link" data-go="out">Sign out <span>›</span></button>
<button class="sun x" data-shut="1">Keep shopping</button></dialog>
<div id="loader" hidden role="status"><div><img src="images/logo.png" alt=""></div><strong>Setting up your shop…</strong></div>`);
$("you").style.cssText="border-radius:20px";
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const {cat:c,tab,go}=b.dataset;
if(c){cat=c;draw();$("grid").scrollIntoView({block:"center"})}
if(tab==="home"){cat="All";$("q").value="";draw();scrollTo(0,0)}
if(tab==="cats")cats.scrollIntoView({block:"center"});
if(tab==="cart")$("cart").showModal();
if(tab==="you"){const n=$("name").value.split(" (")[0]||"Friend";$("me").textContent=n;$("ava").textContent=n.replace(/^(Mr|Mrs|Miss) /,"")[0];$("you").showModal()}
if(go){$("you").close();if(go==="out")$("out").click();else if(go==="contact")$("contact").scrollIntoView();else $(go).showModal()}});
new MutationObserver(()=>$("badge").textContent=$("open").textContent.replace(/\D/g,"")).observe($("open"),{childList:true});
$("badge").textContent=$("open").textContent.replace(/\D/g,"");
let t;new MutationObserver(()=>{clearTimeout(t);$("loader").hidden=!$("gate").hidden;t=setTimeout(()=>$("loader").hidden=true,1800)}).observe($("gate"),{attributes:true,attributeFilter:["hidden"]});
})();
// Category view and sign-out confirmation
(()=>{
const $=id=>document.getElementById(id);
document.body.insertAdjacentHTML("beforeend",`<dialog id="catbox"><h2>Categories</h2>${["All",...new Set(P.filter(p=>!p.h).map(p=>p.c))].map(c=>`<button class="row link" data-cat="${c}">${c} <span>›</span></button>`).join("")}</dialog>
<dialog id="ask"><h2>Sign out?</h2><p>Are you sure you want to sign out?</p><button data-shut="1">Stay signed in</button><button class="sun" id="yes">Yes, sign out</button></dialog>`);
let sure=false;
// runs before the sign-out button's own action
document.addEventListener("click",e=>{if(e.target.closest("#out")&&!sure){e.stopPropagation();$("ask").showModal()}},true);
function view(){const on=cat!=="All";document.body.classList.toggle("filtered",on);$("shop").textContent=on?cat:"Our products"}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
if(b.id==="yes"){$("ask").close();sure=true;$("out").click();sure=false;cat="All";draw();view()}
if(d.shut&&b.closest("#ask"))$("ask").close();
if(d.tab==="cats")$("catbox").showModal();
if(d.tab==="home")view();
if(d.c||d.cat){cat=d.c||d.cat;draw();view();if($("catbox").open)$("catbox").close();
if(!document.body.classList.contains("searching"))scrollTo(0,0)}
if(b.id==="back")view()});
})();
