const roleNames = {student:"Student / Parent",teacher:"Teacher / Staff",admin:"Admin / Principal"};
let currentRole = "student";
const secretWrap = document.getElementById("secret-wrap");
const title = document.getElementById("login-title");
const subtitle = document.getElementById("login-subtitle");
const note = document.getElementById("login-note");
const secret = document.getElementById("secret");
const toast = document.getElementById("toast");

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(()=>toast.classList.remove("show"), 3500);
}
function chooseRole(role){
  currentRole = role;
  document.querySelectorAll("[data-role]").forEach(el=>{
    if(el.classList.contains("role-tab")) el.classList.toggle("selected", el.dataset.role===role);
    if(el.classList.contains("nav-link")) el.classList.toggle("active", el.dataset.role===role);
  });
  title.textContent = roleNames[role] + " Login";
  subtitle.textContent = "Sign in to your " + roleNames[role].toLowerCase() + " account.";
  secretWrap.classList.toggle("hidden", role==="student");
  secret.required = role!=="student";
  note.textContent = role==="student"
    ? "Students and parents should use the admission number and password supplied by the school."
    : "Use the username, password and private access code issued by the school administrator.";
  document.getElementById("login").scrollIntoView({behavior:"smooth",block:"center"});
}
document.querySelectorAll("[data-role]").forEach(el=>el.addEventListener("click",()=>chooseRole(el.dataset.role)));
document.getElementById("toggle-password").addEventListener("click",()=>{
  const field=document.getElementById("password");
  const visible=field.type==="password";
  field.type=visible?"text":"password";
  document.getElementById("toggle-password").textContent=visible?"Hide":"Show";
  document.getElementById("toggle-password").setAttribute("aria-label",visible?"Hide password":"Show password");
});
document.getElementById("login-form").addEventListener("submit",event=>{
  event.preventDefault();
  showToast("This is the design preview. Secure login and the live school database must be connected before real accounts can sign in.");
});
document.getElementById("year").textContent=new Date().getFullYear();
