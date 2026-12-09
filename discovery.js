const q=document.getElementById('q'),vd=document.getElementById('verdict'),tp=document.getElementById('tip');
const LEAD=[[/\b(would|will|do) you (use|love|like|buy|pay|want)\b/i,'asks about hypothetical use'],[/right\?|don't you|wouldn't you|isn't it/i,'invites agreement'],[/amazing|great|awesome|best|innovative|user-friendly/i,'praises the idea'],[/[\u20b1$]\s?\d+/,'anchors a price']];
const GOOD=/last time|tell me about|what did you|how often|how do you currently|walk me through|what happened/i;
q.addEventListener('input',()=>{const v=q.value.trim();if(!v){vd.className='pill warn';vd.textContent='Type a question';tp.textContent='';return}
const hits=LEAD.filter(l=>l[0].test(v)).map(l=>l[1]);
if(hits.length){vd.className='pill bad';vd.textContent='Possibly leading';tp.textContent='It '+hits.join(' and ')+'. Try asking about the last real time it happened.'}
else if(GOOD.test(v)){vd.className='pill ok';vd.textContent='Neutral, behavior-based';tp.textContent='Good: it asks about recent experience. Follow up with "What happened next?"'}
else{vd.className='pill warn';vd.textContent='Unclear';tp.textContent='Anchor it in a recent, specific event or current workaround.'}});
let L=S.get().log||[];const tb=document.getElementById('log');
function draw(){tb.innerHTML='';L.forEach((e,i)=>{const r=tb.insertRow();[e.who,e.obs,e.int,e.type].forEach(t=>r.insertCell().textContent=t);const c=r.insertCell(),b=document.createElement('button');b.className='btn alt';b.textContent='Remove';b.onclick=()=>{L.splice(i,1);S.set('log',L);draw()};c.appendChild(b)})}
document.getElementById('add').onclick=()=>{const g=id=>document.getElementById(id).value.trim();if(!g('obs')){toast('Add an observation first');return}
L.push({who:g('who'),obs:g('obs'),int:g('int'),type:g('type')});S.set('log',L);['who','obs','int'].forEach(i=>document.getElementById(i).value='');draw();toast('Entry saved')};
draw();
