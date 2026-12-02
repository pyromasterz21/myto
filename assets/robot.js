/* Robot builder (#robot): the visitor's own Little Robot. Plain JS, one IIFE, no dependencies.
   Strings come from window.MYTO_I18N.ui.robot or from the baked markup. User text is only ever written with textContent. */
(function(){
"use strict";
var I=window.MYTO_I18N,T=I&&I.ui&&I.ui.robot;
function $(id){return document.getElementById(id);}
var section=$("robot"),stage=$("rb-stage");
if(!section||!stage||!T)return;

var INK="#16140F",SUN="#FFC62B",LEAF="#0E5F47",SHEET="#FFFEFA";
var BODIES=["#FFC62B","#FFE08A","#F2946B","#F7C59F","#F9BDCB","#C9B8F0","#9FD0F2","#BFE3D0","#A9DDB8","#FFFEFA"];
var ACCENTS=["#0E5F47","#8C2F1B","#B8456A","#E5503C","#2F5DA8","#7A4FB5","#FFC62B"];
var HATS=["antenna","bell","toque","tarbouche","cap","bellhop","sprig","none"];
var EYES=["dot","happy","wink","hearts"];
var EXTRAS=["glasses","moustache","blush","headset","bowtie"];
var LETTER={glasses:"g",moustache:"m",blush:"b",headset:"h",bowtie:"t"};
var CHESTS=["heart","star","initial"];
var HEX=/^[0-9A-F]{6}$/;

function flags(letters){var o={};EXTRAS.forEach(function(k){o[k]=letters.indexOf(LETTER[k])>-1;});return o;}
function preset(body,accent,hat,eyes,letters,chest){var o=flags(letters);o.body=body;o.accent=accent;o.hat=hat;o.eyes=eyes;o.chest=chest;return o;}
var PRESETS=[
  preset(SUN,LEAF,"antenna","dot","b","heart"),
  preset("#F2946B","#8C2F1B","tarbouche","dot","m","star"),
  preset("#F9BDCB","#B8456A","toque","happy","b","heart"),
  preset("#BFE3D0","#0E5F47","sprig","dot","g","star"),
  preset("#9FD0F2","#E5503C","cap","wink","b","heart"),
  preset("#FFFEFA","#2F5DA8","bellhop","dot","ht","initial"),
  preset("#C9B8F0","#7A4FB5","none","hearts","b","heart"),
  preset("#F7C59F","#8C2F1B","toque","happy","gb","star")
];
var DEF=preset(SUN,LEAF,"antenna","dot","b","heart");DEF.kind=0;DEF.name="";
var S=copy(DEF),touched=false;

function copy(o){var c={};for(var k in o){c[k]=o[k];}return c;}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];});}
function pr(s){return T.presets[s.kind]||T.presets[0];}
function shownName(s){return s.name.trim()||pr(s).title;}
function place(s){return s.name.trim()||pr(s).inline;}
function initial(s){var src=s.name.trim()||pr(s).label,m=null;try{m=src.match(/[\p{L}\p{N}]/u);}catch(e){m=src.match(/[A-Za-z0-9]/);}return (m?m[0]:"M").toUpperCase();}
function star(cx,cy,R,r){var d="",i,a,q;for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;q=i%2?r:R;d+=(i?"L":"M")+(cx+q*Math.cos(a)).toFixed(2)+" "+(cy+q*Math.sin(a)).toFixed(2);}return d+"z";}

