function isValidName(v){ try{ return /^[A-Za-z\s]{3,50}$/.test(v.trim()); }catch(e){ return false; } }
function isValidEmail(v){ try{ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && v.trim().length<=100; }catch(e){ return false; } }
function isValidPhone(v){ try{ return /^(0\d{9}|\+233\d{9})$/.test(v.trim()); }catch(e){ return false; } }
function isValidMessage(v){ try{ const t=v.trim(); return t.length>=10 && t.length<=500 && !/[<>]/.test(t) && !/https?:\/\//.test(t); }catch(e){ return false; } }
function isValidAmount(v){ try{ const n=Number(v); return !isNaN(n) && n>=1 && n<=999999; }catch(e){ return false; } }
function showError(input,msg){ try{ input.style.border='2px solid red'; let err=input.parentElement.querySelector('.error-msg'); if(!err){ err=document.createElement('small'); err.className='error-msg'; input.after(err);} err.textContent=msg; }catch(e){ console.error(e);} }
function clearError(input){ try{ input.style.border='1px solid #ddd'; const err=input.nextElementSibling; if(err && err.classList.contains('error-msg')) err.remove(); }catch(e){} }