import {initializeApp} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {getFirestore,doc,getDoc,setDoc,updateDoc,collection,query,where,onSnapshot} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
const auth=getAuth(initializeApp({
apiKey:"AIzaSyBe05AWbNXn95ncp53I0RcJTDUJum5o4xc",
authDomain:"don-market-d1445.firebaseapp.com",
projectId:"don-market-d1445",
appId:"1:239589564635:web:ff8765dc52e3c266592cfe"}));
const G=i=>document.getElementById(i),shut=on=>document.querySelectorAll("body>header,body>main,body>footer").forEach(x=>x.inert=on);
function enter(n,mail){G("gate").hidden=true;shut(false);let t=document.querySelector('input[name="t"]:checked')?.value;try{t=t||localStorage.getItem("dm-title-"+(mail||""));if(t)localStorage.setItem("dm-title-"+(mail||""),t)}catch(e){}const f=((t?t+" ":"")+n.trim()).trim()||"friend";G("hello").textContent=`Welcome, ${f}. What are you shopping for today?`;
G("name").value=f;G("name").dispatchEvent(new Event("input",{bubbles:true}))}
function lock(){G("gate").hidden=false;shut(true);G("name").value=""}
shut(true);
const db=getFirestore(auth.app);let wait,last;
async function restore(uid){const ref=doc(db,"users",uid);
try{const d=(await getDoc(ref)).data()||{};if(auth.currentUser?.uid!==uid)return;cart=d.cart||{};fav=d.fav||{};last=JSON.stringify({cart,fav});
window.saveAddress=a=>setDoc(ref,{address:a},{mergeFields:["address"]});dispatchEvent(new CustomEvent("address",{detail:d.address||null}));
window.cloud=()=>{clearTimeout(wait);wait=setTimeout(()=>{const s=JSON.stringify({cart,fav});if(s!==last){last=s;setDoc(ref,{cart,fav},{mergeFields:["cart","fav"]}).catch(()=>{last="";toast("Could not save. Check your internet.")})}},500)};draw()}
catch(e){toast("Could not load your saved items")}}
let stop;
const code=new URLSearchParams(location.search).get("invite");
try{if(code)localStorage.setItem("dm-invite",code)}catch(e){}
async function extras(u){const me=doc(db,"users",u.uid);
window.inviteLink=location.origin+location.pathname+"?invite="+u.uid;
window.savePhoto=p=>setDoc(me,{photo:p},{mergeFields:["photo"]});
try{const d=(await getDoc(me)).data()||{};dispatchEvent(new CustomEvent("photo",{detail:d.photo||u.photoURL}));
let by;try{by=localStorage.getItem("dm-invite")}catch(e){}
if(by&&by!==u.uid&&u.metadata.creationTime===u.metadata.lastSignInTime)await setDoc(doc(db,"invites",u.uid),{by,used:false}).catch(()=>{});
try{localStorage.removeItem("dm-invite")}catch(e){}
await setDoc(me,{joined:true},{mergeFields:["joined"]});
if(auth.currentUser?.uid!==u.uid)return;
stop?.();stop=onSnapshot(query(collection(db,"invites"),where("by","==",u.uid),where("used","==",false)),s=>{window.rewards=s.docs.map(x=>x.id);dispatchEvent(new Event("rewards"))},()=>{})}
catch(e){toast("Could not load your profile")}}
window.useReward=id=>updateDoc(doc(db,"invites",id),{used:true}).catch(()=>toast("Could not update your reward"));
function forget(){stop?.();stop=null;window.rewards=[];window.inviteLink=window.savePhoto=null;if(!window.cloud)return;clearTimeout(wait);window.cloud=null;window.saveAddress=null;dispatchEvent(new CustomEvent("address",{detail:null}));cart={};fav={};draw()}
onAuthStateChanged(auth,u=>{forget();if(u&&u.email.endsWith("@gmail.com")){restore(u.uid);extras(u)}if(u&&!u.email.endsWith("@gmail.com")){G("err").textContent="Please use a Gmail account.";return signOut(auth)}u?enter(u.displayName||"friend",u.email):lock()});
G("go").onclick=()=>{if(!document.querySelector('input[name="t"]:checked'))return void(G("err").textContent="Please choose Mr, Mrs or Miss first.");G("err").textContent="";const g=new GoogleAuthProvider();g.setCustomParameters({prompt:"select_account"});signInWithPopup(auth,g).catch(e=>G("err").textContent="Sign-in did not work: "+e.code)};
G("out").onclick=()=>signOut(auth);
