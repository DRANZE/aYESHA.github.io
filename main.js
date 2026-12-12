(function(){
var pages=["intro","why-me","services","proof"],rm=matchMedia("(prefers-reduced-motion: reduce)").matches,B=document.body;
var roles=[["a creative strategist","#F0E9E1","#C9A99A"],["a content creator","#F4E7E1","#D9A9A0"],["a campaign thinker","#EAE6DA","#B5AF96"],["a brand storyteller","#EADFD4","#A88A79"]],ri=0,R=document.documentElement,roleEl=document.getElementById("role");
function theme(i){R.style.setProperty("--bg",roles[i][1]);R.style.setProperty("--o1",roles[i][2])}
function scr(el,t){var c="abcdefghijklmnopqrstuvwxyz",n=0,iv=setInterval(function(){el.textContent=t.split("").map(function(ch,k){return ch===" "||k<n?ch:c[Math.random()*26|0]}).join("");n+=.8;if(n>=t.length){el.textContent=t;clearInterval(iv)}},35)}
if(!rm)setInterval(function(){if(B.classList.contains("pre")||B.dataset.page!=="intro")return;ri=(ri+1)%roles.length;scr(roleEl,roles[ri][0]);theme(ri)},3600);
document.getElementById("tk").innerHTML=new Array(9).join("Strategy<i>×</i>Creativity<i>×</i>Numbers<i>×</i>");
document.querySelectorAll(".btn").forEach(function(b){b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+(e.clientX-r.left-r.width/2)*.25+"px,"+(e.clientY-r.top-r.height/2)*.35+"px)"});b.addEventListener("pointerleave",function(){b.style.transform=""})});
function show(){
  var h=location.hash.slice(1);if(pages.indexOf(h)<0)h="intro";
  B.dataset.page=h;if(h!=="intro"){ri=0;theme(0);roleEl.textContent=roles[0][0]}
  pages.forEach(function(p){document.getElementById(p).hidden=p!==h});
  document.querySelectorAll("nav a").forEach(function(a){a.getAttribute("href")==="#"+h?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",show);show();

/* cinematic title card */
var cine=document.getElementById("cine"),nm=document.getElementById("nm");
"Perspective".split("").forEach(function(c,i){var s=document.createElement("span");s.textContent=c;s.style.setProperty("--i",i);nm.appendChild(s)});
function openCine(){
  if(cine.classList.contains("open"))return;cine.classList.add("open");
  setTimeout(function(){B.classList.remove("pre")},700);setTimeout(function(){cine.remove()},1800);
}
if(rm){cine.remove();B.classList.remove("pre")}
else{requestAnimationFrame(function(){requestAnimationFrame(function(){cine.classList.add("go")})});setTimeout(openCine,3600);cine.addEventListener("click",openCine);document.addEventListener("keydown",openCine,{once:true})}

/* page links */
var lbl={"intro":"Intro","why-me":"Why me","services":"Services","proof":"Kind words"};
pages.forEach(function(p,i){var d=document.createElement("div");d.className="pager";
  d.innerHTML=(i?'<a href="#'+pages[i-1]+'">← '+lbl[pages[i-1]]+'</a>':'<span></span>')+(i<3?'<a href="#'+pages[i+1]+'">'+lbl[pages[i+1]]+' →</a>':'<a href="#intro">Back to start ↑</a>');
  document.getElementById(p).querySelector(".wrap").appendChild(d)});

/* iris transition */
var iris=document.getElementById("iris"),busy=false;
document.addEventListener("click",function(e){
  var a=e.target.closest("a[href^='#']");if(!a)return;
  var h=a.getAttribute("href").slice(1);e.preventDefault();
  if(busy||h===(location.hash.slice(1)||"intro"))return;
  if(rm||!iris.animate){location.hash=h;return}
  busy=true;var x=e.clientX||innerWidth/2,y=e.clientY||innerHeight/2,at=" at "+x+"px "+y+"px",o={duration:600,easing:"cubic-bezier(.7,0,.3,1)",fill:"forwards"};
  iris.animate([{clipPath:"circle(0px"+at+")"},{clipPath:"circle(150vmax"+at+")"}],o).finished.then(function(){
    location.hash=h;return iris.animate([{clipPath:"circle(150vmax"+at+")"},{clipPath:"circle(0px"+at+")"}],o).finished;
  }).then(function(){busy=false});
});

/* cursor + parallax */
var cur=document.getElementById("cur"),root=document.documentElement;
window.addEventListener("pointermove",function(e){
  cur.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)";
  cur.classList.toggle("big",!!e.target.closest("a,button,.p,.fr"));
  root.style.setProperty("--px",(e.clientX/innerWidth-.5)*2);root.style.setProperty("--py",(e.clientY/innerHeight-.5)*2);
});

var nd=document.getElementById("needle");
if(nd)window.addEventListener("pointermove",function(e){var r=nd.ownerSVGElement.getBoundingClientRect();if(!r.width)return;nd.style.transform="rotate("+(Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI+90).toFixed(1)+"deg)"});
/* approach */
var steps=[["Understand","Read everything you send before forming a single opinion."],["Observe","Look at your offer, pricing and competitors as a customer would."],["Question","Ask what you have been assuming and why."],["Reframe","Turn the problem around until the answer is obvious."],["Create","Write the plan, the idea and the next steps."]],five=document.getElementById("five");
steps.forEach(function(s,i){var d=document.createElement("div");d.innerHTML="<i>0"+(i+1)+"</i><h3></h3><p></p>";d.querySelector("h3").textContent=s[0];d.querySelector("p").textContent=s[1];five.appendChild(d)});

/* services */
var svc=[
["Clarity Brief","Not sure what to do next?","One problem or decision","A 1 to 2 page written answer and next steps","2 to 3 days","#FBF6F0","#3A2D29"],
["Business Audit","Want to know where you stand?","Understanding your whole business","A report on your offer, pricing, competitors and marketing","5 to 7 days","#D9C6B8","#3A2D29"],
["Strategy Sprint","Need a clear direction?","A launch, rebrand or fresh start","Positioning, one core idea and a content direction","2 to 4 weeks","#8E6F61","#FBF6F0"],
["Weekly Support","Need regular guidance?","Owners and creators with their own team","A weekly written review and quick adjustments","Every week","#B99A8A","#2B201C"],
["Monthly Growth Partner","Want a strategy partner?","Ongoing strategy, month after month","A numbers review, updated strategy and content direction","Every month","#3A2D29","#F3ECE4"]],
acc=document.getElementById("acc");
function open(n){acc.querySelectorAll(".p").forEach(function(p,j){p.classList.toggle("on",j===n);p.setAttribute("aria-expanded",j===n)})}
svc.forEach(function(s,i){
  var p=document.createElement("div");p.className="p";p.tabIndex=0;p.setAttribute("role","button");
  p.style.setProperty("--b",s[5]);p.style.setProperty("--t",s[6]);
  p.innerHTML="<h3></h3><em class='dur'></em><div class='d'><p class='q'></p><dl><dt>Best for</dt><dd></dd><dt>You get</dt><dd></dd><dt>Delivered in</dt><dd></dd></dl></div>";
  p.querySelector("h3").textContent=s[0];p.querySelector(".dur").textContent=s[4];p.querySelector(".q").textContent=s[1];
  var d=p.querySelectorAll("dd");d[0].textContent=s[2];d[1].textContent=s[3];d[2].textContent=s[4];
  p.addEventListener("click",function(){open(i)});
  p.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open(i)}});
  acc.appendChild(p);
});
open(0);

