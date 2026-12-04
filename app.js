/* Fitness Zone Gym DEMO. Static, data in localStorage of this browser only. */
const LANGS={ar:"العربية",en:"English",fr:"Français"};
const T={
 ar:{home:"الرئيسية",prices:"الأسعار",trainers:"المدربون",schedule:"الجدول",login:"دخول",signup:"اشتراك",member:"حسابي",admin:"الإدارة",logout:"خروج",
 demo:"نسخة تجريبية: كل البيانات والأسعار والأسماء عينة فقط.",tag:"جيم متكامل لصحتك ولياقتك",book:"واتساب",
 heroCta:"شوف الأسعار",services:"الخدمات",offers:"العروض",contact:"التواصل",addr:"العنوان",phone:"الهاتف",
 egp:"جنيه",mo:"شهر",choose:"اشترك في الباقة",day:"اليوم",time:"الوقت",cls:"الحصة",trainer:"المدرب",name:"الاسم",pass:"كلمة السر",user:"اسم المستخدم",
 doLogin:"دخول",doSignup:"إنشاء حساب",bad:"بيانات غير صحيحة",exists:"الرقم مسجل بالفعل",simNote:"محاكاة: لا يوجد دفع أو سيرفر. البيانات محفوظة في هذا المتصفح فقط.",
 myPlan:"باقتي",none:"لا يوجد",myBook:"حجوزاتي",bookCls:"احجز",cancel:"إلغاء",members:"الأعضاء",save:"حفظ",add:"إضافة",del:"حذف",reset:"استرجاع العينة",export:"تصدير",
 plansS:"الباقات",trS:"المدربون",scS:"الجدول",ofS:"العروض",saved:"تم الحفظ",welcome:"أهلاً",features:"المميزات",svc:["أجهزة كارديو وقوة","أوزان حرة","تدريب شخصي","كلاسات جماعية"],
 noAcc:"ليس لديك حساب؟",haveAcc:"لديك حساب؟",adminDemo:"دخول المدير التجريبي"},
 en:{home:"Home",prices:"Prices",trainers:"Trainers",schedule:"Schedule",login:"Log in",signup:"Join",member:"My account",admin:"Admin",logout:"Log out",
 demo:"DEMO: all data, prices and names are sample only.",tag:"A complete gym for your health and fitness",book:"WhatsApp",
 heroCta:"See prices",services:"Services",offers:"Offers",contact:"Contact",addr:"Address",phone:"Phone",
 egp:"EGP",mo:"month",choose:"Choose plan",day:"Day",time:"Time",cls:"Class",trainer:"Trainer",name:"Name",pass:"Password",user:"Username",
 doLogin:"Log in",doSignup:"Create account",bad:"Wrong details",exists:"Phone already registered",simNote:"Simulated: no payment, no server. Data is saved in this browser only.",
 myPlan:"My plan",none:"None",myBook:"My bookings",bookCls:"Book",cancel:"Cancel",members:"Members",save:"Save",add:"Add",del:"Delete",reset:"Restore sample",export:"Export",
 plansS:"Plans",trS:"Trainers",scS:"Schedule",ofS:"Offers",saved:"Saved",welcome:"Welcome",features:"Features",svc:["Cardio and strength machines","Free weights","Personal training","Group classes"],
 noAcc:"No account?",haveAcc:"Have an account?",adminDemo:"Demo admin login"},
 fr:{home:"Accueil",prices:"Tarifs",trainers:"Coachs",schedule:"Planning",login:"Connexion",signup:"S'inscrire",member:"Mon compte",admin:"Admin",logout:"Quitter",
 demo:"DEMO : toutes les données, prix et noms sont des exemples.",tag:"Une salle complète pour votre santé et votre forme",book:"WhatsApp",
 heroCta:"Voir les tarifs",services:"Services",offers:"Offres",contact:"Contact",addr:"Adresse",phone:"Téléphone",
 egp:"EGP",mo:"mois",choose:"Choisir",day:"Jour",time:"Heure",cls:"Cours",trainer:"Coach",name:"Nom",pass:"Mot de passe",user:"Utilisateur",
 doLogin:"Connexion",doSignup:"Créer un compte",bad:"Identifiants incorrects",exists:"Numéro déjà inscrit",simNote:"Simulation : pas de paiement ni de serveur. Données gardées dans ce navigateur.",
 myPlan:"Mon forfait",none:"Aucun",myBook:"Mes réservations",bookCls:"Réserver",cancel:"Annuler",members:"Membres",save:"Enregistrer",add:"Ajouter",del:"Supprimer",reset:"Restaurer",export:"Exporter",
 plansS:"Forfaits",trS:"Coachs",scS:"Planning",ofS:"Offres",saved:"Enregistré",welcome:"Bienvenue",features:"Avantages",svc:["Machines cardio et force","Poids libres","Coaching personnel","Cours collectifs"],
 noAcc:"Pas de compte ?",haveAcc:"Déjà un compte ?",adminDemo:"Connexion admin démo"}};
