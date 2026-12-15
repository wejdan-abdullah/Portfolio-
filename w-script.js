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
$$('.menu button',d).forEach(function(m){m.onclick=function(){F[k]=m.dataset.v;$$('.menu button',d).forEach(function(x){x.classList.remove('on')});m.classList.add('on');btn.textContent=m.textContent+' ▾';d.classList.remove('open');ap()}})});
function ap(){$$('#grid .card').forEach(function(c){var ok=(!F.svc||(' '+c.dataset.svc+' ').indexOf(' '+F.svc+' ')>-1)&&(!F.ind||c.dataset.ind===F.ind);c.classList.toggle('hide',!ok)})}
var cl=$('.clr');if(cl)cl.onclick=function(){F={svc:'',ind:''};$$('.dd').forEach(function(d){$('button',d).textContent=(d.dataset.k==='svc'?'BY SERVICE':'BY INDUSTRY')+' ▾';$$('.menu button',d).forEach(function(x){x.classList.remove('on')})});ap()};
// lightbox
(function(){var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);var im=lb.querySelector('img');
 $$('.gal img,.wk .cov img').forEach(function(x){x.onclick=function(){im.src=x.currentSrc||x.src;lb.classList.add('on')}});
 lb.onclick=function(){lb.classList.remove('on')};document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})})();
// forms
$$('form.fm').forEach(function(f){
 function go(s){$$('.step',f).forEach(function(x){x.classList.toggle('on',x.dataset.s==s)})}
 $$('.opt',f).forEach(function(o){var i=$('input',o);i.onchange=function(){o.classList.toggle('sel',i.checked)}});
 $$('[data-go]',f).forEach(function(bt){bt.onclick=function(){var t=bt.dataset.go,er=$('.step.on .err',f);
  if(t==='2'){var ok=true;$$('.step[data-s="1"] input',f).forEach(function(i){if(!i.value.trim()||(i.type==='email'&&i.value.indexOf('@')<1))ok=false});if(!ok){er.textContent='PLEASE FILL IN ALL FIELDS.';return}}er.textContent='';go(t)}});
 f.onsubmit=function(e){e.preventDefault();var er=$('.step[data-s="2"] .err',f),pr=$('textarea',f);if(!pr.value.trim()){er.textContent='PLEASE TELL US A LITTLE ABOUT YOUR PROJECT.';return}
  var d=new FormData(f),sv=[];$$('input[name=services]:checked',f).forEach(function(x){sv.push(x.value)});d.delete('services');d.append('services',sv.join(', '));
  d.append('access_key',f.dataset.key);d.append('subject','New project inquiry — WAQ site');d.append('from_name','WAQ website');
  if(f.dataset.key==='YOUR_WEB3FORMS_KEY'){go(3);return}
  fetch('https://api.web3forms.com/submit',{method:'POST',body:d}).then(function(r){return r.json()}).then(function(j){if(j.success)go(3);else er.textContent='SOMETHING WENT WRONG. PLEASE TRY AGAIN.'}).catch(function(){er.textContent='SOMETHING WENT WRONG. PLEASE TRY AGAIN.'})}});
})();
