// FRONT-END PREVIEW ONLY. Never use browser storage for real student records or passwords.
const roleNames={student:'Student / Parent',teacher:'Teacher / Staff',admin:'Admin / Principal'};let currentRole='student';
const $=id=>document.getElementById(id);const toast=$('toast');
function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(say.t);say.t=setTimeout(()=>toast.classList.remove('show'),4200)}
function chooseRole(r){currentRole=r;document.querySelectorAll('[data-role]').forEach(x=>{if(x.classList.contains('role-tab'))x.classList.toggle('selected',x.dataset.role===r);if(x.classList.contains('nav-link'))x.classList.toggle('active',x.dataset.role===r)});$('login-title').textContent=roleNames[r]+' Login';$('login-subtitle').textContent='Sign in to your '+roleNames[r].toLowerCase()+' account.';$('admission-login').classList.toggle('hidden',r!=='student');$('login-note').textContent=r==='student'?'Use your registered username, admission number and password.':'Use the username and password for your registered account.';}
document.querySelectorAll('[data-role]').forEach(x=>x.addEventListener('click',()=>chooseRole(x.dataset.role)));
$('toggle-password').onclick=()=>{let p=$('password');p.type=p.type==='password'?'text':'password';$('toggle-password').textContent=p.type==='password'?'Show':'Hide'};
function showPanel(id){['register-panel','reset-panel','dashboard'].forEach(x=>$(x).classList.add('hidden'));$(id).classList.remove('hidden');$(id).scrollIntoView({behavior:'smooth',block:'start'})}
$('open-register').onclick=()=>{showPanel('register-panel');syncReg()};$('open-reset').onclick=()=>{showPanel('reset-panel');syncReset()};document.querySelectorAll('[data-close]').forEach(x=>x.onclick=()=>{x.closest('.extra-card').classList.add('hidden')});
function syncReg(){let r=$('reg-role').value;$('reg-admission-wrap').classList.toggle('hidden',r!=='student');$('reg-secret-wrap').classList.toggle('hidden',r==='student')}
function syncReset(){let r=$('reset-role').value;$('reset-admission-wrap').classList.toggle('hidden',r!=='student');$('reset-secret-wrap').classList.toggle('hidden',r==='student')}
$('reg-role').onchange=syncReg;$('reset-role').onchange=syncReset;
$('register-form').onsubmit=e=>{e.preventDefault();if($('reg-password').value!==$('reg-confirm').value)return say('The passwords do not match.');say('Registration screen is ready, but account creation is disabled until secure server authentication is connected. No account was created.');};
$('reset-form').onsubmit=e=>{e.preventDefault();if($('reset-password').value!==$('reset-confirm').value)return say('The new passwords do not match.');say('Password recovery needs secure server verification. No password was changed.');};
$('login-form').onsubmit=e=>{e.preventDefault();say('Live sign-in is not connected yet. No credentials were checked.');};
$('year').textContent=new Date().getFullYear();chooseRole('student');
