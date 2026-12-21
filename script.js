document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.site-header nav').classList.toggle('open'));document.querySelectorAll('.site-header nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.site-header nav').classList.remove('open')));document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.service-card').forEach(c=>c.style.display=(b.dataset.filter==='All'||c.dataset.cat===b.dataset.filter)?'':'none')}));
const serviceModal=document.getElementById('serviceModal'), serviceModalContent=document.getElementById('serviceModalContent');
function closeServiceModal(){serviceModal.classList.remove('show');serviceModal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');serviceModalContent.innerHTML='';}
document.querySelectorAll('.service-toggle').forEach(button=>button.addEventListener('click',()=>{
 const card=button.closest('.service-card'), details=card.querySelector('.service-details');
 const title=card.querySelector('h3')?.textContent||'Service details';
 serviceModalContent.innerHTML='<div class="modal-eyebrow">STORY ALCHEMIST · SERVICE DETAILS</div><h2 id="modalServiceTitle">'+title+'</h2>'+details.innerHTML;
 serviceModal.classList.add('show');serviceModal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
 serviceModal.querySelector('.service-modal-close').focus();
}));
serviceModal.querySelectorAll('[data-modal-close]').forEach(el=>el.addEventListener('click',closeServiceModal));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&serviceModal.classList.contains('show'))closeServiceModal();});
