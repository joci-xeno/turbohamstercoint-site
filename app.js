// === Global Config ===
const PRESALE_END_ISO = '2025-11-01T00:00:00Z'; // Nov 1
const SECRET_KEY = 'hammy2025'; // demo

const DEMO_REFERRALS = [
  {user:'@alpha', points:42},
  {user:'@bravo', points:28},
  {user:'@charlie', points:21},
  {user:'@delta', points:17}
];
const DEMO_BUYERS = [
  {wallet:'0xA1...9F', amount:'15.2 BNB'},
  {wallet:'0xB3...7C', amount:'12.0 BNB'},
  {wallet:'0xC9...4A', amount:'8.5 BNB'},
  {wallet:'0xD2...CE', amount:'5.1 BNB'}
];

// === Countdown ===
function updateCountdown(){
  const el = document.getElementById('countdown');
  if(!el) return;
  const end = new Date(PRESALE_END_ISO).getTime();
  const now = Date.now();
  const dist = end - now;
  if(dist <= 0){ el.textContent = "Presale phase complete"; return; }
  const d = Math.floor(dist / (1000*60*60*24));
  const h = Math.floor((dist % (1000*60*60*24))/(1000*60*60));
  const m = Math.floor((dist % (1000*60*60))/(1000*60));
  const s = Math.floor((dist % (1000*60))/1000);
  el.textContent = `${d}d ${h}h ${m}m ${s}s until Presale`;
}
setInterval(updateCountdown, 1000);

// === Coming Soon popup for Join Presale (until contract is live) ===
function comingSoon(){
  alert('Presale coming soon! Final contract + on-chain buy will be enabled here.');
}

// === Secret Giveaway ===
function checkSecret(){
  const input = document.getElementById('secretInput');
  const out = document.getElementById('secretResult');
  if(!input || !out) return;
  const val = (input.value || '').trim().toLowerCase();
  if(!val){ out.textContent = 'Enter a code.'; out.style.color='#ffcc66'; return; }
  if(val === SECRET_KEY){
    out.textContent = '✅ Code accepted! You are whitelisted for a tiny reward at launch.';
    out.style.color = '#27d980';
    localStorage.setItem('tham_secret_ok','1');
  }else{
    out.textContent = '❌ Wrong code.';
    out.style.color = '#ff7a1a';
  }
}

// === Demo data render (Leaderboard & Buyers) ===
function renderLeaderboard(){
  const root = document.getElementById('leaderboard');
  if(!root) return;
  root.innerHTML = '';
  const header = ['User','Points','Rank'];
  header.forEach(h => { const d=document.createElement('div'); d.textContent=h; d.style.fontWeight='700'; root.appendChild(d); });
  DEMO_REFERRALS
    .slice().sort((a,b)=>b.points-a.points)
    .forEach((row,idx)=>{
      const u=document.createElement('div'); u.textContent=row.user; root.appendChild(u);
      const p=document.createElement('div'); p.textContent=row.points; root.appendChild(p);
      const r=document.createElement('div'); r.textContent=idx+1; root.appendChild(r);
    });
}

function renderBuyers(){
  const root = document.getElementById('buyers');
  if(!root) return;
  root.innerHTML = '';
  const header = ['Wallet','Amount','Rank'];
  header.forEach(h => { const d=document.createElement('div'); d.textContent=h; d.style.fontWeight='700'; root.appendChild(d); });
  DEMO_BUYERS.forEach((row,idx)=>{
    const w=document.createElement('div'); w.textContent=row.wallet; root.appendChild(w);
    const a=document.createElement('div'); a.textContent=row.amount; root.appendChild(a);
    const r=document.createElement('div'); r.textContent=idx+1; root.appendChild(r);
  });
}

// === i18n (EN/HU) ===
let I18N = {};
async function loadLang(lang){
  try{
    const res = await fetch(`lang_${lang}.json`);
    if(!res.ok) return;
    const data = await res.json();
    I18N = data;
    document.body.setAttribute('data-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if(I18N[key]) el.textContent = I18N[key];
    });
  }catch(e){}
}
function initLang(){
  const user = (navigator.language || 'en').slice(0,2);
  const initial = ['en','hu'].includes(user) ? user : 'en';
  loadLang(initial);
  document.querySelectorAll('.lang-switch .lang').forEach(btn=>{
    btn.addEventListener('click', ()=> loadLang(btn.dataset.lang));
  });
}

// === Init ===
document.addEventListener('DOMContentLoaded', ()=>{
  updateCountdown();
  renderLeaderboard();
  renderBuyers();
  initLang();
});
