(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var b=$('.burger'),n=$('.hd nav');if(b)b.onclick=function(){n.classList.toggle('open')};
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});$$('.rv').forEach(function(x){io.observe(x)});
// counters
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var t=+e.target.dataset.n,s=null;(function f(ts){s=s||ts;var p=Math.min((ts-s)/1600,1);e.target.textContent='+'+Math.round(t*p);if(p<1)requestAnimationFrame(f)})(performance.now())})},{threshold:.5});$$('[data-n]').forEach(function(x){co.observe(x)});
// filters
var F={svc:'',ind:''};
$$('.dd').forEach(function(d){var k=d.dataset.k,btn=$('button',d);d.querySelector('button').onclick=function(){$$('.dd').forEach(function(o){if(o!==d)o.classList.remove('open')});d.classList.toggle('open')};
$$('.menu button',d).forEach(function(m){m.onclick=function(){F[k]=m.dataset.v;$$('.menu button',d).forEach(function(x){x.classList.remove('on')});m.classList.add('on');btn.textContent=m.textContent;d.classList.remove('open');ap()}})});
function ap(){$$('#grid .card').forEach(function(c){var ok=(!F.svc||(' '+c.dataset.svc+' ').indexOf(' '+F.svc+' ')>-1)&&(!F.ind||c.dataset.ind===F.ind);c.classList.toggle('hide',!ok)})}
var cl=$('.clr');if(cl)cl.onclick=function(){F={svc:'',ind:''};$$('.dd').forEach(function(d){$('button',d).textContent=d.dataset.l;$$('.menu button',d).forEach(function(x){x.classList.remove('on')})});ap()};
// lightbox
(function(){var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<button class="x" aria-label="close">\u00d7</button><button class="pv" aria-label="previous">\u2039</button><div class="st"></div><button class="nx" aria-label="next">\u203a</button>';document.body.appendChild(lb);
 var st=lb.querySelector('.st'),pv=lb.querySelector('.pv'),nx=lb.querySelector('.nx'),list=[],i=0;
 function show(){st.innerHTML='';var it=list[i],e;
  if(it.v){e=document.createElement('video');e.src=it.s;e.controls=true;e.autoplay=true;e.setAttribute('playsinline','');if(it.p)e.poster=it.p;}else{e=document.createElement('img');e.src=it.s}
  st.appendChild(e);pv.style.display=nx.style.display=list.length>1?'block':'none'}
 function openLb(l,k){list=l;i=k;show();lb.classList.add('on')}
 function closeLb(){lb.classList.remove('on');st.innerHTML=''}
 function item(x){return {v:x.dataset.lb==='vid',s:x.dataset.src,p:x.dataset.poster}}
 $$('[data-lb]').forEach(function(x){x.addEventListener('click',function(){
  if(x.dataset.pages){openLb(x.dataset.pages.split(',').map(function(f){return {v:false,s:f}}),0);return}
  var g=x.dataset.gp||'',all=g?$$('[data-lb]').filter(function(y){return y.dataset.gp===g&&!y.dataset.pages}):[x];
  openLb(all.map(item),Math.max(0,all.indexOf(x)))})});
 pv.onclick=function(e){e.stopPropagation();i=(i-1+list.length)%list.length;show()};nx.onclick=function(e){e.stopPropagation();i=(i+1)%list.length;show()};
 lb.querySelector('.x').onclick=closeLb;lb.addEventListener('click',function(e){if(e.target===lb||e.target===st)closeLb()});
 document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight'&&list.length>1)nx.onclick(e);if(e.key==='ArrowLeft'&&list.length>1)pv.onclick(e)})})();
// forms
$$('form.fm').forEach(function(f){
 function go(s){$$('.step',f).forEach(function(x){x.classList.toggle('on',x.dataset.s==s)})}
 $$('.opt',f).forEach(function(o){var i=$('input',o);i.onchange=function(){o.classList.toggle('sel',i.checked)}});
 $$('[data-go]',f).forEach(function(bt){bt.onclick=function(){var t=bt.dataset.go,er=$('.step.on .err',f);
  if(t==='2'){var ok=true;$$('.step[data-s="1"] input',f).forEach(function(i){if(!i.value.trim()||(i.type==='email'&&i.value.indexOf('@')<1))ok=false});if(!ok){er.textContent='PLEASE FILL IN ALL FIELDS.';return}}er.textContent='';go(t)}});
 f.onsubmit=function(e){e.preventDefault();var er=$('.step[data-s="2"] .err',f),pr=$('textarea',f);if(!pr.value.trim()){er.textContent='PLEASE TELL US A LITTLE ABOUT YOUR PROJECT.';return}
  var d=new FormData(f),sv=[];$$('input[name=services]:checked',f).forEach(function(x){sv.push(x.value)});d.delete('services');d.append('services',sv.join(', '));
  d.append('access_key',f.dataset.key);d.append('subject','New project inquiry — WAQ site');d.append('from_name','WAQ website');
  
  fetch('https://api.web3forms.com/submit',{method:'POST',body:d}).then(function(r){return r.json()}).then(function(j){if(j.success)go(3);else er.textContent='SOMETHING WENT WRONG. PLEASE TRY AGAIN.'}).catch(function(){er.textContent='SOMETHING WENT WRONG. PLEASE TRY AGAIN.'})}});
})();