const L3=(a,e,f)=>({ar:a,en:e,fr:f});
const SAMPLE={gym:{name:"Fitness Zone Gym",phone:"01020200003",wa:"201020200003",addr:L3("كفر الزيات - الغربية (العنوان بالتفصيل يؤكده العميل)","Kafr El Zayat, Gharbia (exact address to be confirmed)","Kafr El Zayat, Gharbia (adresse exacte à confirmer)")},
 plans:[{n:L3("شهري","Monthly","Mensuel"),p:"300",d:L3("دخول كامل للجيم","Full gym access","Accès complet"),m:1},
 {n:L3("3 شهور","3 months","3 mois"),p:"800",d:L3("وفر 100 جنيه","Save 100 EGP","Économisez 100"),m:3},
 {n:L3("سنوي","Yearly","Annuel"),p:"2800",d:L3("أفضل قيمة + تدريب مجاني","Best value + free session","Meilleur prix + séance offerte"),m:12}],
 trainers:[{n:L3("كابتن (اسم تجريبي) 1","Coach Sample 1","Coach Exemple 1"),r:L3("كمال أجسام","Bodybuilding","Musculation")},
 {n:L3("كابتن (اسم تجريبي) 2","Coach Sample 2","Coach Exemple 2"),r:L3("لياقة وكارديو","Fitness and cardio","Fitness et cardio")},
 {n:L3("كابتن (اسم تجريبي) 3","Coach Sample 3","Coach Exemple 3"),r:L3("تغذية وتخسيس","Nutrition and weight loss","Nutrition et perte de poids")}],
 schedule:[{day:L3("السبت","Saturday","Samedi"),time:"18:00",c:L3("كارديو","Cardio","Cardio"),t:"1"},
 {day:L3("الأحد","Sunday","Dimanche"),time:"19:00",c:L3("قوة","Strength","Force"),t:"2"},
 {day:L3("الاثنين","Monday","Lundi"),time:"18:00",c:L3("لياقة","Fitness","Fitness"),t:"3"},
 {day:L3("الأربعاء","Wednesday","Mercredi"),time:"20:00",c:L3("زومبا","Zumba","Zumba"),t:"2"}],
 offers:[{n:L3("عرض تجريبي: أسبوع مجاني","Sample offer: free week","Offre démo : semaine offerte"),d:L3("للأعضاء الجدد (عينة)","For new members (sample)","Nouveaux membres (exemple)")}]};