/* quotes */
var qs=[["I sent Ayesha a messy paragraph about my pricing. Three days later I had two pages that told me what to change and in what order.","R., hand-poured candle maker","Clarity Brief"],
["The audit named things I had felt for a year but couldn’t say. My offer was fine. My pricing was hiding it.","S., wedding photographer","Business Audit"],
["The weekly review keeps my team pointed the same way. Small adjustments every Monday, and the numbers followed.","M., skincare founder","Weekly Support"]],
qb=document.getElementById("qb"),qn=document.getElementById("qn");
function q(i){qb.classList.remove("sw");void qb.offsetWidth;qb.classList.add("sw");
  document.getElementById("qt").textContent=qs[i][0];document.getElementById("qf").textContent=qs[i][1];
  qn.querySelectorAll("button").forEach(function(b,j){b.setAttribute("aria-pressed",j===i)})}
qs.forEach(function(s,i){var b=document.createElement("button");b.type="button";b.textContent=s[2];b.setAttribute("aria-pressed","false");b.addEventListener("click",function(){q(i)});qn.appendChild(b)});
q(0);

document.getElementById("copy").addEventListener("click",function(){
  var m=document.getElementById("copied");
  function ok(){m.textContent="Copied. Now send BRIEF as a DM."}function no(){m.textContent="Type BRIEF in a DM to start."}
  try{navigator.clipboard.writeText("BRIEF").then(ok,no)}catch(e){no()}
});
})();
