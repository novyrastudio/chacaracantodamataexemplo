const hdr=document.querySelector('.top'),btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
addEventListener('scroll',()=>hdr.classList.toggle('solid',scrollY>40),{passive:true});
btn.onclick=()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)};
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');btn.setAttribute('aria-expanded',false)});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('section:not(.hero) h2,.zone,.ev,.ph,.card-light,.card-dark').forEach(el=>{el.classList.add('reveal');io.observe(el)});}
const lb=document.getElementById('lb'),phs=[...document.querySelectorAll('button.ph')];let i=0;
const show=n=>{i=(n+phs.length)%phs.length;const im=phs[i].querySelector('img');lb.querySelector('img').src=im.src;lb.querySelector('img').alt=im.alt;lb.querySelector('p').textContent=phs[i].querySelector('span').textContent};
phs.forEach((p,n)=>p.onclick=()=>{show(n);lb.showModal()});
lb.querySelector('.lb-prev').onclick=()=>show(i-1);lb.querySelector('.lb-next').onclick=()=>show(i+1);lb.querySelector('.lb-x').onclick=()=>lb.close();
lb.onclick=e=>{if(e.target===lb)lb.close()};
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
const f=document.getElementById('form');
document.querySelectorAll('[data-ev]').forEach(a=>a.addEventListener('click',()=>{const o=[...f.evento.options].find(o=>o.text===a.dataset.ev);if(o)f.evento.value=o.text}));
f.onsubmit=e=>{e.preventDefault();const err=f.querySelector('.err');if(!f.nome.value.trim()){err.hidden=false;f.nome.focus();return}err.hidden=true;
 const d=f.semdata.checked?'a definir':f.data.value?new Date(f.data.value+'T12:00').toLocaleDateString('pt-BR'):'a combinar';
 const t=`Olá! Sou ${f.nome.value.trim()}. Quero um orçamento na Chácara Canto da Mata.\nEvento: ${f.evento.value||'a definir'}\nData: ${d}\nConvidados: ${f.pessoas.value||'a definir'}\nTelefone: ${f.tel.value||'este número'}`;
 window.open('https://wa.me/5527996050662?text='+encodeURIComponent(t),'_blank','noopener')};
