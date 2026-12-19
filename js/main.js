// Header shadow on scroll
const header=document.querySelector('.header');
window.addEventListener('scroll',()=>{
  if(window.scrollY>20)header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// Mobile menu
const burger=document.querySelector('.burger');
const menu=document.querySelector('.mobile-menu');
if(burger){
  burger.addEventListener('click',()=>menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
}

// Scroll reveal
const io=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach((el,i)=>{
  el.style.transitionDelay=(i%3*0.08)+'s';
  io.observe(el);
});

// Contact form (front-end only demo)
const form=document.querySelector('#quoteForm');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const note=document.querySelector('#formNote');
    note.textContent='Thank you — your request has been received. We\u2019ll respond shortly.';
    form.reset();
  });
}

/* ===== Heavy motion ===== */
// Hero intro reveal
function markLoaded(){document.body.classList.add('loaded');}
window.addEventListener('load',markLoaded);
document.addEventListener('DOMContentLoaded',()=>setTimeout(markLoaded,60));

// Directional reveals
const io2=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target);}});},{threshold:.15});
document.querySelectorAll('.reveal-l,.reveal-r').forEach(el=>io2.observe(el));

// Count-up stats
function countUp(el){
  const m=el.textContent.trim().match(/^(\d+)([\s\S]*)$/); if(!m) return;
  const target=parseInt(m[1],10), suffix=m[2], dur=1500; let start=null;
  function step(ts){ if(!start)start=ts; const p=Math.min(1,(ts-start)/dur);
    el.textContent=Math.round(target*(1-Math.pow(1-p,3)))+suffix; if(p<1)requestAnimationFrame(step); }
  requestAnimationFrame(step);
}
const io3=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){countUp(e.target);io3.unobserve(e.target);}});},{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>io3.observe(el));

// Scroll-driven: parallax, statement words, horizontal gallery
const pEls=[].slice.call(document.querySelectorAll('[data-parallax]'));
const stmt=document.querySelector('.stmt');
const stmtWords=stmt?[].slice.call(stmt.querySelectorAll('.w')):[];
const hTrack=document.querySelector('.hgal__track');
const hRail=document.querySelector('.hgal__rail');
const hCards=hRail?[].slice.call(hRail.querySelectorAll('.hgal__card')):[];
let sraf=0;
function onScroll(){
  sraf=0; const vh=window.innerHeight;
  pEls.forEach(el=>{ const r=el.getBoundingClientRect(); const sp=parseFloat(el.dataset.parallax)||.1;
    const off=(r.top+r.height/2-vh/2)*-sp; el.style.transform='translate3d(0,'+off.toFixed(1)+'px,0)'; });
  if(stmt&&stmtWords.length){ const r=stmt.getBoundingClientRect();
    const prog=(vh*0.82-r.top)/(r.height+vh*0.35); const lit=Math.max(0,Math.min(1,prog))*stmtWords.length;
    stmtWords.forEach((w,i)=>{ const o=Math.max(.14,Math.min(1,lit-i+1)); w.style.color='rgba(0,0,0,'+o.toFixed(2)+')'; }); }
  if(hTrack&&hRail&&window.innerWidth>900){
    const r=hTrack.getBoundingClientRect();
    const p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-vh)));
    const max=Math.max(0,hRail.scrollWidth-window.innerWidth);
    const railX=-max*p;
    hRail.style.transform='translate3d('+railX.toFixed(1)+'px,0,0)';
    const vw=window.innerWidth;
    for(var ci=0;ci<hCards.length;ci++){
      var c=hCards[ci];
      var cx=c.offsetLeft+c.offsetWidth/2+railX;   // card centre in viewport X
      var d=(cx-vw/2)/vw;                           // -0.5..0.5 across the screen
      var ad=Math.abs(d);
      var op=Math.max(.12,Math.min(1,1-(ad-0.24)*2.4));   // fade near edges
      var sc=Math.max(.84,1-Math.max(0,ad-0.05)*0.22);     // shrink toward edges
      var tx=d*46;                                          // drift in from left/right
      c.style.opacity=op.toFixed(3);
      c.style.transform='translateX('+tx.toFixed(1)+'px) scale('+sc.toFixed(3)+')';
    }
  }
}
function sreq(){ if(!sraf) sraf=requestAnimationFrame(onScroll); }
window.addEventListener('scroll',sreq,{passive:true});
window.addEventListener('resize',sreq);
onScroll();

/* ===== Hero scroll-expand (bento -> fullscreen image) ===== */
(function(){
  var sec=document.getElementById('xhero'); if(!sec) return;
  var track=sec.querySelector('.xhero-track');
  var hero=sec.querySelector('.bt--hero');
  var full=sec.querySelector('.xhero-full');
  var tiles=[].slice.call(sec.querySelectorAll('.bt')).filter(function(t){return t!==hero;});
  var raf=0;
  function ease(x){return x*x*(3-2*x);}
  function render(){
    raf=0;
    var r=track.getBoundingClientRect(), vh=window.innerHeight, vw=window.innerWidth;
    var p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-vh)));
    var e=ease(Math.min(1,p/0.72));
    var hr=hero.getBoundingClientRect();
    var top=Math.max(0,hr.top)*(1-e), left=Math.max(0,hr.left)*(1-e),
        right=Math.max(0,vw-hr.right)*(1-e), bottom=Math.max(0,vh-hr.bottom)*(1-e), rad=14*(1-e);
    full.style.clipPath='inset('+top.toFixed(1)+'px '+right.toFixed(1)+'px '+bottom.toFixed(1)+'px '+left.toFixed(1)+'px round '+rad.toFixed(1)+'px)';
    var fade=Math.min(1,Math.max(0,(e-0.05)/0.5));
    for(var i=0;i<tiles.length;i++) tiles[i].style.opacity=(1-fade).toFixed(3);
  }
  function req(){ if(!raf) raf=requestAnimationFrame(render); }
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',req);
  window.addEventListener('load',render);
  render();
})();
