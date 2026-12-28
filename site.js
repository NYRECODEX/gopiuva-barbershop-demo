(function(){
"use strict";
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
document.documentElement.classList.add("js");
/* Menu */
var M=$("#menu");$(".abre").onclick=function(){M.showModal()};$(".fecha").onclick=function(){M.close()};
M.addEventListener("click",function(e){if(e.target.closest("a"))M.close()});
/* Dúvidas */
$$(".q button").forEach(function(b){b.onclick=function(){var a=b.getAttribute("aria-expanded")==="true";$$(".q button").forEach(function(o){o.setAttribute("aria-expanded","false")});b.setAttribute("aria-expanded",String(!a))}});
/* Abas de procedimentos */
var T=$$("[role=tab]");
function aba(i,f){T.forEach(function(t,k){var s=k===i;t.setAttribute("aria-selected",String(s));t.tabIndex=s?0:-1;$("#"+t.getAttribute("aria-controls")).hidden=!s});if(f)T[i].focus()}
T.forEach(function(t,i){t.onclick=function(){aba(i)};t.onkeydown=function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();aba((i+d+T.length)%T.length,1)}}});
if(T.length)aba(0);
/* Ficha do Google: hoje ou cuidada */
$$(".alt button").forEach(function(b){b.onclick=function(){$$(".alt button").forEach(function(o){o.setAttribute("aria-pressed",String(o===b))});$$(".g-alt .fi").forEach(function(f){f.classList.toggle("on",f.id===b.getAttribute("data-f"))})}});
/* Botão flutuante: some quando já há um botão igual na tela */
var fl=$("#flu"),al=$$("[data-cta]"),v=[];
if("IntersectionObserver" in window){var o=new IntersectionObserver(function(x){x.forEach(function(e){v[al.indexOf(e.target)]=e.isIntersecting});fl.classList.toggle("on",!v.some(Boolean))});al.forEach(function(a){o.observe(a)})}else fl.classList.add("on");
/* Atalho para as aberturas: troca o texto de uma mensagem do WhatsApp */
var I=$$(".sv").map(function(e){return{k:e.dataset.k,n:e.dataset.n,m:+e.dataset.m,p:+e.dataset.p}});
window.NC={itens:I,real:function(v){return "R$ "+v.toLocaleString("pt-BR",{minimumFractionDigits:v%1?2:0})},tempo:function(m){return m<60?m+" min":Math.floor(m/60)+"h"+(m%60?String(m%60).padStart(2,"0"):"")},lista:function(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a[a.length-1]},$:$,$$:$$,calmo:matchMedia("(prefers-reduced-motion: reduce)").matches,zap:function(a,t){a.href=a.href.split("?")[0]+"?text="+encodeURIComponent(t)}};
})();

/* Abertura desta barbearia */
(function(){var $=NC.$,c=$("#deg"),x=c.getContext("2d"),F=[],A=50,Z=0,alvo=50,mexeu=false,raf;
/* perfil virado para a esquerda, num quadro de 600 x 600 */
var cab=new Path2D("M300 60C420 54 508 130 512 250C514 330 484 372 470 420C462 456 468 510 486 560L262 560C264 530 262 512 246 506C214 510 176 516 160 498C148 482 158 466 150 452C140 444 138 436 146 428C134 420 134 410 142 402C146 390 118 384 112 372C112 358 142 330 146 302C140 276 140 250 148 222C168 118 226 64 300 60Z");
var cbl=new Path2D("M176 214C196 116 250 48 330 46C440 46 522 134 522 250C522 318 500 366 482 404C452 400 430 384 418 350C414 322 392 306 366 312C350 318 344 336 342 366L322 366C322 326 318 288 300 262C264 252 214 246 176 214Z");
for(var i=0;i<5200;i++)F.push([130+Math.random()*400,40+Math.random()*370,Math.random(),Math.random()]);F=null||F;
function tam(){var d=Math.min(devicePixelRatio||1,2),w=c.clientWidth;c.width=c.height=w*d;x.setTransform(c.width/600,0,0,c.width/600,0,0);F.forEach(function(f){f[4]=0});x.save();x.setTransform(1,0,0,1,0,0);F.forEach(function(f){f[4]=x.isPointInPath(cbl,f[0],f[1])});x.restore();des()}
function des(){x.clearRect(0,0,600,600);x.fillStyle="#b98b6d";x.fill(cab);var topo=300-A*1.900,fim=topo+96;
x.save();x.clip(cbl);var g=x.createLinearGradient(0,topo-30,0,fim+30);g.addColorStop(0,"rgba(24,20,19,.92)");g.addColorStop(1,"rgba(24,20,19,"+(Z*.13+.03)+")");x.fillStyle=g;x.fillRect(0,0,600,600);x.restore();
x.lineCap="round";F.forEach(function(f){if(!f[4])return;var t=Math.max(0,Math.min(1,(f[1]-topo)/(fim-topo))),l=(1-t)*24+Z*2.200;if(f[2]<t*(.86-Z*.13)||l<1.500)return;var a=2.700+(f[1]-240)*.0032+(f[3]-.5)*.5;x.strokeStyle=f[3]>.72?"#4b3f3a":"#181413";x.lineWidth=1.700;x.globalAlpha=1-t*.35;x.beginPath();x.moveTo(f[0],f[1]);x.lineTo(f[0]+Math.cos(a)*l,f[1]-Math.sin(a)*l*.6);x.stroke()});x.globalAlpha=1;
/* orelha, olho e linha da régua */
x.fillStyle="#b98b6d";x.strokeStyle="#7c5641";x.lineWidth=4;var o=new Path2D("M352 330C370 300 412 304 414 342C416 376 392 392 384 416C376 432 356 426 356 402C356 380 344 352 352 330Z");x.fill(o);x.stroke(o);x.stroke(new Path2D("M370 340C384 326 402 336 398 356C394 370 380 374 378 390"));x.strokeStyle="#181413";x.lineWidth=6;x.stroke(new Path2D("M168 282C182 270 202 270 214 280"));x.lineWidth=4;x.stroke(new Path2D("M176 312C188 304 200 306 208 314M156 452C168 454 178 452 186 446"));
x.strokeStyle="#a80f17";x.lineWidth=3;x.setLineDash([9,8]);x.beginPath();x.moveTo(300,topo+48);x.lineTo(588,topo+48);x.stroke();x.setLineDash([]);x.fillStyle="#a80f17";x.beginPath();x.moveTo(594,topo+34);x.lineTo(566,topo+48);x.lineTo(594,topo+62);x.fill()}
function txt(){var v=+$("#alt").value,n=v<34?"baixo":v<67?"médio":"alto",z=["zero","número 1","número 2","número 3"][+$("#zer").value];$("#an").textContent=n;$("#zn").textContent=z;$("#alt").setAttribute("aria-valuetext",n);$("#zer").setAttribute("aria-valuetext",z);NC.zap($("#ir"),"Olá! Vim pelo site e quero agendar um degradê "+n+", com máquina "+z+" embaixo. Quais horários vocês têm?")}
function v(){Z=+$("#zer").value;alvo=A=+$("#alt").value;txt();des()}
["#alt","#zer"].forEach(function(s){$(s).addEventListener("input",function(){mexeu=true;v()})});addEventListener("resize",tam);tam();txt();
if(!NC.calmo){var t=0;setTimeout(function s(){if(mexeu)return;t+=.03;A=50+Math.sin(t*Math.PI)*45;$("#alt").value=A;des();txt();if(t<2)setTimeout(s,32)},700)}})();