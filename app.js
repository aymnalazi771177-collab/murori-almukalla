const pages=[...document.querySelectorAll('.page')];
const navItems=[...document.querySelectorAll('.nav-item')];
const toast=document.getElementById('toast');
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
function goTo(id){const target=document.getElementById(id);if(!target)return;pages.forEach(p=>p.classList.toggle('active',p.id===id));navItems.forEach(n=>n.classList.toggle('selected',n.dataset.page===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>goTo(button.dataset.page)));
document.getElementById('demoSubmit').addEventListener('click',()=>showToast('هذا عرض تجريبي فقط — لم يتم إرسال أو حفظ أي بيانات.'));
document.getElementById('trackBtn').addEventListener('click',()=>{const code=document.getElementById('trackingCode').value.trim();const result=document.getElementById('trackResult');result.textContent=code?'لا يمكن الاستعلام عن طلب حقيقي في النسخة التجريبية.':'يرجى إدخال رقم الطلب أولاً.';});
document.getElementById('notificationsBtn').addEventListener('click',()=>showToast('ستظهر الإشعارات بعد اعتماد النظام الرسمي.'));