/* ---------- the Little Robot (plain, rounded head) ---------- */
function hatSvg(s,S_){
  var a=s.accent;
  function at(d){return '<g transform="translate(60 31)">'+d+'</g>';}
  switch(s.hat){
    case "antenna":return at('<path d="M0 0q-2 -9 5.500 -14" fill="none" '+S_+'/><circle cx="6.500" cy="-17.500" r="5.6" fill="'+SUN+'" '+S_+'/><circle class="rb-light" cx="6.500" cy="-17.500" r="3.3" fill="#fff" opacity="0"/>');
    case "bell":return '<g transform="translate(60 30)"><rect x="-2.5" y="-6" width="5" height="7" fill="'+INK+'"/><path d="M-10 -9a10 10 0 0 1 20 0z" fill="'+a+'" '+S_+'/><rect x="-13" y="-10" width="26" height="5.5" rx="2.75" fill="'+SUN+'" '+S_+'/><circle cx="0" cy="-22" r="2.6" fill="'+SUN+'" stroke="'+INK+'" stroke-width="2.6"/></g>';
    case "toque":return at('<path d="M-13 -8c-10 -3 -9 -18 2 -17c3 -9 19 -9 22 0c11 -1 12 14 2 17z" fill="'+SHEET+'" '+S_+'/><rect x="-13" y="-10" width="26" height="11" rx="2.5" fill="'+SHEET+'" '+S_+'/>');
    case "tarbouche":return at('<path d="M-13 1L-9.5 -19H9.5L13 1z" fill="#C9362C" '+S_+'/><path d="M0 -19q11 -6 15 4v6" fill="none" stroke="'+INK+'" stroke-width="2.6" stroke-linecap="round"/><rect x="12.6" y="-10" width="4.8" height="8" rx="1.5" fill="'+INK+'"/>');
    case "cap":return at('<path d="M-15 0a15 14 0 0 1 30 0z" fill="'+a+'" '+S_+'/><path d="M-19 0Q0 11 19 0Q0 3 -19 0z" fill="'+SHEET+'" '+S_+'/><circle cx="0" cy="-14" r="2.2" fill="'+SHEET+'" stroke="'+INK+'" stroke-width="2"/>');
    case "bellhop":return at('<g transform="rotate(-8)"><rect x="-13" y="-13" width="26" height="15" rx="3.5" fill="'+a+'" '+S_+'/><path d="M-11 -3.5H11" stroke="'+SUN+'" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-14" r="2.4" fill="'+SUN+'" stroke="'+INK+'" stroke-width="2.2"/></g>');
    case "sprig":return at('<path d="M0 2V-9" fill="none" '+S_+'/><path d="M0 -7q-13 -1 -15 -14q13 0 15 14z" fill="#3E9B6E" '+S_+'/><path d="M0 -10q13 -3 13 -16q-12 2 -13 16z" fill="#3E9B6E" '+S_+'/>');
  }
  return "";
}
function faceSvg(s){
  var x1=49,x2=71,y=55,r=6.2,f="";
  if(s.blush)f+='<ellipse cx="45" cy="64" rx="5" ry="3" fill="#EE7F97" opacity=".75"/><ellipse cx="75" cy="64" rx="5" ry="3" fill="#EE7F97" opacity=".75"/>';
  if(s.glasses)f+='<circle cx="'+x1+'" cy="'+y+'" r="10.3" fill="#fff" fill-opacity=".5" stroke="'+INK+'" stroke-width="3"/><circle cx="'+x2+'" cy="'+y+'" r="10.3" fill="#fff" fill-opacity=".5" stroke="'+INK+'" stroke-width="3"/><path d="M'+(x1-10.3)+' '+y+'h-4.5M'+(x2+10.3)+' '+y+'h4.5" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/>';
  function dot(x){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+INK+'"/><circle cx="'+(x+2)+'" cy="'+(y-2.2)+'" r="2.1" fill="#fff"/><circle cx="'+(x-2)+'" cy="'+(y+2.2)+'" r="1" fill="#fff"/>';}
  function arc(x){return '<path d="M'+(x-6)+' '+(y+2)+'q6 -9 12 0" fill="none" stroke="'+INK+'" stroke-width="3.8" stroke-linecap="round"/>';}
  function heart(x){return '<path d="M'+x+' '+(y+5.5)+'l-6 -6a3.7 3.7 0 0 1 6 -3.9a3.7 3.7 0 0 1 6 3.9z" fill="#E5503C" stroke="'+INK+'" stroke-width="2" stroke-linejoin="round"/>';}
  var L=s.eyes==="happy"?arc(x1):s.eyes==="hearts"?heart(x1):dot(x1);
  var R=(s.eyes==="happy"||s.eyes==="wink")?arc(x2):s.eyes==="hearts"?heart(x2):dot(x2);
  f+='<g class="rb-eyes">'+L+R+'</g>';
  if(s.moustache)f+='<path d="M60 65q-6 -6 -13 0q-2 2 -3.5 1q2.5 6 8.500 5q5.500 -1 8 -6z" fill="'+INK+'"/><path d="M60 65q6 -6 13 0q2 2 3.500 1q-2.500 6 -8.500 5q-5.500 -1 -8 -6z" fill="'+INK+'"/>';
  else f+='<path d="M55 65q5 5 10 0" fill="none" stroke="'+INK+'" stroke-width="3.6" stroke-linecap="round"/>';
  return f;
}
function chestSvg(s){
  if(s.chest==="star")return '<path d="'+star(60,97.3,6.4,2.8)+'" fill="'+SHEET+'" stroke="'+INK+'" stroke-width="2.2" stroke-linejoin="round"/>';
  if(s.chest==="initial")return '<text x="60" y="102" text-anchor="middle" font-family="\'Bricolage Grotesque\',Rubik,Arial,sans-serif" font-weight="800" font-size="14" fill="'+INK+'">'+esc(initial(s))+'</text>';
  return '<path d="M60 102l-5.2 -5.2a3.2 3.2 0 0 1 5.2 -3.4a3.2 3.2 0 0 1 5.2 3.4z" fill="'+SHEET+'" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/>';
}
/* crop: undefined (whole robot) or "head" */
function robot(s,crop){
  var b=s.body,a=s.accent,S_='stroke="'+INK+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',g="";
  if(crop!=="head"){
    g+='<rect x="46" y="105" width="12" height="10" rx="4.5" fill="'+a+'" '+S_+'/><rect x="62" y="105" width="12" height="10" rx="4.5" fill="'+a+'" '+S_+'/>';
    g+='<rect x="32" y="88" width="13" height="15" rx="6.5" fill="'+b+'" '+S_+'/><rect x="75" y="88" width="13" height="15" rx="6.5" fill="'+b+'" '+S_+'/>';
    g+='<rect x="54" y="79" width="12" height="8" fill="'+INK+'"/><rect x="43" y="85" width="34" height="24" rx="9" fill="'+b+'" '+S_+'/>'+chestSvg(s);
  }
  g+='<rect x="14" y="46" width="12" height="20" rx="5.5" fill="'+a+'" '+S_+'/><rect x="94" y="46" width="12" height="20" rx="5.5" fill="'+a+'" '+S_+'/>';
  g+='<rect x="24" y="30" width="72" height="52" rx="22" fill="'+b+'" '+S_+'/><rect x="33" y="38" width="54" height="36" rx="15" fill="'+SHEET+'" '+S_+'/>';
  g+='<g class="rb-hat">'+hatSvg(s,S_)+'</g>'+faceSvg(s);
  if(s.headset)g+='<path d="M100 63q3 17 -14 15" fill="none" stroke="'+INK+'" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="84" cy="78" rx="4.8" ry="3.5" fill="'+a+'" stroke="'+INK+'" stroke-width="2.6"/>';
  if(s.bowtie&&crop!=="head")g+=bowtie(a);
  return '<svg viewBox="'+(crop==="head"?"8 -2 104 90":"0 0 120 120")+'" aria-hidden="true" focusable="false">'+g+'</svg>';
}
function bowtie(a){return '<path d="M60 84.500l-9 -5v10zM60 84.500l9 -5v10z" fill="'+a+'" stroke="'+INK+'" stroke-width="2.8" stroke-linejoin="round"/><circle cx="60" cy="84.500" r="2.6" fill="'+a+'" stroke="'+INK+'" stroke-width="2.2"/>';}
function sized(svg,w,h){return svg.replace("<svg ",'<svg width="'+w+'" height="'+h+'" ');}