const S={get(k,d){try{return JSON.parse(localStorage.getItem("fz_"+k))??d}catch(e){return d}},set(k,v){localStorage.setItem("fz_"+k,JSON.stringify(v))}};
let lang=localStorage.getItem("fz_lang")||"ar";if(!T[lang])lang="ar";
const t=k=>T[lang][k];const DATA=()=>S.get("data",SAMPLE);const lv=o=>o&&typeof o==="object"?(o[lang]||o.ar||""):o;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $=id=>document.getElementById(id);
const H=p=>btoa(unescape(encodeURIComponent("fz|"+p)));/* demo only, NOT secure */
const members=()=>S.get("members",[]);const me=()=>S.get("me",null);
const PAGES=[["index","home"],["prices","prices"],["trainers","trainers"],["schedule","schedule"]];
function shell(page){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 const D=DATA(),m=me(),adm=S.get("admin",false);
 const links=PAGES.map(([f,k])=>`<a href="${f}.html" class="${f===page?'on':''}">${t(k)}</a>`).join("")+
  (m?`<a href="member.html" class="${page==='member'?'on':''}">${t('member')}</a>`:`<a href="login.html" class="${page==='login'?'on':''}">${t('login')}</a><a href="signup.html" class="${page==='signup'?'on':''}">${t('signup')}</a>`)+
  `<a href="admin.html" class="${page==='admin'?'on':''}">${t('admin')}</a>`+
  `<select id="lg">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${k===lang?'selected':''}>${v}</option>`).join("")}</select>`;
 document.body.insertAdjacentHTML("afterbegin",`<div id="load"><div class="pu"><i class="floor"></i><i class="body"><i class="head"></i></i><i class="arm"></i></div><div class="bar"><b></b></div></div><div class="demo">${t('demo')}</div><nav><b>${esc(D.gym.name)}</b>${links}</nav>`);
 document.body.insertAdjacentHTML("beforeend",`<footer>${t('simNote')}<br>VIZORA Creative Media</footer><a class="wa" href="https://wa.me/${D.gym.wa}?text=${encodeURIComponent(D.gym.name)}">✆</a>`);
 $("lg").onchange=e=>{localStorage.setItem("fz_lang",e.target.value);location.reload()};
 setTimeout(()=>$("load").classList.add("h"),sessionStorage.getItem("fz_seen")?150:1700);sessionStorage.setItem("fz_seen","1");
}
const planCard=(p,btn)=>`<div class="card"><b>${esc(lv(p.n))}</b><div class="price">${esc(p.p)} ${t('egp')}</div><p class="note">${esc(lv(p.d))}</p>${btn||""}</div>`;
const schedRows=(D,btn)=>D.schedule.map((s,i)=>`<tr><td>${esc(lv(s.day))}</td><td>${esc(s.time)}</td><td>${esc(lv(s.c))}</td><td>${esc(trName(D,s.t))}</td>${btn?`<td>${btn(i)}</td>`:""}</tr>`).join("");
const trName=(D,i)=>{const x=D.trainers[(+i||1)-1];return x?lv(x.n):""};
const pages={
 index(D){document.getElementById("app").innerHTML=`<header class="hero"><div class="cube"><span>FZ</span><span>FZ</span><span>FZ</span><span>FZ</span><span>FZ</span><span>FZ</span></div><h1>${esc(D.gym.name).replace("Zone","<em>Zone</em>")}</h1><p class="note">${t('tag')}</p><div><a class="btn" href="prices.html">${t('heroCta')}</a><a class="btn s" href="signup.html">${t('signup')}</a></div></header>
 <main><h2>${t('services')}</h2><div class="g">${t('svc').map(x=>`<div class="card">${esc(x)}</div>`).join("")}</div>
 <h2>${t('offers')}</h2><div class="g">${D.offers.map(o=>`<div class="card"><b>${esc(lv(o.n))}</b><p class="note">${esc(lv(o.d))}</p></div>`).join("")}</div>
 <h2>${t('contact')}</h2><p>${t('addr')}: ${esc(lv(D.gym.addr))}</p><p>${t('phone')}: <a href="tel:${esc(D.gym.phone)}">${esc(D.gym.phone)}</a></p></main>`},
 prices(D){app.innerHTML=`<main><h2>${t('prices')}</h2><div class="g">${D.plans.map((p,i)=>planCard(p,`<a class="btn x" href="${me()?'member.html?plan='+i:'signup.html'}">${t('choose')}</a>`)).join("")}</div></main>`},
 trainers(D){app.innerHTML=`<main><h2>${t('trainers')}</h2><div class="g">${D.trainers.map(x=>`<div class="card"><b>${esc(lv(x.n))}</b><p class="note">${esc(lv(x.r))}</p></div>`).join("")}</div></main>`},
 schedule(D){app.innerHTML=`<main><h2>${t('schedule')}</h2><div class="tabs"><table><tr><th>${t('day')}</th><th>${t('time')}</th><th>${t('cls')}</th><th>${t('trainer')}</th></tr>${schedRows(D)}</table></div></main>`},
 signup(D){app.innerHTML=`<main><form class="f" id="fm"><h2>${t('signup')}</h2><input id="n" placeholder="${t('name')}" required><input id="p" placeholder="${t('phone')}" required><input id="w" type="password" placeholder="${t('pass')}" required minlength="4"><button class="btn">${t('doSignup')}</button><p id="msg" class="err"></p><p class="note">${t('haveAcc')} <a href="login.html">${t('login')}</a></p></form></main>`;
  $("fm").onsubmit=e=>{e.preventDefault();const ms=members();if(ms.find(x=>x.phone===$("p").value.trim()))return $("msg").textContent=t('exists');
   ms.push({name:$("n").value.trim(),phone:$("p").value.trim(),pw:H($("w").value),plan:null,bookings:[],created:new Date().toISOString().slice(0,10)});S.set("members",ms);S.set("me",$("p").value.trim());location.href="member.html"}},
 login(D){app.innerHTML=`<main><form class="f" id="fm"><h2>${t('login')}</h2><input id="p" placeholder="${t('phone')}" required><input id="w" type="password" placeholder="${t('pass')}" required><button class="btn">${t('doLogin')}</button><p id="msg" class="err"></p><p class="note">${t('noAcc')} <a href="signup.html">${t('signup')}</a></p></form></main>`;
  $("fm").onsubmit=e=>{e.preventDefault();const u=members().find(x=>x.phone===$("p").value.trim()&&x.pw===H($("w").value));if(!u)return $("msg").textContent=t('bad');S.set("me",u.phone);location.href="member.html"}},
 member(D){const ms=members(),u=ms.find(x=>x.phone===me());if(!u){location.href="login.html";return}
  const q=new URLSearchParams(location.search).get("plan");if(q!==null&&D.plans[+q]){u.plan=+q;S.set("members",ms);history.replaceState(0,"","member.html")}
  const pl=u.plan!=null&&D.plans[u.plan];
  app.innerHTML=`<main><h2>${t('welcome')} ${esc(u.name)}</h2><div class="g"><div class="card"><b>${t('myPlan')}</b><p>${pl?esc(lv(pl.n))+" - "+esc(pl.p)+" "+t('egp'):t('none')}</p><a class="btn x" href="prices.html">${t('prices')}</a></div></div>
  <h2>${t('myBook')}</h2><p>${u.bookings.length?u.bookings.map(i=>D.schedule[i]?esc(lv(D.schedule[i].day))+" "+esc(D.schedule[i].time)+" "+esc(lv(D.schedule[i].c)):"").join(" | "):t('none')}</p>
  <h2>${t('schedule')}</h2><div class="tabs"><table>${schedRows(D,i=>u.bookings.includes(i)?`<button class="btn x s" data-i="${i}">${t('cancel')}</button>`:`<button class="btn x" data-i="${i}">${t('bookCls')}</button>`)}</table></div>
  <button class="btn s" id="lo">${t('logout')}</button></main>`;
  app.querySelectorAll("button[data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;u.bookings=u.bookings.includes(i)?u.bookings.filter(x=>x!==i):[...u.bookings,i];S.set("members",ms);pages.member(D)});
  $("lo").onclick=()=>{S.set("me",null);location.href="index.html"}},
 admin(D){if(!S.get("admin",false)){app.innerHTML=`<main><form class="f" id="fm"><h2>${t('admin')}</h2><input id="u" placeholder="${t('user')}" required><input id="w" type="password" placeholder="${t('pass')}" required><button class="btn">${t('doLogin')}</button><p id="msg" class="err"></p><p class="note">${t('adminDemo')}: admin / admin123</p></form></main>`;
   $("fm").onsubmit=e=>{e.preventDefault();const pw=localStorage.getItem("fz_adminpw")||H("admin123");if($("u").value==="admin"&&H($("w").value)===pw){S.set("admin",true);location.reload()}else $("msg").textContent=t('bad')};return}
  const secs=[["plans","plansS",[["n","L"],["p"],["d","L"],["m"]]],["trainers","trS",[["n","L"],["r","L"]]],["schedule","scS",[["day","L"],["time"],["c","L"],["t"]]],["offers","ofS",[["n","L"],["d","L"]]]];
  const cell=(sec,i,f,l)=>{const v=D[sec][i][f];return `<td><input data-s="${sec}" data-i="${i}" data-f="${f}" ${l?`data-l="${l}"`:""} value="${esc(l?(v||{})[l]||"":v)}"></td>`};
  const ms=members();
  app.innerHTML=`<main><p><button class="btn x s" id="lo">${t('logout')}</button> <button class="btn x" id="sv">${t('save')}</button> <button class="btn x s" id="rs">${t('reset')}</button> <button class="btn x s" id="ex">${t('export')}</button> <span id="ok" class="ok"></span></p>`+
  secs.map(([sec,tt,fs])=>`<h2>${t(tt)}</h2><div class="tabs"><table>${D[sec].map((_,i)=>`<tr>${fs.map(([f,l])=>l?Object.keys(LANGS).map(g=>cell(sec,i,f,g)).join(""):cell(sec,i,f)).join("")}<td><button class="btn x s" data-del="${sec}:${i}">${t('del')}</button></td></tr>`).join("")}</table></div><button class="btn x" data-add="${sec}">${t('add')}</button>`).join("")+
  `<h2>${t('members')} (${ms.length})</h2><table>${ms.map(u=>`<tr><td>${esc(u.name)}</td><td>${esc(u.phone)}</td><td>${u.plan!=null&&D.plans[u.plan]?esc(lv(D.plans[u.plan].n)):"-"}</td><td>${u.bookings.length}</td></tr>`).join("")}</table></main>`;
  const collect=()=>{const d=JSON.parse(JSON.stringify(D));app.querySelectorAll("input[data-s]").forEach(el=>{const o=d[el.dataset.s][el.dataset.i];if(el.dataset.l){if(typeof o[el.dataset.f]!=="object")o[el.dataset.f]={};o[el.dataset.f][el.dataset.l]=el.value}else o[el.dataset.f]=el.value});return d};
  const L0=()=>L3("","","");
  $("sv").onclick=()=>{S.set("data",collect());$("ok").textContent=t('saved')};
  app.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const [s,i]=b.dataset.del.split(":");const d=collect();d[s].splice(+i,1);S.set("data",d);pages.admin(d)});
  app.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const s=b.dataset.add,d=collect();d[s].push(Object.fromEntries(secs.find(x=>x[0]===s)[2].map(([f,l])=>[f,l?L0():""])));S.set("data",d);pages.admin(d)});
  $("rs").onclick=()=>{localStorage.removeItem("fz_data");location.reload()};
  $("ex").onclick=()=>{const a=document.createElement("a");a.href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(collect(),null,2));a.download="gym-data.json";a.click()};
  $("lo").onclick=()=>{S.set("admin",false);location.reload()}}
};
function boot(page){shell(page);pages[page](DATA())}
