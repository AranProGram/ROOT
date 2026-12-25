const $=id=>document.getElementById(id), modal=$('modal'), q=$('query'), key='root.lab.v1';
const icons={
root:'M3 3h18v18H3z M6 8l4 4-4 4m6 0h6',
home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
ctf:'M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0',
note:'M5 2h10l5 5v15H5z M14 2v6h6M9 12h7m-7 5h5',
cmd:'M3 5l7 7-7 7m10 0h8',word:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
event:'M3 5h18v16H3zM7 2v6m10-6v6M3 11h18',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
export:'M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M19 5 5 19',
edit:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',copy:'M9 9h12v12H9zM5 15H3V3h12v2',
cup:'M7 3h10v6a5 5 0 0 1-10 0zM7 5H2q0 7 6 7m9-7h5q0 7-6 7M12 14v6m-5 1h10',
chev:'M9 6l6 6-6 6',people:'M15 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 21a7 7 0 0 1 14 0'
};
const ic=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
const names={home:'Panel',ctf:'Máquinas CTF',note:'Apuntes',cmd:'Comandos',word:'Glosario',event:'Calendario'};
const types={ctf:'máquina',note:'apunte',cmd:'comando',word:'término',event:'sesión'};
const colors={ctf:'#57f6bd',note:'#ba9bff',cmd:'#68baff',word:'#ffa485',event:'#f399db'};
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const base=[
['ctf','Basic Pentesting','TryHackMe','Identificación de servicios, permisos y autenticación.','basicpentestingjt'],
['ctf','CyberHeroes','TryHackMe','Seguridad de aplicaciones web.','cyberheroes'],
['note','Fundamentos de Linux','Linux','Los permisos se agrupan en propietario, grupo y otros. La letra r indica lectura, w escritura y x ejecución. En directorios, x permite atravesarlos.'],
['note','Puertos y servicios','Redes','Una misma dirección IP puede ofrecer distintas aplicaciones. HTTP usa por defecto el puerto 80 y HTTPS el 443. El número de puerto por sí solo no confirma la aplicación.'],
['note','Autenticación y autorización','Seguridad web','La autenticación verifica quién eres. La autorización determina qué acciones puedes realizar sobre un recurso.'],
['cmd','Directorio actual','Linux','pwd'],['cmd','Archivos y permisos','Linux','ls -la'],['cmd','Uso del disco','Linux','df -h'],['cmd','Interfaces de red','Redes','ip -br addr'],
['word','SMB','Redes','Server Message Block. Protocolo para compartir archivos e impresoras en una red.'],['word','Bastionado','Seguridad','Proceso de reducir la exposición de un sistema mediante parches, permisos mínimos y desactivación de servicios innecesarios.']
].map(([type,title,cat,body,slug],i)=>({id:String(i),type,title,cat,body,...(slug?{a:true,b:true,level:'Fácil',url:'https://tryhackme.com/room/'+slug}:{})}));
let data=JSON.parse(localStorage.getItem(key)||'null')||base, page='home', timer;
const list=t=>data.filter(x=>x.type===t),done=x=>x.a&&x.b;
function toast(s){$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2900)}
function save(next){
 try{localStorage.setItem(key,JSON.stringify(next))}catch{alert('No se pudo guardar. Comprueba el espacio disponible.');return}
 data=next;modal.close();render();toast('Guardado en este navegador')
}
function btn(act,label,icon='',cls='btn'){return '<button type="button" class="'+cls+'" data-act="'+act+'">'+(icon?ic(icon):'')+label+'</button>'}
const tile=(k,col=colors[k])=>'<span class="tile" style="--color:'+col+'">'+ic(k)+'</span>';
const tag=x=>'<span class="tag '+(done(x)?'':'pending')+'">'+(done(x)?'✓ Completada':x.a?'Arán ✓':x.b?'Bea ✓':'Pendiente')+'</span>';
function row(x){return btn('edit:'+x.id,tile(x.type)+'<div><h3>'+esc(x.title)+'</h3><small>'+esc(x.cat)+(x.level?' · '+esc(x.level):'')+'</small></div>'+(x.type==='ctf'?tag(x):ic('chev')),'','row')}
function panel(t,title){const items=list(t).slice(0,3);return '<div class="box"><div class="heading"><h2>'+title+'</h2>'+btn('go:'+t,'Ver '+(t==='ctf'?'todas':'todos'),'','link')+'</div>'+(items.map(row).join('')||'<div class="empty">Sin registros</div>')+'</div>'}
function metric(t,icon,n,label){return btn('go:'+t,tile(icon,colors[t])+'<div><small>'+label+'</small><strong>'+n+'</strong></div>','','metric')}
function dashboard(){
const date=new Date().toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'}).toUpperCase();
return '<div class="hero"><div><div class="cap">'+date+'</div><h1>Hola, Arán y Bea<span class="accent">_</span></h1><p>Vuestro laboratorio de ciberseguridad</p>'+btn('new:note','Nuevo apunte','plus','btn primary')+'</div></div><div class="metrics">'+metric('ctf','cup',list('ctf').filter(done).length,'CTF completados')+metric('note','note',list('note').length,'Apuntes')+metric('cmd','cmd',list('cmd').length,'Comandos')+'</div><div class="cols">'+panel('ctf','Últimas máquinas')+panel('note','Apuntes recientes')+'</div>'
}
function card(x){return '<article class="card"><small>'+esc(names[x.type])+' · '+esc(x.cat)+'</small><h3>'+esc(x.title)+'</h3>'+(x.type==='ctf'?'<div>'+tag(x)+' · '+esc(x.level)+'</div>':'')+(x.type==='cmd'?'<pre>'+esc(x.body)+'</pre>':'<p>'+esc(x.body.slice(0,200))+(x.body.length>200?'…':'')+'</p>')+'<div class="actions">'+(x.type==='cmd'?btn('copy:'+x.id,'Copiar','copy'):'')+(x.type==='ctf'&&/^https:\/\//.test(x.url)?'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(x.url)+'">Abrir sala</a>':'')+btn('edit:'+x.id,'Editar','edit')+'</div></article>'}
function render(){
const nav=k=>btn('go:'+k,names[k],k,'nav '+(page===k?'active':''));
$('rail').innerHTML=btn('go:home',ic('root')+'<span><b>/</b>ROOT</span>','','logo')+'<div class="cap">ESPACIO DE TRABAJO</div>'+['home','ctf','event'].map(nav).join('')+'<div class="cap">BIBLIOTECA</div>'+['note','cmd','word'].map(nav).join('')+'<div class="bottom">'+btn('backup','Copias de seguridad','export','nav')+btn('team','Arán y Bea','people','nav')+'<div class="local">● Guardado local</div></div>';
$('crumb').innerHTML='<b>~</b> / '+names[page];let s=q.value.trim().toLowerCase();
if(!s&&page==='home'){$('view').innerHTML=dashboard();return}
let rows=s?data.filter(x=>[x.title,x.cat,x.body].join(' ').toLowerCase().includes(s)):list(page);
if(!s&&page==='event')rows.sort((a,b)=>a.cat.localeCompare(b.cat));
$('view').innerHTML='<div class="heading"><h1>'+(s?'Resultados ('+rows.length+')':names[page])+'</h1>'+(s?btn('go:'+page,'Cerrar búsqueda','close'):btn('new:'+page,'Añadir '+types[page],'plus','btn primary'))+'</div>'+(rows.length?'<div class="grid">'+rows.map(card).join('')+'</div>':'<div class="empty box">'+(s?'No hay coincidencias.':'Aún no hay registros. Añadid el primero desde el botón superior.')+'</div>')
}
function show(title,html){modal.innerHTML='<div class="heading"><h2>'+esc(title)+'</h2><button aria-label="Cerrar" data-act="close">'+ic('close')+'</button></div>'+html;modal.showModal()}
function editor(t,x){
const field=(name,label,kind='text',def='',req=true)=>'<label>'+label+'<input '+(req?'required':'')+' type="'+kind+'" name="'+name+'" value="'+esc(x?.[name]??def)+'"></label>';
const check=(k,l)=>'<label><input type="checkbox" name="'+k+'" '+(x?.[k]?'checked':'')+'>'+l+'</label>';
show((x?'Editar ':'Añadir ')+types[t],'<form id="form">'+field('title','Título')+field('cat',t==='event'?'Fecha':t==='ctf'?'Plataforma':'Categoría',t==='event'?'date':'text',t==='ctf'?'TryHackMe':t==='event'?'':'General')+(t==='ctf'?field('url','Enlace HTTPS','url','',false)+field('level','Dificultad','text','Fácil')+'<small>Completada por</small><div class="checks">'+check('a','Arán')+check('b','Bea')+'</div>':'')+'<label>'+(t==='cmd'?'Comando':'Contenido')+'<textarea name="body" rows="'+(t==='note'?12:4)+'">'+esc(x?.body)+'</textarea></label><div class="actions">'+(x?btn('delete:'+x.id,'Eliminar','','danger'):'')+btn('close','Cancelar')+'<button class="btn primary">Guardar</button></div></form>');
$('form').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));if(!v.title.trim()||!v.cat.trim())return alert('Completad los campos obligatorios.');if(v.url&&!/^https:\/\//.test(v.url))return alert('Usad un enlace HTTPS.');if(t==='ctf'){v.a=!!v.a;v.b=!!v.b}save([{...v,id:x?.id||crypto.randomUUID(),type:t},...data.filter(r=>r!==x)])}
}
function backup(){
show('Copias de seguridad','<form><p>Los cambios se guardan en este navegador. Exportad una copia para conservarlos o trasladarlos a otro equipo. La copia contiene los datos en texto sin cifrar.</p>'+btn('download','Exportar JSON','export','btn primary')+'<label>Restaurar una copia de /ROOT<input id="file" type="file" accept=".json"></label><small>La restauración sustituye los datos locales de ambos perfiles.</small></form>');
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{const a=JSON.parse(await file.text());
 if(!Array.isArray(a)||new Set(a.map(x=>x.id)).size!==a.length||!a.every(x=>typeof x.id==='string'&&/^[a-z0-9-]+$/.test(x.id)&&Object.hasOwn(types,x.type)&&['title','cat','body'].every(k=>typeof x[k]==='string')&&(x.type!=='ctf'||(typeof x.url==='string'&&typeof x.level==='string'&&typeof x.a==='boolean'&&typeof x.b==='boolean'))))throw Error();
 if(confirm('¿Sustituir el contenido local por '+a.length+' registros?'))save(a)
 }catch{alert('Copia de /ROOT no válida. No se han cambiado los datos.')}
}
}
document.addEventListener('click',async e=>{
 if(!e.target.closest('aside,#menu'))$('rail').classList.remove('open');
 const el=e.target.closest('[data-act]');if(!el)return;
 const [act,k]=el.dataset.act.split(':'),x=data.find(r=>r.id===k);
 $('rail').classList.remove('open');
 switch(act){
 case 'go':page=k;q.value='';render();window.scrollTo(0,0);break;
 case 'new':editor(k);break;
 case 'edit':editor(x.type,x);break;
 case 'close':modal.close();break;
 case 'delete':if(confirm('¿Eliminar «'+x.title+'»?'))save(data.filter(v=>v!==x));break;
 case 'copy':try{await navigator.clipboard.writeText(x.body);toast('Comando copiado')}catch{toast('Selecciona el texto para copiarlo')};break;
 case 'backup':backup();break;
 case 'download':{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='ROOT-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);break}
 case 'team':show('Progreso individual',['Arán','Bea'].map((name,i)=>'<div class="row"><div>'+name+'</div>'+list('ctf').filter(x=>x[i?'b':'a']).length+' de '+list('ctf').length+' máquinas</div>').join('')+'<p class="muted">Los dos perfiles comparten los datos de este navegador. Aún no se sincronizan entre equipos.</p>');break
 }
});
$('menu').onclick=()=>$('rail').classList.toggle('open');
$('lens').innerHTML=ic('search');$('people').innerHTML=btn('team','<span class="avatar">A</span><span class="avatar">B</span>','','people');$('people').firstChild.style.display='flex';$('people').firstChild.setAttribute('aria-label','Progreso individual');
q.oninput=render;document.onkeydown=e=>{if(modal.open)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();q.focus()}if(e.key==='Escape'){q.value='';render();$('rail').classList.remove('open')}};
window.onstorage=e=>{if(e.key===key&&e.newValue){modal.close();data=JSON.parse(e.newValue);render();toast('Cambios recibidos de otra pestaña')}};
render()