/* ---------- code, link, restore ---------- */
function hex(c){return c.replace("#","").toUpperCase();}
function extrasCode(s){var x=EXTRAS.filter(function(k){return s[k];}).map(function(k){return LETTER[k];}).join("");return x||"0";}
function code(){return [hex(S.body),hex(S.accent),S.hat,S.eyes,extrasCode(S),S.chest].join("-");}
function link(){return location.href.split(/[?#]/)[0]+"?r="+code()+"#robot";}
function restore(){
  var raw=null,p,x,n;
  try{raw=new URLSearchParams(location.search).get("r");}catch(e){}
  if(!raw)return;
  p=raw.split("-");
  if(p.length!==6||!HEX.test(p[0])||!HEX.test(p[1])||HATS.indexOf(p[2])<0||EYES.indexOf(p[3])<0||!/^(0|(?=.)g?m?b?h?t?)$/.test(p[4])||CHESTS.indexOf(p[5])<0)return;
  touched=true;S.kind=0;S.body="#"+p[0];S.accent="#"+p[1];S.hat=p[2];S.eyes=p[3];S.chest=p[5];
  for(n=0;n<EXTRAS.length;n++){x=EXTRAS[n];S[x]=p[4].indexOf(LETTER[x])>-1;}
}

/* ---------- the page ---------- */
var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var bench=$("rb-bench"),btn=$("rb-robot"),art=$("rb-art"),ding=$("rb-ding"),whoName=$("rb-who-name"),bubble=$("rb-bubble"),pic=$("rb-pic"),nameIn=$("rb-name"),own=$("rb-own"),panel=$("rb-panel"),door2=$("rb-door2");

function chips(box,list,setKey,toggle){
  box.innerHTML=list.map(function(v){
    var label=T[toggle?"extras":setKey==="hat"?"hats":setKey==="eyes"?"eyes":"chest"][v];
    return '<button class="rb-chip" type="button" '+(toggle?'data-rb-toggle="':'data-rb-set="'+setKey+'" data-rb-val="')+v+'"><span class="rb-pv"></span><span class="rb-lbl">'+esc(label)+'</span></button>';
  }).join("");
}
function build(){
  $("rb-presets").innerHTML=PRESETS.map(function(p,i){return '<button class="rb-preset" type="button" data-rb-preset="'+i+'"><span class="rb-pv"></span><span class="rb-lbl">'+esc(T.presets[i].label)+'</span></button>';}).join("");
  $("rb-g-body").innerHTML=BODIES.map(function(c,i){return '<button class="rb-sw" type="button" data-rb-set="body" data-rb-val="'+c+'" style="background:'+c+'" aria-label="'+esc(T.colourN.replace("{n}",i+1))+'"></button>';}).join("")+'<label class="rb-sw rb-own" aria-label="'+esc(T.ownColour)+'">+<input type="color" id="rb-own" value="#ffc62b"></label>';
  $("rb-g-accent").innerHTML=ACCENTS.map(function(c,i){return '<button class="rb-sw" type="button" data-rb-set="accent" data-rb-val="'+c+'" style="background:'+c+'" aria-label="'+esc(T.colourN.replace("{n}",i+1))+'"></button>';}).join("");
  chips($("rb-g-hat"),HATS,"hat");
  chips($("rb-g-eyes"),EYES,"eyes");
  chips($("rb-g-extras"),EXTRAS,"",true);
  chips($("rb-g-chest"),CHESTS,"chest");
  own=$("rb-own");
  nameIn.placeholder=T.placeholder;
  btn.setAttribute("aria-label",T.tap);
  ding.textContent=T.beep;
}
function all(sel){return Array.prototype.slice.call(section.querySelectorAll(sel));}
function render(pop){
  var s=S,custom=BODIES.indexOf(s.body)<0;
  art.innerHTML=robot(s);
  if(pop){btn.classList.remove("rb-pop");void btn.offsetWidth;btn.classList.add("rb-pop");}
  whoName.textContent=shownName(s);
  bubble.textContent=T.hello.replace("{place}",function(){return place(s);});
  pic.style.background=s.body==="#FFFEFA"?"#F5F2EA":s.body+"55";
  pic.innerHTML=sized(robot(s,"head"),34,29);
  all("[data-rb-preset]").forEach(function(b){
    var i=+b.getAttribute("data-rb-preset"),p=PRESETS[i],t=copy(p);t.kind=i;t.name="";
    b.querySelector(".rb-pv").innerHTML=robot(t);
    b.setAttribute("aria-pressed",String(Object.keys(p).every(function(k){return s[k]===p[k];})));
  });
  all("[data-rb-set]").forEach(function(b){
    var k=b.getAttribute("data-rb-set"),v=b.getAttribute("data-rb-val"),pv=b.querySelector(".rb-pv"),t;
    b.setAttribute("aria-pressed",String(s[k]===v));
    if(!pv)return;
    if(k==="chest"){t=copy(s);t.chest=v;pv.innerHTML='<svg viewBox="40 82 40 30" aria-hidden="true" focusable="false"><rect x="43" y="85" width="34" height="24" rx="9" fill="'+s.body+'" stroke="'+INK+'" stroke-width="3"/>'+chestSvg(t)+'</svg>';}
    else{t=copy(s);t[k]=v;pv.innerHTML=robot(t,"head");}
  });
  all("[data-rb-toggle]").forEach(function(b){
    var k=b.getAttribute("data-rb-toggle"),t;
    b.setAttribute("aria-pressed",String(!!s[k]));
    if(k==="bowtie"){b.querySelector(".rb-pv").innerHTML='<svg viewBox="40 71 40 27" aria-hidden="true" focusable="false">'+bowtie(s.accent)+'</svg>';}
    else{t=copy(s);t[k]=true;b.querySelector(".rb-pv").innerHTML=robot(t,"head");}
  });
  if(own){own.parentNode.classList.toggle("rb-picked",custom);own.parentNode.style.background=custom?s.body:"";if(custom)own.value=s.body.toLowerCase();}
}

function valid(k,v){
  if(k==="body"||k==="accent")return /^#[0-9A-F]{6}$/.test(v);
  var list={hat:HATS,eyes:EYES,chest:CHESTS}[k];
  return !!list&&list.indexOf(v)>-1;
}
function setOpen(open){
  panel.hidden=!open;
  door2.setAttribute("aria-expanded",open?"true":"false");
  bench.classList.toggle("rb-open",open);
}
var beepTimer=0;
function tap(){
  btn.classList.remove("rb-ring");void btn.offsetWidth;
  if(reduced){btn.classList.add("rb-beep");clearTimeout(beepTimer);beepTimer=setTimeout(function(){btn.classList.remove("rb-beep");},1400);}
  else btn.classList.add("rb-ring");
}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function yes(p){return Math.random()<p;}

section.addEventListener("click",function(e){
  var t=e.target.closest("button"),i,k,v;
  if(!t)return;
  if(t.hasAttribute("data-rb-preset")){i=+t.getAttribute("data-rb-preset");var p=PRESETS[i];if(!p)return;for(k in p){S[k]=p[k];}S.kind=i;touched=true;render(true);}
  else if(t.hasAttribute("data-rb-set")){k=t.getAttribute("data-rb-set");v=t.getAttribute("data-rb-val");if(valid(k,v)){S[k]=v;touched=true;render(true);}}
  else if(t.hasAttribute("data-rb-toggle")){k=t.getAttribute("data-rb-toggle");if(EXTRAS.indexOf(k)>-1){S[k]=!S[k];touched=true;render(true);}}
  else if(t.id==="rb-surprise"){
    touched=true;S.kind=0;S.body=pick(BODIES);S.accent=pick(ACCENTS);S.hat=pick(HATS);S.eyes=pick(EYES);
    S.glasses=yes(.3);S.moustache=yes(.25);S.blush=yes(.6);S.headset=yes(.25);S.bowtie=yes(.3);S.chest=pick(CHESTS);
    render(true);
  }
  else if(t.id==="rb-reset"){S=copy(DEF);touched=false;nameIn.value="";render(true);}
  else if(t.id==="rb-robot"){tap();}
  else if(t.id==="rb-door2"){setOpen(panel.hidden);}
});
section.addEventListener("input",function(e){
  if(e.target.id==="rb-name"){S.name=e.target.value;touched=true;render(false);}
  else if(e.target.id==="rb-own"){var v=String(e.target.value).toUpperCase();if(valid("body",v)){S.body=v;touched=true;render(false);}}
});

build();
restore();
setOpen(false);
render(false);
window.MytoRobot={state:function(){return copy(S);},code:code,link:link,touched:function(){return touched;}};
})();
