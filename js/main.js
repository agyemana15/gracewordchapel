document.addEventListener('DOMContentLoaded',()=>{
  try{ initMenu(); initForms(); }catch(e){ console.error('Load error:',e); alert('Sorry, page failed to load. Please refresh.'); }
});
function initMenu(){
  try{
    const h=document.getElementById('hamburger'), m=document.getElementById('navMenu'), c=document.getElementById('closeMenu');
    if(!h||!m) return;
    h.addEventListener('click',()=>{ try{ m.classList.add('active'); }catch(e){ console.error(e);} });
    if(c) c.addEventListener('click',()=>m.classList.remove('active'));
    document.querySelectorAll('.nav-menu a').forEach(a=>a.addEventListener('click',()=>m.classList.remove('active')));
  }catch(e){ console.error('Menu error:',e); }
}
function initForms(){
  try{
    document.querySelectorAll('[data-max]').forEach(el=>{
      try{
        const counter=document.createElement('small'); counter.className='char-counter'; el.after(counter);
        const up=()=>{ try{ counter.textContent=`${el.value.length} / ${el.getAttribute('data-max')} characters`; }catch(e){} };
        el.addEventListener('input',up); up();
      }catch(e){}
    });
    const cf=document.getElementById('contactForm');
    if(cf) cf.addEventListener('submit',(e)=>{
      try{
        e.preventDefault();
        const name=cf.querySelector('[name="name"]'), email=cf.querySelector('[name="email"]'), phone=cf.querySelector('[name="phone"]'), msg=cf.querySelector('[name="message"]');
        let ok=true; [name,email,phone,msg].forEach(clearError);
        if(!isValidName(name.value)){ showError(name,'Name must be 3-50 letters only.'); ok=false; }
        if(!isValidEmail(email.value)){ showError(email,'Enter valid email like name@email.com (max 100).'); ok=false; }
        if(phone.value && !isValidPhone(phone.value)){ showError(phone,'Phone must be 0596477776 or +233596477776.'); ok=false; }
        if(!isValidMessage(msg.value)){ showError(msg,'Message must be 10-500 chars, no links or < >.'); ok=false; }
        if(!ok) return; alert('Thank you! Your message was received.'); cf.reset();
      }catch(err){ console.error(err); alert('Could not send. Please WhatsApp 059 647 7776.'); }
    });
    const gf=document.getElementById('giveForm');
    if(gf) gf.addEventListener('submit',(e)=>{
      try{
        e.preventDefault();
        const name=gf.querySelector('[name="name"]'), type=gf.querySelector('[name="type"]'), amt=gf.querySelector('[name="amount"]');
        let ok=true; [name,amt].forEach(clearError);
        if(!isValidName(name.value)){ showError(name,'Name must be 3-50 letters only.'); ok=false; }
        if(!type.value){ alert('Please select Giving Type.'); ok=false; }
        if(!isValidAmount(amt.value)){ showError(amt,'Amount must be 1-999999, numbers only.'); ok=false; }
        if(!ok) return; alert(`God bless you ${name.value.trim()}! Send GHS ${amt.value} (${type.value}) to MTN MoMo: 059 647 7776`); gf.reset();
      }catch(err){ console.error(err); alert('Giving failed. Use MoMo directly: 059 647 7776'); }
    });
    const pf=document.getElementById('prayerForm');
    if(pf) pf.addEventListener('submit',(e)=>{
      try{
        e.preventDefault();
        const name=pf.querySelector('[name="name"]'), phone=pf.querySelector('[name="phone"]'), req=pf.querySelector('[name="request"]');
        let ok=true; [name,phone,req].forEach(clearError);
        if(!isValidName(name.value)){ showError(name,'Name must be 3-50 letters only.'); ok=false; }
        if(!isValidPhone(phone.value)){ showError(phone,'Phone must be 0596477776 or +233...'); ok=false; }
        if(!isValidMessage(req.value)){ showError(req,'Prayer must be 10-500 chars, no links.'); ok=false; }
        if(!ok) return; alert('Your prayer request has been received. We are praying with you.'); pf.reset();
      }catch(err){ console.error(err); alert('Could not send. WhatsApp 059 647 7776.'); }
    });
  }catch(e){ console.error('Form init error:',e); }
}