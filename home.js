const d=document.getElementById('dash');
d.innerHTML=prog().map(x=>{const p=Math.round(x[2]*100);return`<a class="card" href="${x[0]}.html" style="text-decoration:none"><h3>${x[1]}</h3><div class="bar"><i style="width:${p}%"></i></div><p class="muted" style="margin-top:8px">${p===0?'Not started':p>=100?'Complete':p+'% done'} &rarr;</p></a>`}).join('');
const dp=document.getElementById('dp');
function demo(){const p=+dp.value,c=p-100,be=Math.ceil(3000/c);document.getElementById('dpv').textContent='\u20b1'+p;document.getElementById('dbe').textContent=be+' paying customers';
document.getElementById('dnote').textContent='Contribution \u20b1'+c+' per customer. \u20b13,000 \u00f7 \u20b1'+c+' = '+(3000/c).toFixed(1)+', rounded up to '+be+'.';document.getElementById('dbar').style.width=Math.min(100,be/20*100)+'%'}
dp.addEventListener('input',demo);demo();
