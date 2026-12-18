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
