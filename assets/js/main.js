(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function n(x){return x.toLocaleString('en-US');}
function rt(){var w=+$('rt-w').value,b=+$('rt-b').value;$('rt-wv').textContent=n(w)+' mm';$('rt-bv').textContent=n(b)+' g';$('rt-c').style.height=Math.min(100,w/30000*100)+'%';
 var lv=w<5000?0:w<10000?1:w<15000?2:w<20000?3:4,bl=b<5000?0:b<10000?1:b<15000?2:b<20000?3:4;var NM=['Shower resistant','Light rain','Rain ready','Storm ready','Mountain grade'];
 var RAIN=['Drizzle and short showers','Light rain for an hour or two','Steady rain on most days','Heavy rain and wet packs','Prolonged downpours, high winds'];var BR=['Low: best for walking pace','Moderate: easy hiking','Good: steady hiking','High: fast hiking and cycling','Very high: running and climbing'];
 $('rt-n').textContent=NM[lv];$('rt-l').innerHTML='<dt>Handles</dt><dd>'+RAIN[lv]+'</dd><dt>Breathing</dt><dd>'+BR[bl]+'</dd><dt>Tip</dt><dd>'+(bl<lv?'Very waterproof but less breathable: use vents and slow down on climbs.':lv<2?'Great as a light layer, but carry something tougher for long wet days.':'A well balanced shell for its job.')+'</dd>';
 var sky=['Drizzle','Showers','Rain','Heavy rain','Storm'];$('rt-sky').innerHTML=sky.map(function(s,i){return '<span'+(i<=lv?' class="on"':'')+'>'+s+'</span>';}).join('');}
if($('rt-w')){$('rt-w').addEventListener('input',rt);$('rt-b').addEventListener('input',rt);rt();}
var W=1,R=1,A=1;function ly(){var t=+$('ly-t').value;$('ly-tv').innerHTML=t+'&deg;C';var feel=t-W*4+(A===2?8:A===1?4:0);var L=[];
 L.push(['Base','#7FA7BA',feel>16?'Short sleeve wicking tee':feel>6?'Long sleeve merino or synthetic top':'Midweight merino base layer','Moves sweat off your skin']);
 if(feel<=14)L.push(['Mid','#4E7C93',feel>6?'Light fleece or grid fleece':feel>-2?'Midweight fleece':'Insulated jacket or thick fleece','Traps warm air']);
 if(R>0||W===2||feel<4)L.push(['Outer','#F2652B',R===2?'Fully waterproof jacket, 15,000 mm or more':R===1?'Waterproof anorak, around 10,000 mm':W===2?'Windproof smock':'Light shell to pack','Blocks wind and rain']);
 var ex=[];if(feel<4)ex.push('hat');if(feel<2)ex.push('gloves');if(R===2)ex.push('waterproof trousers');if(A===1)ex.push('spare warm layer in a dry bag');if(!ex.length)ex.push('sun cap and water');
 L.push(['Extras','#34464F',ex.join(', ').replace(/^./,function(c){return c.toUpperCase();}),'Pack for changing weather']);
 $('ly-s').innerHTML=L.map(function(x){return '<div style="background:'+x[1]+'"><span>'+x[0]+'</span><p style="margin:0"><b>'+x[2]+'</b><em>'+x[3]+'</em></p></div>';}).join('');
 $('ly-x').textContent='Feels like about '+Math.round(t-W*4)+'°C in the wind. '+(A===2?'Start a little cold: you will warm up fast when running.':A===1?'Vent or remove the mid layer on climbs to avoid overheating.':'Add or remove the mid layer as you go indoors and out.');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('ly-t')){$('ly-t').addEventListener('input',ly);grp('ly-w',function(v){W=+v;},ly);grp('ly-r',function(v){R=+v;},ly);grp('ly-a',function(v){A=+v;},ly);ly();}
})();
