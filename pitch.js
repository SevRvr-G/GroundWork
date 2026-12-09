const SG=[['Problem + recent example',45],['User, payer, alternative',30],['Solution + sketch',45],['Revenue, costs, validation',60]];
const R=[['Problem and customer','specific context, user, payer, alternative'],['Solution and practicality','clear benefit, focused sketch, workable delivery'],['Business logic','plausible revenue model, relevant costs'],['Communication and validation','clear pitch, neutral questions, honest answers']];
const fm=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),TOT=180;let left=TOT,tm=null;
const segs=document.getElementById('segs');segs.innerHTML=SG.map((s,i)=>`<div class="seg" id="g${i}"><span>${s[0]}</span><span>${s[1]}s</span></div>`).join('');
function show(){document.getElementById('clock').classList.toggle('run',tm!==null);document.getElementById('clock').textContent=fm(Math.max(0,left));let el=TOT-left,a=-1,acc=0;SG.forEach((s,i)=>{if(a<0&&el<acc+s[1]&&left>0)a=i;acc+=s[1]});
SG.forEach((_,i)=>document.getElementById('g'+i).classList.toggle('now',i===a&&tm!==null))}
document.getElementById('go').onclick=function(){if(tm){clearInterval(tm);tm=null;this.textContent='Resume';show();return}
if(left<=0)left=TOT;this.textContent='Pause';tm=setInterval(()=>{left--;show();if(left<=0){clearInterval(tm);tm=null;document.getElementById('go').textContent='Start';toast('Time is up')}},1000);show()};
document.getElementById('rs').onclick=()=>{clearInterval(tm);tm=null;left=TOT;document.getElementById('go').textContent='Start';show()};
const sc=S.get().rubric||[0,0,0,0],rb=document.getElementById('rub');
rb.innerHTML=R.map((r,i)=>`<label for="r${i}">${r[0]} <small>${r[1]}</small></label><select id="r${i}">${[0,1,2,3,4,5].map(n=>`<option ${n===sc[i]?'selected':''}>${n}</option>`).join('')}</select>`).join('');
function tot(){R.forEach((_,i)=>sc[i]=+document.getElementById('r'+i).value);S.set('rubric',sc);document.getElementById('rt').textContent=sc.reduce((a,b)=>a+b,0)+' / 20'}
rb.addEventListener('change',tot);tot();show();