/* home ring */
(function(){var r=document.querySelector('.ring');if(!r)return;
var g=r.querySelector('.rg'),cs=[].slice.call(r.querySelectorAll('.rk')),N=cs.length,capw=document.querySelector('.rcap'),cap=capw&&capw.querySelector('a');
var K=0,pin=r.closest('.rpin'),st=r.closest('.rst'),dist=400,ang=0,drag=false,lx=0,moved=0,hov=false,last=performance.now(),front=-1,cw=190,ch=243,R=300,slot=228,P=0;
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function lay(){var W=r.clientWidth;K=W<700?.9:0;cw=W<700?W*.19:Math.max(110,Math.min(190,W*.15));ch=cw*1.28;slot=cw*1.22;R=slot/2/Math.tan(Math.PI/N);
r.style.perspective=(R*3.4)+'px';r.style.height=(ch*(1+K)+(K?150:240))+'px';dist=window.__vh?0:window.innerHeight*.9;pin.style.height=(st.offsetHeight+dist)+'px';
cs.forEach(function(c){c.style.width=cw+'px';c.style.height=ch+'px';c.style.left=(-cw/2)+'px'})}
function wrap(a){a=a%360;if(a>180)a-=360;if(a<=-180)a+=360;return a}
function draw(){var vh=(window.__vh||window.innerHeight),top=pin.getBoundingClientRect().top,p=dist?Math.max(0,Math.min(1,(vh*.1-top)/dist)):0;P=p*p*(3-2*p);
g.style.transform='rotateX('+(-17*(1-P))+'deg)';
var step=360/N,best=1e9,bi=0;
cs.forEach(function(c,i){var a=wrap(i*step+ang),rad=a*Math.PI/180;
var xr=R*Math.sin(rad),zr=R*Math.cos(rad),xf=a/step*slot*(1+K*P);
var x=xr*(1-P)+xf*P,z=zr*(1-P),ry=a*(1-P);
var e=Math.max(0,1-Math.abs(a)/(step*.7));e=e*e*(3-2*e)*(1-P);
c.style.transform='translate3d('+x+'px,'+(-22*e)+'px,'+(z+e*90)+'px) rotateY('+ry+'deg) scale('+((1+.16*e)*(1+K*P))+')';
var zz=Math.cos(rad),orr=zz>0?1:Math.max(.16,.5+zz*.34);c.style.opacity=(orr*(1-P)+P).toFixed(2);
c.style.pointerEvents=(P>.5?Math.abs(a)<step*3.2:zz>.3)?'auto':'none';
c.style.zIndex=Math.round((1-Math.abs(a)/180)*100);
if(Math.abs(a)<best){best=Math.abs(a);bi=i}
if(e>.55&&P<.15){if(!c.classList.contains('fr')){c.classList.remove('fr');void c.offsetWidth;c.classList.add('fr')}}else c.classList.remove('fr')});
if(bi!==front&&cap){front=bi;var c=cs[bi];cap.href=c.href;cap.innerHTML='<b>'+c.getAttribute('data-nm')+'</b><span>\u2022</span><span>'+c.getAttribute('data-yr')+'</span>'}
if(capw)capw.style.opacity=Math.max(0,Math.min(1,(P-.55)/.35)).toFixed(2)}
function tick(t){var dt=Math.min(.05,(t-last)/1000);last=t;if(!drag&&!hov&&!calm)ang+=dt*5;draw();requestAnimationFrame(tick)}
lay();draw();window.addEventListener('resize',function(){lay();draw()});
r.addEventListener('pointerdown',function(e){drag=true;moved=0;lx=e.clientX;r.classList.add('dg')});
window.addEventListener('pointermove',function(e){if(!drag)return;var d=e.clientX-lx;lx=e.clientX;moved+=Math.abs(d);ang+=d*.35*(1-P)+P*d/slot*(360/N)});
window.addEventListener('pointerup',function(){drag=false;r.classList.remove('dg')});
r.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation()}},true);
r.addEventListener('mouseenter',function(){hov=true});r.addEventListener('mouseleave',function(){hov=false});
cs.forEach(function(c){c.addEventListener('dragstart',function(e){e.preventDefault()})});
requestAnimationFrame(tick)})();
/* keep keyhole video looping */
(function(){var v=document.querySelector('.vbox video');if(!v)return;
function go(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
v.addEventListener('ended',function(){v.currentTime=0;go()});
v.addEventListener('pause',function(){if(!document.hidden&&!v.ended)setTimeout(go,150)});
v.addEventListener('stalled',go);
if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&(v.paused||v.ended)){if(v.ended)v.currentTime=0;go()}})},{threshold:.2}).observe(v)}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&v.paused)go()})})();
