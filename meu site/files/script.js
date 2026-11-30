import Lenis from "lenis";
const FB=16,BW=1920,CO=.6666;
function grid(){const w=innerWidth,r=((BW-w)/BW)*100*CO,s=FB-FB*r/100;s>FB?document.documentElement.style.fontSize=s+"px":document.documentElement.style.removeProperty("font-size")}
grid();addEventListener("resize",grid);
const lenis=new Lenis({smoothWheel:true});window.lenis=lenis;
(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0);
const $=s=>document.querySelector(s),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const siteHeader=document.querySelector("header");
let headerTick=false;
function updateHeader(){siteHeader.classList.toggle("scrolled",window.scrollY>48);headerTick=false}
addEventListener("scroll",()=>{if(!headerTick){requestAnimationFrame(updateHeader);headerTick=true}},{passive:true});
updateHeader();
// marquee
const words=["Site Claro","Landing Page Direta","Marca Própria","Contato Fácil","Código Limpo"];
$("#trk").innerHTML=[...words,...words].map(w=>`<span>${w}</span>`).join("");
// split big name into letters
[["#l1",0],["#l2",240]].forEach(([s,d])=>{const el=$(s),t=el.textContent;el.innerHTML=[...t].map((c,i)=>`<span class="ch" style="--dl:${2500+d+i*52}ms">${c}</span>`).join("")});
document.querySelectorAll("[data-h]").forEach((el,i)=>el.firstElementChild.style.setProperty("--dl",2700+i*80+"ms"));
$("#hd").style.setProperty("--dl","2900ms");$("#cue").style.setProperty("--dl","3400ms");
// preload
lenis.stop();scrollTo(0,0);
const pre=$("#pre"),cnt=$("#cnt");
function startHero(){document.body.classList.add("go");document.querySelectorAll("[data-h]").forEach(e=>e.classList.add("on"));$("#hd").classList.add("go");$("#cue").classList.add("go")}
if(reduce){pre.remove();lenis.start();document.body.classList.add("go");document.querySelectorAll(".ln,.fu").forEach(e=>e.classList.add("on"))}
else{const t0=performance.now();
 (function tick(n){const p=Math.min((n-t0)/2000,1);cnt.textContent=Math.round(p*100);
  if(p<1)return requestAnimationFrame(tick);
  pre.classList.add("fade");setTimeout(()=>{pre.classList.add("wipe");setTimeout(()=>{pre.classList.add("done");pre.setAttribute("aria-hidden","true");lenis.start()},650)},500)})(t0);
 // hero sequencing is timed from page load (REVEAL_DELAY baseline 2500ms)
 startHero();}
// in-view
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}));
document.querySelectorAll("[data-r],.fu:not(#hd):not(#cue)").forEach(e=>io.observe(e));
document.querySelectorAll("[data-r]").forEach(h=>{const l=h.querySelector(".ln");io.observe(l)});
// nav
const bg=$("#bg"),menu=$("#menu");
function tog(o){bg.classList.toggle("open",o);menu.classList.toggle("open",o);o?lenis.stop():lenis.start()}
bg.onclick=()=>tog(!menu.classList.contains("open"));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const h=a.getAttribute("href"),t=h==="#top"?0:$(h);e.preventDefault();if(menu.classList.contains("open")){bg.classList.remove("open");menu.classList.remove("open")}lenis.start();lenis.scrollTo(t)}));
// FAQ
const faq=[
["O que a StorageOne.dev faz?","Desenvolvimento web","Criamos sites e landing pages para pessoas e negócios que querem apresentar melhor o que fazem e facilitar o contato com clientes."],
["Como começa um projeto?","Primeiro passo","Com uma conversa. Entendemos o seu negócio, o público e o objetivo da página antes de desenhar qualquer coisa."],
["Vocês usam modelos prontos?","Identidade visual","Cada projeto é pensado a partir da sua marca. A ideia é que o site tenha cara de quem você é, não de template."],["Em quanto tempo o site fica pronto e vai ao ar?","Prazo do projeto","Na maioria dos projetos, o site fica pronto em cerca de duas semanas. Esse prazo conta a partir do alinhamento inicial e pode variar um pouquinho conforme o tamanho do projeto e o tempo das revisões. A gente combina cada etapa com você para que tudo avance com clareza e sem surpresas."]];
const vl=$("#vl"),qt=$("#qt"),qf=$("#qf");
vl.innerHTML=faq.map((f,i)=>`<li><button class="vb" data-i="${i}"><span class="i">0${i+1}</span><span class="t">${f[0]}<span class="r">${f[1]}</span></span><span class="k"></span></button></li>`).join("");
let cur=-1;
function set(i){if(i===cur)return;cur=i;const panel=document.querySelector("#duvidas .panel");panel.classList.remove("answer-in");void panel.offsetWidth;panel.classList.add("answer-in");vl.querySelectorAll(".vb").forEach((b,j)=>b.classList.toggle("act",j===i));
 qt.innerHTML="“"+faq[i][2].split(" ").map((w,k)=>`<span class="w" style="--i:${k}">${w}</span>`).join(" ")+"”";qf.textContent=faq[i][0]+" — "+faq[i][1]}
vl.querySelectorAll(".vb").forEach(b=>{const i=+b.dataset.i;["mouseenter","focus","click"].forEach(ev=>b.addEventListener(ev,()=>set(i)))});
set(0);
