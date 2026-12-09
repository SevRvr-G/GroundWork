const S={get(){try{return JSON.parse(localStorage.getItem('groundwork')||'{}')}catch(e){return{}}},
set(k,v){const d=S.get();d[k]=v;try{localStorage.setItem('groundwork',JSON.stringify(d))}catch(e){}}};
const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)};
function prog(){const d=S.get();return[['canvas','Concept',(d.cdone||0)/8],['discovery','Discovery',Math.min(1,(d.log||[]).length/3)],['screening','Screening',(d.screen||[]).filter(x=>x>0).length/4],['finance','Finance',d.fin&&d.fin[0]?1:0],['pitch','Pitch',(d.rubric||[]).filter(x=>x>0).length/4]]}
function journey(){return'<div class="wrap jr">'+prog().map((x,i)=>`<a href="${x[0]}.html" class="st ${x[2]>=1?'done':x[2]>0?'half':''}"><i>${x[2]>=1?'\u2713':i+1}</i>${x[1]}<em style="width:${Math.round(x[2]*100)}%"></em></a>`).join('')+'</div>'}
(()=>{const P=[['index','Home'],['canvas','Concept'],['discovery','Discovery'],['screening','Screening'],['finance','Finance'],['pitch','Pitch']];
const cur=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
document.getElementById('top').innerHTML='<div class="wrap"><a class="logo" href="index.html">Ground<b>work</b></a><nav>'+
P.map(p=>`<a href="${p[0]}.html" class="${p[0]===cur?'on':''}">${p[1]}</a>`).join('')+'</nav></div>'+(cur==='index'?'':journey());
document.getElementById('foot').innerHTML='<div class="wrap">Groundwork &mdash; companion toolkit for the Technopreneurship lesson. Examples, prices and amounts are hypothetical classroom figures, not market advice. Data stays in your browser.</div>';
document.body.insertAdjacentHTML('beforeend','<div id="toast" role="status"></div>')})();

/* ---- alive ---- */
const burst=()=>{const c=['#d9482b','#e8a317','#157a6e','#14231f'];for(let i=0;i<40;i++){const s=document.createElement('i');s.className='cf';s.style.cssText=`left:${Math.random()*100}vw;background:${c[i%4]};--x:${Math.random()*160-80}px;animation-delay:${Math.random()*.4}s`;document.body.appendChild(s);setTimeout(()=>s.remove(),2500)}toast('Concept complete \u2014 now go test it!')};
(()=>{const hd=document.getElementById('top');addEventListener('scroll',()=>hd.classList.toggle('sc',scrollY>8),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
const n=e.target.querySelectorAll('[data-count]');n.forEach(el=>{const to=+el.dataset.count,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})}),{threshold:.12});
document.querySelectorAll('.card,main h2,.lead,.stats,.tag,main h1').forEach((el,i)=>{el.classList.add('rv');el.style.setProperty('--d',(i%4)*.08+'s');io.observe(el)});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});
const ty=document.getElementById('type');if(ty){const W=['a school canteen','a laboratory','a repair shop','a barangay service','your own idea'];let w=0,c=0,del=0;
(function loop(){const s=W[w];if(!del){ty.textContent=s.slice(0,++c);if(c===s.length){del=1;return setTimeout(loop,1500)}}else{ty.textContent=s.slice(0,--c);if(!c){del=0;w=(w+1)%W.length}}setTimeout(loop,del?35:75)})()}})();

(()=>{document.body.insertAdjacentHTML('afterbegin','<div id="sp"></div><div id="glow"></div>');
const sp=document.getElementById('sp'),gl=document.getElementById('glow');
addEventListener('scroll',()=>{sp.style.width=(scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100)+'%'},{passive:true});
addEventListener('pointermove',e=>{gl.style.transform=`translate(${e.clientX-200}px,${e.clientY-200}px)`})})();
