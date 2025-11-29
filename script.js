
// Typing effect for hero
const phrases = [
  'Infrastructure as Code • Terraform',
  'Secure CI/CD • Jenkins & GitHub Actions',
  'Container Security • Trivy & Xray',
  'Monitoring • Prometheus & Grafana'
];
let pIdx = 0, chIdx = 0;
const typedEl = document.getElementById('typed');
const cursor = document.querySelector('.cursor');

function typeLoop(){
  const current = phrases[pIdx];
  if(chIdx <= current.length){
    typedEl.textContent = current.slice(0, chIdx);
    chIdx++;
    setTimeout(typeLoop, 60);
  } else {
    setTimeout(() => { reverseLoop(); }, 900);
  }
}
function reverseLoop(){
  const current = phrases[pIdx];
  if(chIdx >= 0){
    typedEl.textContent = current.slice(0, chIdx);
    chIdx--;
    setTimeout(reverseLoop, 30);
  } else {
    pIdx = (pIdx + 1) % phrases.length;
    setTimeout(typeLoop, 200);
  }
}
typeLoop();

// Simple terminal live simulation
const terminal = document.getElementById('terminal');
const termLines = [
  '$ ssh deploy@infra.example.com',
  'Authenticating...',
  'Deploying k8s manifests → cluster: prod-eu',
  'Applying deployment/frontend... done',
  'Scanning container image with Trivy... low severity',
  'Triggering canary release... 10%',
  'Canary healthy → promoting to 100%',
  '✅ Deployment successful'
];
let termIdx = 0, termChar = 0;

function termTick(){
  if(termIdx < termLines.length){
    const line = termLines[termIdx];
    if(termChar <= line.length){
      terminal.textContent = terminal.textContent + line.charAt(termChar);
      termChar++;
      terminal.scrollTop = terminal.scrollHeight;
      setTimeout(termTick, 20);
    } else {
      terminal.textContent += '\n';
      termIdx++;
      termChar = 0;
      setTimeout(termTick, 600);
    }
  } else {
    // clear and loop
    setTimeout(()=>{ terminal.textContent = ''; termIdx = 0; termChar = 0; setTimeout(termTick, 800); }, 2000);
  }
}
setTimeout(termTick, 800);

// theme toggle
const themeToggle = document.getElementById('theme-toggle');
function setTheme(isDark){
  if(isDark){ document.body.classList.add('dark'); themeToggle.textContent = '☀️'; localStorage.theme = 'dark'; }
  else { document.body.classList.remove('dark'); themeToggle.textContent = '🌙'; localStorage.theme = 'light'; }
}
themeToggle.addEventListener('click', ()=>{
  setTheme(!document.body.classList.contains('dark'));
});
// initialize
if(localStorage.theme === 'dark' || (!localStorage.theme && window.matchMedia('(prefers-color-scheme: dark)').matches)){
  setTheme(true);
} else {
  setTheme(false);
}
