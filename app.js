const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8m-8 4h6"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
 folder:'<path d="M3 18V5q0-2 2-2h4l3 3h7q2 0 2 2v2M3 19l2-8q.3-1 2-1h14q2 0 1.5 2l-2 7q-.3 1-2 1H5q-2 0-2-1Z"/>',
 github:'<path stroke="none" fill="currentColor" d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.57v-2.22c-3.3.71-4-1.4-4-1.4-.54-1.36-1.32-1.73-1.32-1.73-1.07-.73.08-.72.08-.72 1.19.08 1.82 1.22 1.82 1.22 1.05 1.81 2.78 1.28 3.46.98.11-.76.42-1.29.76-1.58-2.64-.3-5.4-1.32-5.4-5.87 0-1.3.46-2.36 1.22-3.2-.12-.3-.52-1.5.12-3.14 0 0 1-.32 3.26 1.22a11.4 11.4 0 0 1 5.94 0c2.26-1.54 3.26-1.22 3.26-1.22.64 1.64.24 2.84.12 3.14.76.84 1.22 1.9 1.22 3.2 0 4.56-2.77 5.56-5.4 5.86.43.37.8 1.09.8 2.2v3.26c0 .32.2.68.82.56A11.7 11.7 0 0 0 12 .6Z"/>',
 linkedin:'<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M3 1.5h18A1.5 1.5 0 0 1 22.5 3v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5Zm2 8h3v10H5Zm1.5-5.2a1.8 1.8 0 1 0 .01 3.6 1.8 1.8 0 0 0-.01-3.6Zm4 5.2h3V11c.44-.94 1.47-1.8 3.1-1.8 3.2 0 3.65 2.02 3.65 4.68v5.62h-3.17v-5c0-1.38-.11-2.55-1.64-2.55-1.6 0-1.82 1.3-1.82 2.5v5.05H10.5Z"/>',
 pin:'<path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', x:'<path d="m6 6 12 12M18 6 6 18"/>',
 pause:'<path stroke-width="3" d="M8 5v14M16 5v14"/>',play:'<path fill="currentColor" d="m7 5 12 7-12 7z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H4Q3 3 3 4v11h1"/>',
 scan:'<path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="4"/>',
 code:'<path d="m6 7-5 5 5 5m12-10 5 5-5 5M14 4l-4 16"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 data:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',
 globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
 activity:'<path d="M2 12h5l3-9 4 18 3-9h5"/>',receipt:'<path d="M5 2l3 2 4-2 4 2 3-2v20l-3-2-4 2-4-2-3 2zM9 9h6m-6 5h4"/>',
 group:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2q0-4 4-4h6q4 0 4 4v2M16 4a4 4 0 0 1 0 8m3 3q3 1 3 5v1"/>',
 check:'<path d="m4 12 5 5L20 6"/>'
};
const svg=name=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>',icon=name=>'<i>'+svg(name)+'</i>';
$$('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon));
const github='https://github.com/himachhatbar17/';
const cover=n=>'<div class="cover" aria-hidden="true" style="--pos:'+(n%2)*100+'% '+Math.floor(n/2)*50+'%"></div>';
const tags=p=>'<div class="tags">'+p.stack.map(s=>'<span>'+s+'</span>').join('')+'</div>';
const links=(p,full=false)=>[[p.repo&&github+p.repo,'github',p.label||'View code'],[p.site,'globe',p.siteLabel||'Live demo']].filter(a=>a[0]).map(([url,s,name])=>'<a href="'+url+'" target="_blank" rel="noopener" aria-label="'+name+' for '+p.title+'" title="'+name+'" class="'+(full?'btn':'')+'">'+icon(s)+(full?name:'')+'</a>').join('');
function render(category){
 let grid='',rows='';
 projects.forEach(p=>{
 if(category!=='All'&&!p.cat.includes(category))return;
 if(p.art!==undefined)grid+='<article class="card">'+cover(p.art)+'<div class="info"><small>'+p.type+'</small><h3>'+p.title+'</h3><p>'+p.desc+'</p>'+tags(p)+'<div class="tools"><button aria-label="Project details for '+p.title+'" data-project="'+p.id+'">Project details</button>'+links(p)+'</div></div></article>';
 else rows+='<article class="row">'+icon(p.icon)+'<button data-project="'+p.id+'">'+p.title+'</button><span>'+p.desc+'</span>'+icon('plus')+'</article>';
 });
 $('#work').innerHTML='<div class="cards">'+grid+'</div>'+(rows?'<h3 class="more">More projects</h3>'+rows:'');
}
render('All');
$$('.filters button').forEach(b=>b.onclick=()=>{
 $$('.filters button').forEach(f=>f.setAttribute('aria-pressed',f===b));
 render(b.textContent.trim());
});
const dialog=$('dialog');
function show(html){
 $('.detail').innerHTML=html; dialog.showModal();dialog.scrollTop=0;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-project]');
 if(b){
  const p=projects.find(item=>item.id===b.dataset.project);
  show((p.art!==undefined?cover(p.art):'')+'<section><small>'+p.type+'</small><h2 id="title">'+p.title+'</h2><p>'+p.story+'</p><p>'+p.result+'</p>'+tags(p)+'<div class="buttons">'+links(p,true)+'</div>'+(p.note?'<p style="font-size:.875rem;margin-top:14px">'+p.note+'</p>':'')+'</section>');
 }
 if(e.target.closest('[data-resume]'))show('<section><h2 id="title">Résumés<span>.</span></h2>'+[['AI-ML','AI & machine learning'],['Full-Stack','Full-stack development']].map(([id,title])=>'<a class="download" download href="Hima-Chhatbar-'+id+'.pdf">'+icon('file')+'<span>'+title+'<small>Download PDF · 1 page</small></span></a>').join('')+'</section>');
 if(e.target===dialog||e.target.closest('.close'))dialog.close();
 if($('#nav').classList.contains('open')&&!e.composedPath().includes($('.hamburger')))menu(false);
});
function menu(open){
 $('#nav').classList.toggle('open',open);
 $('.hamburger').setAttribute('aria-expanded',open);
 $('.hamburger i').innerHTML=svg(open?'x':'menu');
}
$('.hamburger').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('.hamburger').focus()}});
const sections=$$('main>section'),navLinks=$$('nav a');
function mark(){
 let active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.36).pop()||sections[0];
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-5)active=sections.at(-1);
 navLinks.forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',mark,{passive:true}); addEventListener('resize',mark);mark();
let timeout;
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('.email a').textContent.trim());$('output').textContent='Email copied';$('#copy i').innerHTML=svg('check')}
 catch{const range=document.createRange();range.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(range);$('output').textContent='Email selected for copying'}
 clearTimeout(timeout);timeout=setTimeout(()=>{$('output').textContent='';$('#copy i').innerHTML=svg('copy')},2600);
};
const media=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;
function motion(still){
 root.classList.toggle('still',still);
 const label=still?'Play animations':'Pause animations';
 $('#motion').title=label;$('#motion').setAttribute('aria-label',label);$('#motion i').innerHTML=svg(still?'play':'pause');$('.track').removeAttribute('style');
}
motion(media.matches);media.addEventListener('change',()=>motion(media.matches));
$('#motion').onclick=()=>motion(!root.classList.contains('still'));
$('#home').addEventListener('pointermove',e=>{
 if(root.classList.contains('still')||e.pointerType!=='mouse')return;
 $('.track').style.setProperty('--tx',(e.clientX/innerWidth-.5)*22+'px');
 $('.track').style.setProperty('--ty',(e.clientY/innerHeight-.5)*20+'px');
});
$('#home').onpointerleave=()=>$('.track').removeAttribute('style');
