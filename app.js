/* app.js - GESOMP site logic: language, theme, social buttons, animations and the interest form. Settings are in config.js. */
var COMMON={
 en:{dark:"Dark",light:"Light",foot_priv:"Privacy",foot_terms:"Terms",rights:"All rights reserved.",foot_note:"GESOMP is under development. Features described are planned and not yet available.",follow:"Follow our journey",contact:"Contact",c_info:"General inquiries",c_support:"Support",back:"← Back to home"},
 so:{dark:"Madow",light:"Cadaan",foot_priv:"Khaaska (Privacy)",foot_terms:"Shuruudaha",rights:"Dhammaan xuquuqdu way dhowrsan tahay.",foot_note:"GESOMP waa la dhisayaa. Waxyaabaha lagu qeexay waa kuwo la qorsheeyay, weli diyaar ma aha.",follow:"Nala soco",contact:"La xiriir",c_info:"Weydiimaha guud",c_support:"Taageero",back:"← Ku laabo bogga hore"},
 ar:{dark:"داكن",light:"فاتح",foot_priv:"الخصوصية",foot_terms:"الشروط",rights:"جميع الحقوق محفوظة.",foot_note:"GESOMP قيد التطوير. الميزات الموصوفة مخططة وغير متاحة بعد.",follow:"تابعونا",contact:"تواصل معنا",c_info:"الاستفسارات العامة",c_support:"الدعم",back:"→ العودة إلى الرئيسية"}
};
var PT=window.PAGE_T||{}, T={};
["en","so","ar"].forEach(function(l){T[l]=Object.assign({},COMMON[l],PT[l]||{})});
var DIR={en:"ltr",so:"ltr",ar:"rtl"};
function sget(k){try{return localStorage.getItem(k)}catch(e){return null}}
function sset(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var root=document.documentElement,sel=document.getElementById("lang"),tbtn=document.getElementById("themeBtn");
function tt(k){var l=sel?sel.value:"en";return (T[l]&&T[l][k])||T.en[k]||""}
function setTheme(t){root.setAttribute("data-theme",t);if(tbtn)tbtn.textContent=t==="dark"?tt("light"):tt("dark")}
function setLang(l){if(!T[l])l="en";root.lang=l;root.dir=DIR[l];if(sel)sel.value=l;
 document.querySelectorAll("[data-k]").forEach(function(e){var v=T[l][e.getAttribute("data-k")];if(v===undefined)v=T.en[e.getAttribute("data-k")];if(v!==undefined)e.textContent=v});
 if(document.documentElement.dataset.titlekey){var tk=T[l][document.documentElement.dataset.titlekey];if(tk)document.title=tk+" | GESOMP"}
 setTheme(root.getAttribute("data-theme")||"light")}
var th=sget("gesomp_theme")||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
root.setAttribute("data-theme",th);
if(sel)sel.addEventListener("change",function(){sset("gesomp_lang",sel.value);setLang(sel.value)});
if(tbtn)tbtn.addEventListener("click",function(){var n=root.getAttribute("data-theme")==="dark"?"light":"dark";sset("gesomp_theme",n);setTheme(n)});
var lg=sget("gesomp_lang");if(!T[lg]){var nl=(navigator.language||"en").slice(0,2);lg=T[nl]?nl:"en"}
var soc=document.getElementById("social");
if(soc){SOCIAL.forEach(function(s){if(!s.u)return;var a=document.createElement("a");a.href=s.u;a.target="_blank";a.rel="noopener";a.setAttribute("aria-label",s.n);
 a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+s.p+'"/></svg>';a.appendChild(document.createTextNode(s.n));soc.appendChild(a)})}
var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();
setLang(lg);
/* Interest form (only on pages that have it) */
var fS=document.getElementById("fSchool"),fC=document.getElementById("fCompany");
if(fS&&fC){
 var tS=document.getElementById("tabS"),tC=document.getElementById("tabC");
 function tab(school){fS.hidden=!school;fC.hidden=school;tS.setAttribute("aria-selected",school);tC.setAttribute("aria-selected",!school)}
 tS.addEventListener("click",function(){tab(true)});tC.addEventListener("click",function(){tab(false)});
 function show(f,cls,key){var m=f.querySelector(".msg");m.className="msg "+cls;m.textContent=tt(key)}
 [fS,fC].forEach(function(f){f.addEventListener("submit",function(e){
  e.preventDefault();var btn=f.querySelector(".go");
  if(!f.checkValidity()){f.reportValidity();show(f,"er","invalid");return}
  var fd=new FormData(f);
  if(fd.get("website")){show(f,"ok","ok");f.reset();return}
  var data={form_type:f.dataset.type,language:sel.value,page:"gesomp.com"};
  fd.forEach(function(v,k){if(k!=="website"&&k!=="consent")data[k]=String(v).trim()});data.consent="yes";
  if(FORM_ENDPOINT){
   btn.disabled=true;btn.textContent=tt("sending");
   fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)})
    .then(function(r){if(!r.ok)throw new Error("bad");show(f,"ok","ok");f.reset()})
    .catch(function(){show(f,"er","err")})
    .then(function(){btn.disabled=false;btn.textContent=tt("submit")});
  }else{
   var lines=Object.keys(data).map(function(k){return k+": "+data[k]}).join("\n");
   var subject="GESOMP interest - "+(data.form_type==="school"?data.school_name:data.company_name);
   window.location.href="mailto:"+MAIL_TO+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(lines);show(f,"ok","mail_ok");
  }})});
}

/* Scroll-reveal animation: content stays visible if JavaScript or animations are off. */
(function(){
 try{
  if(!("IntersectionObserver" in window)||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;
  var els=document.querySelectorAll("section.s h2,.sp,.card,.chips span,.reg,.contacts,.social");
  if(!els.length)return;
  document.documentElement.classList.add("anim");
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add("in");io.unobserve(t);setTimeout(function(){t.style.transitionDelay="";t.classList.remove("rv")},1200)}})},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  els.forEach(function(el,i){
   el.classList.add("rv");
   var sib=Array.prototype.indexOf.call(el.parentNode.children,el);
   el.style.transitionDelay=Math.min(sib%6,5)*70+"ms";
   io.observe(el);
  });
 }catch(e){document.documentElement.classList.remove("anim")}
})();
