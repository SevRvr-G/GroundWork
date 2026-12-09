const C=[['Desirability','Do customers consider the problem important?'],['Feasibility','Can the team deliver the solution reliably?'],['Viability','Can revenue cover the required costs over time?'],['Access','Can the team reach users and obtain permission?']];
const st=S.get().screen||[0,0,0,0];const box=document.getElementById('sc');
box.innerHTML=C.map((c,i)=>`<label for="s${i}">${c[0]}: <small>${c[1]}</small> <b id="v${i}">${st[i]}</b></label><input type="range" id="s${i}" min="0" max="5" value="${st[i]}">`).join('');
function upd(){st.forEach((_,i)=>{st[i]=+document.getElementById('s'+i).value;document.getElementById('v'+i).textContent=st[i]});S.set('screen',st);
const t=st.reduce((a,b)=>a+b,0),m=Math.min(...st),w=C[st.indexOf(m)][0];
document.getElementById('tot').textContent=t+' / 20';
const v=document.getElementById('vd');
if(t===0){v.className='pill warn';v.textContent='Not scored';document.getElementById('adv').textContent='';return}
v.className='pill '+(m>=3?'ok':m>=2?'warn':'bad');v.textContent=m>=3?'Worth testing':m>=2?'Gaps to close':'Weak spot';
document.getElementById('adv').textContent='Weakest area: '+w+'. Design your next observation or interview to gather evidence on it before building more.'}
box.addEventListener('input',upd);upd();
const P=['hyp','meth','meas','rule'],pd=S.get().pilot||{};
P.forEach(k=>{const e=document.getElementById(k);e.value=pd[k]||'';e.addEventListener('input',()=>{const o={};P.forEach(j=>o[j]=document.getElementById(j).value);S.set('pilot',o)})});
