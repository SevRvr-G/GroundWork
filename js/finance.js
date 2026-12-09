const I=['price','vc','fx','cu'],f=n=>(n<0?'-':'')+'\u20b1'+Math.abs(Math.round(n)).toLocaleString('en-PH');
const sv=S.get().fin;if(sv)I.forEach((k,i)=>document.getElementById(k).value=sv[i]||'');
const g=k=>Math.max(0,+document.getElementById(k).value||0);
function run(){const [p,v,x,c]=I.map(g),con=p-v,s=c*con-x;S.set('fin',[p,v,x,c]);if(!p){}
const T=(id,t)=>document.getElementById(id).textContent=t;
T('rev',f(c*p));T('vtot',f(c*v));T('sur',f(s));T('con',f(con));
const be=con>0?Math.ceil(x/con):null;T('be',!p?'—':be===null?'Never':be);
T('msg',!p?'Enter your price and costs to see the result.':be===null?'Price must exceed variable cost to ever cover fixed cost.':'Each customer adds '+f(con)+'. With '+c+' customers: '+(s>=0?'surplus':'shortfall')+' of '+f(Math.abs(s))+'.');
draw(con,x,be)}
function draw(con,x,be){const cv=document.getElementById('ch'),c=cv.getContext('2d'),W=cv.width,H=cv.height,pad=36;c.clearRect(0,0,W,H);
const N=Math.max(10,(be||0)*2,g('cu')+2),max=Math.max(1,Math.abs(N*con-x),x),y0=H/2;
const X=n=>pad+n/N*(W-2*pad),Y=v=>y0-v/max*(H/2-20);
c.strokeStyle='#ddd3bf';c.beginPath();c.moveTo(pad,y0);c.lineTo(W-pad,y0);c.stroke();
c.font='12px sans-serif';c.fillStyle='#5d6b66';c.fillText('0',pad-12,y0+14);c.fillText(N+' customers',W-pad-70,y0+14);
c.strokeStyle='#157a6e';c.lineWidth=3;c.beginPath();for(let n=0;n<=N;n++){const px=X(n),py=Y(n*con-x);n?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();
if(be&&be<=N){c.fillStyle='#d9482b';c.beginPath();c.arc(X(be),Y(be*con-x),6,0,7);c.fill();c.fillStyle='#14231f';c.fillText('Break-even: '+be,X(be)+10,Y(be*con-x)-10)}}
I.forEach(k=>document.getElementById(k).addEventListener('input',run));run();
