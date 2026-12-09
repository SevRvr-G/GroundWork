const $=id=>document.getElementById(id),v=id=>$(id).value.trim();
const ST=[['s1',['name']],['s2',['pc','pp','ps','pe']],['s3',['us','pay','alt']],['s4',['sol','ben']],['s5',['vcu','vso','vou','vap']],['s6',['rm','rc']],['s7',['q1','q2','q3','as']],['s8',['sk']]];
const ALL=ST.flatMap(s=>s[1]),VAGUE=/\b(everyone|always|very inconvenient|better app|innovative|user-friendly)\b/i,LEAD=/would you (use|love|like|buy|pay)|right\?|amazing|great app|don't you/i;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const RM={Subscription:'A recurring fee for ongoing access or service.',"Service fee":'Payment for a defined setup, project or support task.',"Transaction fee":'A charge tied to each completed transaction.',Licensing:'Payment for agreed rights to use a product.'};
const COACH={s1:()=>v('name').length>0&&v('name').length<3?'A little longer, please.':'',
s2:()=>VAGUE.test(ALL.slice(1,5).map(v).join(' '))?'Vague words detected. Replace "everyone" or "always" with something you can observe.':!v('pc')?'Start narrow, like "students who buy lunch at one canteen during the busiest break."':v('pc')&&v('pp')&&!v('pe')?'What does it cost them: time, money or errors?':'',
s3:()=>v('us')&&!v('pay')?'Users are not always payers. Who holds the budget?':v('pay')&&!v('alt')?'Competition can be a manual process, or doing nothing.':'',
s4:()=>v('sol')&&!v('ben')?'A feature matters only if it helps finish a task. What gets easier?':/zero|guarantee|100%/i.test(v('sol')+v('ben'))?'Avoid promises you cannot prove yet.':'',
s5:()=>!v('vcu')&&v('pc')?'Tip: reuse the affected group above.':'',
s6:()=>RM[v('rm')]||'',
s7:()=>[1,2,3].some(i=>LEAD.test(v('q'+i)))?'One question looks leading. Ask about the last time it happened instead.':v('as')&&v('as').length<15?'Make the assumption specific enough to observe.':'',
s8:()=>''};
let prev={};
function render(){const r=[['Business',v('name')],['Problem',v('pc')&&v('pp')?`${v('pc')} experience ${v('pp')}${v('ps')?' during '+v('ps'):''}${v('pe')?', causing '+v('pe'):''}.`:''],
['People',[v('us')&&'User: '+v('us'),v('pay')&&'Payer: '+v('pay'),v('alt')&&'Today: '+v('alt')].filter(Boolean).join(' · ')],
['Solution',[v('sol'),v('ben')&&'Benefit: '+v('ben')].filter(Boolean).join(' ')],
['Value',v('vcu')&&v('vso')?`For ${v('vcu')}, our ${v('vso')}${v('vou')?' helps '+v('vou'):''}${v('vap')?' through '+v('vap'):''}.`:''],
['Revenue',[v('rm'),v('rc')].filter(Boolean).join(' — ')],['Validation',[1,2,3].map(i=>v('q'+i)&&i+'. '+v('q'+i)).filter(Boolean).concat(v('as')?['Assumption: '+v('as')]:[]).join('\n')],['Sketch',v('sk')]];
$('paper').innerHTML='<div class="ph"><span>ONE-PAGE CONCEPT</span><b>'+esc(v('name')||'Untitled idea')+'</b></div>'+r.slice(1).map(x=>`<div class="pb ${x[1]?'':'empty'}${prev[x[0]]!==undefined&&prev[x[0]]!==x[1]?' flash':''}"><h4>${x[0]}</h4><p>${x[1]?esc(x[1]):'Waiting for your input&hellip;'}</p></div>`).join('');
r.forEach(x=>prev[x[0]]=x[1])}
let done0=0;
function update(){const o={};ALL.forEach(k=>o[k]=$(k).value);S.set('concept2',o);
let d=0;ST.forEach(([id,fs])=>{const ok=fs.every(k=>v(k).length>=3);if(ok)d++;const el=$(id);el.classList.toggle('done',ok);el.querySelector('.badge').textContent=ok?'\u2713':id.slice(1);const m=COACH[id]();const c=el.querySelector('.coach');c.textContent=m;c.classList.toggle('on',!!m)});
const p=Math.round(d/8*100);$('prog').style.width=p+'%';$('pct').textContent=d+' of 8 steps complete \u2014 '+p+'%';S.set('cdone',d);
if(d===8&&done0<8)burst();done0=d;render()}
const sv=S.get().concept2||{};ALL.forEach(k=>$(k).value=sv[k]||'');
document.querySelectorAll('[data-f]').forEach(e=>e.addEventListener('input',update));
$('reuse').onclick=()=>{$('vcu').value=v('pc');update();toast('Customer copied')};
let arm=0;$('clr').onclick=function(){if(!arm){arm=1;this.textContent='Click again to confirm';setTimeout(()=>{arm=0;this.textContent='Clear all'},2500);return}ALL.forEach(k=>$(k).value='');arm=0;this.textContent='Clear all';update();toast('Cleared')};
update();
