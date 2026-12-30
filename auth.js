import {initializeApp} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {getFirestore,doc,getDoc,setDoc} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
const auth=getAuth(initializeApp({
apiKey:"AIzaSyBe05AWbNXn95ncp53I0RcJTDUJum5o4xc",
authDomain:"don-market-d1445.firebaseapp.com",
projectId:"don-market-d1445",
appId:"1:239589564635:web:ff8765dc52e3c266592cfe"}));
const G=i=>document.getElementById(i),shut=on=>document.querySelectorAll("body>header,body>main,body>footer").forEach(x=>x.inert=on);
function enter(n,mail){G("gate").hidden=true;shut(false);let t=document.querySelector('input[name="t"]:checked')?.value;try{t=t||localStorage.getItem("dm-title-"+(mail||""));if(t)localStorage.setItem("dm-title-"+(mail||""),t)}catch(e){}const f=((t?t+" ":"")+n.trim()).trim()||"friend";G("hello").textContent=`Welcome, ${f}. What are you shopping for today?`;
G("name").value=mail?`${f} (${mail})`:f;G("name").dispatchEvent(new Event("input",{bubbles:true}))}
function lock(){G("gate").hidden=false;shut(true);G("name").value=""}
shut(true);
const db=getFirestore(auth.app);let wait,last;
async function restore(uid){const ref=doc(db,"users",uid);
try{const d=(await getDoc(ref)).data()||{};if(auth.currentUser?.uid!==uid)return;cart=d.cart||{};fav=d.fav||{};last=JSON.stringify({cart,fav});
window.saveAddress=a=>setDoc(ref,{address:a},{mergeFields:["address"]});dispatchEvent(new CustomEvent("address",{detail:d.address||null}));
window.cloud=()=>{clearTimeout(wait);wait=setTimeout(()=>{const s=JSON.stringify({cart,fav});if(s!==last){last=s;setDoc(ref,{cart,fav},{mergeFields:["cart","fav"]}).catch(()=>{last="";toast("Could not save. Check your internet.")})}},500)};draw()}
catch(e){toast("Could not load your saved items")}}
function forget(){if(!window.cloud)return;clearTimeout(wait);window.cloud=null;window.saveAddress=null;dispatchEvent(new CustomEvent("address",{detail:null}));cart={};fav={};draw()}
onAuthStateChanged(auth,u=>{forget();if(u&&u.email.endsWith("@gmail.com"))restore(u.uid);if(u&&!u.email.endsWith("@gmail.com")){G("err").textContent="Please use a Gmail account.";return signOut(auth)}u?enter(u.displayName||"friend",u.email):lock()});
G("go").onclick=()=>{if(!document.querySelector('input[name="t"]:checked'))return void(G("err").textContent="Please choose Mr, Mrs or Miss first.");G("err").textContent="";const g=new GoogleAuthProvider();g.setCustomParameters({prompt:"select_account"});signInWithPopup(auth,g).catch(e=>G("err").textContent="Sign-in did not work: "+e.code)};
G("out").onclick=()=>signOut(auth);
