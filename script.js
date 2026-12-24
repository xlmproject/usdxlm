const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('copyIssuer')?.addEventListener('click',async()=>{const value=document.getElementById('issuer').textContent;const button=document.getElementById('copyIssuer');try{await navigator.clipboard.writeText(value);button.textContent='COPIED';}catch{button.textContent='SELECT ADDRESS';}setTimeout(()=>button.textContent='COPY',1800);});
