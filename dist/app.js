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
Object.assign(icons,{
 settings:'M10 2h4l.6 2.7 2 .9 2.5-1.3 2 3.5-2 2 .2 2.2 2.3 1.8-1.8 3.6-2.7-.7-2 1.4-.5 3.5H10L9 18.5l-2-1.4-2.6.7-2-3.6L5 12l.1-2-2-2.2 2-3.5 2.5 1.3 2-.9zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 chat:'M20 14a4 4 0 0 1-4 4h-5l-6 4v-5q-2-1-2-4V7a4 4 0 0 1 4-4h10q4 0 4 4zM8 9h8m-8 4h5',
 moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4'
});
const people=['a','b'],avatars=['🦊','🐈‍⬛','🐼','🐺','🐯','🐸','🦉','🐙','🐧','🦝','🐲','🐰','💀','👾','👽','🤖','🥷','👻','🦖','🦇','🍄','🌙','⚡','🛸'];
const initial={a:{name:'Arán',emoji:avatars[0]},b:{name:'Bea',emoji:avatars[1]}};
const prefKey=id=>'root.pref.v2.'+id;
function read(id,fallback){
 try{return JSON.parse(localStorage.getItem(id))??fallback}catch{return fallback}
}
function persist(id,value){
 try{localStorage.setItem(id,JSON.stringify(value));return true}
 catch{alert(t('No se pudo guardar en este navegador.','Could not save in this browser.'));return false}
}
const prefs=id=>({...initial[id],...read(prefKey(id),{})});
let active=null, mode=false, page='home',timer,data=read(key,base),lang,theme,names,types;
const t=(es,en)=>lang==='en'?en:es;
const name=id=>esc(prefs(id).name),avatar=id=>esc(prefs(id).emoji);
const list=type=>data.filter(x=>x.type===type);
function btn(act,label,icon='',cls='btn'){
 return '<button type="button" class="'+cls+'" data-act="'+act+'">'+(icon?ic(icon):'')+label+'</button>'
}
function appearance(){
 const gate=read(prefKey('gate'),{}),p=active?prefs(active):gate;
 lang=p.lang||gate.lang||'es';theme=p.theme||gate.theme||'dark';
 document.documentElement.lang=lang;document.documentElement.dataset.theme=theme;
 document.title='/ROOT · '+t('Laboratorio','Lab');
 names=t({home:'Panel',ctf:'Máquinas CTF',note:'Apuntes',cmd:'Comandos',word:'Glosario',event:'Calendario'},
 {home:'Dashboard',ctf:'CTF machines',note:'Notes',cmd:'Commands',word:'Glossary',event:'Calendar'});
 types=t({ctf:'máquina',note:'apunte',cmd:'comando',word:'término',event:'sesión'},
 {ctf:'machine',note:'note',cmd:'command',word:'term',event:'session'});
 $('chat').innerHTML=ic('chat')+'ChatGPT';
 $('chat').title=t('Abrir ChatGPT en otra pestaña','Open ChatGPT in a new tab');
 $('chat').setAttribute('aria-label',$('chat').title);
}
const logo=ic('root')+'<span><b>/</b>ROOT</span>';
function picker(){
 const other=theme==='dark'?t('Tema claro','Light theme'):t('Tema oscuro','Dark theme');
 $('gate').innerHTML=`<div class="topbar"><div class="logo">${logo}</div>
 <div class="actions">${btn('lang',t('EN','ES'))}<button class="btn" aria-label="${other}" data-act="theme" title="${other}">${ic(theme==='dark'?'sun':'moon')}</button></div></div>
 <div class="chooser"><h1>${mode?t('Editar perfiles','Edit profiles'):t('¿Quién entra hoy?','Who’s here today?')}<span class="accent">_</span></h1>
 <div class="faces">${people.map(id=>btn((mode?'profile:':'enter:')+id,
 '<span class="portrait" aria-hidden="true"><span>'+avatar(id)+'</span>'+(mode?ic('edit'):'')+'</span><strong>'+name(id)+'</strong>','','face '+id)).join('')}</div>
 ${btn('manage',mode?t('Listo','Done'):t('Gestionar perfiles','Manage profiles'),mode?'':'edit','btn manage')}</div>`;
}
function show(title,html){
 modal.innerHTML='<div class="heading"><h2 id="modalTitle">'+esc(title)+'</h2><button aria-label="'+t('Cerrar','Close')+'" data-act="close">'+ic('close')+'</button></div>'+html;
 modal.setAttribute('aria-labelledby','modalTitle');modal.showModal()
}
const saveBtns=()=>'<div class="actions">'+btn('close',t('Cancelar','Cancel'))+'<button class="btn primary">'+t('Guardar','Save')+'</button></div>';
function profile(id){
 const p=prefs(id);
 show(t('Editar perfil','Edit profile'),`<form id="profileForm">
 <div class="profileHead"><span id="preview" class="mini ${id}">${avatar(id)}</span>
 <label>${t('Nombre','Name')}<input name="display" value="${name(id)}" maxlength="24" required></label></div>
 <fieldset><legend>Avatar</legend><div class="emojiGrid">${avatars.map(em=>`<label><input type="radio" name="emoji" value="${em}" ${em===p.emoji?'checked':''}><span>${em}</span></label>`).join('')}</div></fieldset>
 ${saveBtns()}</form>`);
 $('profileForm').onchange=e=>{if(e.target.name==='emoji')$('preview').textContent=e.target.value};
 $('profileForm').onsubmit=e=>{
 e.preventDefault();const f=new FormData(e.target),v=f.get('display').trim();
 if(!v||v.toLowerCase()===prefs(id==='a'?'b':'a').name.toLowerCase())return alert(t('Usad dos nombres distintos.','Choose two different names.'));
 if(persist(prefKey(id),{...prefs(id),name:v,emoji:f.get('emoji')})){modal.close();render()}
 }
}
function settings(){
 const choices=(k,options,value)=>options.map(([id,text,icon])=>`<label><input type="radio" name="${k}" value="${id}" ${value===id?'checked':''}><span>${icon?ic(icon):''}${text}</span></label>`).join('');
 show(t('Ajustes','Settings'),`<form id="options">
 <div class="profileHead"><span class="mini ${active}">${avatar(active)}</span><strong>${name(active)}</strong>${btn('profile:'+active,t('Editar perfil','Edit profile'),'edit')}</div>
 <fieldset><legend>${t('Idioma','Language')}</legend><div class="choices">${choices('lang',[['es','Español'],['en','English']],lang)}</div></fieldset>
 <fieldset><legend>${t('Tema','Theme')}</legend><div class="choices">${choices('theme',[['light',t('Claro','Light'),'sun'],['dark',t('Oscuro','Dark'),'moon']],theme)}</div></fieldset>
 <small>${t('Las preferencias se guardan por perfil en este navegador. La biblioteca es compartida.','Preferences are saved per profile in this browser. Both profiles share the library.')}</small>
 ${saveBtns()}</form>`);
 $('options').onsubmit=e=>{e.preventDefault();if(persist(prefKey(active),{...prefs(active),...Object.fromEntries(new FormData(e.target))})){modal.close();render()}}
}
function team(){
 show(t('Perfiles','Profiles'),people.map(id=>`<div class="row"><span class="mini ${id}">${avatar(id)}</span><div><h3>${name(id)}</h3><small>${list('ctf').filter(x=>x[id]).length} / ${list('ctf').length} CTF</small></div>${id===active?btn('profile:'+id,t('Editar','Edit'),'edit'):btn('enter:'+id,t('Entrar','Switch'))}</div>`).join('')+'<div class="actions">'+btn('switch',t('Cambiar perfil','Switch profile'),'people')+btn('settings',t('Ajustes','Settings'),'settings')+'</div>')
}
function toast(s){$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2900)}
function save(next){
 if(persist(key,next)){data=next;modal.close();render();toast(t('Guardado en este navegador','Saved in this browser'))}
}
const tile=(k,col=colors[k])=>'<span class="tile" style="--color:'+col+'">'+ic(k)+'</span>';
const tag=x=>'<span class="tag '+(x[active]?'':'pending')+'">'+(x[active]?t('✓ Completada','✓ Completed'):t('Pendiente','Pending'))+'</span>';
const category=x=>x.type==='event'?new Date(x.cat+'T12:00').toLocaleDateString(lang):esc(x.cat);
const level=x=>lang==='en'&&x.level==='Fácil'?'Easy':esc(x.level);
function row(x){return btn('edit:'+x.id,tile(x.type)+'<div><h3>'+esc(x.title)+'</h3><small>'+category(x)+(x.level?' · '+level(x):'')+'</small></div>'+(x.type==='ctf'?tag(x):ic('chev')),'','row')}
function panel(k,title){const items=list(k).slice(0,3);return '<div class="box"><div class="heading"><h2>'+title+'</h2>'+btn('go:'+k,t(k==='ctf'?'Ver todas':'Ver todos','View all'),'','link')+'</div>'+(items.map(row).join('')||'<div class="empty">'+t('Sin registros','No entries')+'</div>')+'</div>'}
function metric(k,icon,n,label){return btn('go:'+k,tile(icon,colors[k])+'<div><small>'+label+'</small><strong>'+n+'</strong></div>','','metric')}
function dashboard(){
 const date=new Date().toLocaleDateString(lang,{weekday:'long',day:'numeric',month:'long'}).toUpperCase();
 return `<div class="hero"><div><div class="cap">${date}</div><h1>${t('Hola, ','Hi, ')}${name(active)}<span class="accent">_</span></h1><p>${t('Tu laboratorio de ciberseguridad','Your cybersecurity lab')}</p>${btn('new:note',t('Nuevo apunte','New note'),'plus','btn primary')}</div></div>
 <div class="metrics">${metric('ctf','cup',list('ctf').filter(x=>x[active]).length,t('CTF completados','Completed CTFs'))+metric('note','note',list('note').length,names.note)+metric('cmd','cmd',list('cmd').length,names.cmd)}</div>
 <div class="cols">${panel('ctf',t('Últimas máquinas','Recent machines'))+panel('note',t('Apuntes recientes','Recent notes'))}</div>`
}
function card(x){
 const text=esc(x.body.slice(0,200))+(x.body.length>200?'…':'');
 const ctf=x.type==='ctf',cmd=x.type==='cmd';
 return `<article class="card"><small>${names[x.type]} · ${category(x)}</small><h3>${esc(x.title)}</h3>
 ${ctf?'<div>'+tag(x)+' · '+level(x)+'</div>':''}
 ${cmd?'<pre>'+esc(x.body)+'</pre>':'<p>'+text+'</p>'}
 <div class="actions">${cmd?btn('copy:'+x.id,t('Copiar','Copy'),'copy'):''}
 ${ctf&&/^https:\/\//.test(x.url)?'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(x.url)+'">'+t('Abrir sala','Open room')+'</a>':''}
 ${btn('edit:'+x.id,t('Editar','Edit'),'edit')}</div></article>`
}
function render(){
 appearance();document.body.classList.toggle('picking',!active);
 if(!active){$('view').innerHTML='';$('rail').innerHTML='';return picker()}
 $('gate').innerHTML='';
 const nav=k=>btn('go:'+k,names[k],k,'nav '+(page===k?'active':''));
 $('rail').innerHTML=btn('go:home',logo,'','logo')+'<div class="cap">'+t('ESPACIO DE TRABAJO','WORKSPACE')+'</div>'+['home','ctf','event'].map(nav).join('')+'<div class="cap">'+t('BIBLIOTECA','LIBRARY')+'</div>'+['note','cmd','word'].map(nav).join('')+
 '<div class="bottom">'+btn('backup',t('Copias de seguridad','Backups'),'export','nav')+btn('settings',t('Ajustes','Settings'),'settings','nav')+btn('switch',t('Cambiar perfil','Switch profile'),'people','nav')+'<div class="local">● '+t('Guardado local','Local storage')+'</div></div>';
 $('people').innerHTML=btn('team','<span aria-hidden="true">'+avatar(active)+'</span><b>'+name(active)+'</b>','','who '+active);
 $('people').firstChild.setAttribute('aria-label',t('Perfil de ','Profile of ')+prefs(active).name);
 q.placeholder=t('Buscar en /ROOT','Search /ROOT');q.setAttribute('aria-label',q.placeholder);
 $('menu').setAttribute('aria-label',t('Menú','Menu'));
 $('crumb').innerHTML='<b>~</b> / '+names[page];const s=q.value.trim().toLowerCase();
 if(!s&&page==='home'){$('view').innerHTML=dashboard();return}
 let rows=s?data.filter(x=>[x.title,x.cat,x.body].join(' ').toLowerCase().includes(s)):list(page);
 if(!s&&page==='event')rows.sort((a,b)=>a.cat.localeCompare(b.cat));
 $('view').innerHTML='<div class="heading"><h1>'+(s?t('Resultados','Results')+' ('+rows.length+')':names[page])+'</h1>'+(s?btn('go:'+page,t('Cerrar búsqueda','Clear search'),'close'):btn('new:'+page,t('Añadir ','Add ')+types[page],'plus','btn primary'))+'</div>'+(rows.length?'<div class="grid">'+rows.map(card).join('')+'</div>':'<div class="empty box">'+(s?t('No hay coincidencias.','No matches.'):t('Aún no hay registros.','No entries yet.'))+'</div>')
}
function editor(k,x){
 const field=(n,label,kind='text',def='',req=true)=>'<label>'+label+'<input '+(req?'required':'')+' type="'+kind+'" name="'+n+'" value="'+esc(x?.[n]??def)+'"></label>';
 const check=id=>'<label><input type="checkbox" name="'+id+'" '+(x?.[id]?'checked':'')+'>'+name(id)+'</label>';
 const ctf=k==='ctf',event=k==='event';
 show((x?t('Editar ','Edit '):t('Añadir ','Add '))+types[k],`<form id="form">
 ${field('title',t('Título','Title'))}
 ${field('cat',event?t('Fecha','Date'):ctf?t('Plataforma','Platform'):t('Categoría','Category'),event?'date':'text',ctf?'TryHackMe':event?'':'General')}
 ${ctf?field('url',t('Enlace HTTPS','HTTPS link'),'url','',false)+field('level',t('Dificultad','Difficulty'),'text',t('Fácil','Easy'))+'<small>'+t('Completada por','Completed by')+'</small><div class="checks">'+people.map(check).join('')+'</div>':''}
 <label>${k==='cmd'?t('Comando','Command'):t('Contenido','Content')}<textarea name="body" rows="${k==='note'?12:4}">${esc(x?.body)}</textarea></label>
 <div class="actions">${x?btn('delete:'+x.id,t('Eliminar','Delete'),'','danger'):''}${saveBtns()}</div></form>`);
 $('form').onsubmit=e=>{
 e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
 if(!v.title.trim()||!v.cat.trim())return alert(t('Completad los campos obligatorios.','Please fill in the required fields.'));
 if(v.url&&!/^https:\/\//.test(v.url))return alert(t('Usad un enlace HTTPS.','Use an HTTPS link.'));
 if(ctf){v.a=!!v.a;v.b=!!v.b}
 save([{...v,id:x?.id||crypto.randomUUID(),type:k},...data.filter(r=>r!==x)])
 }
}
function backup(){
 show(t('Copias de seguridad','Backups'),'<form><p>'+t('La copia contiene la biblioteca y el progreso de ambos perfiles en texto sin cifrar. Los ajustes personales se conservan aparte.','The unencrypted copy contains the library and progress for both profiles. Personal settings are kept separately.')+'</p>'+btn('download',t('Exportar JSON','Export JSON'),'export','btn primary')+'<label>'+t('Restaurar una copia de /ROOT','Restore a /ROOT backup')+'<input id="file" type="file" accept=".json"></label><small>'+t('La restauración sustituye los datos locales de ambos perfiles.','Restoring replaces local data for both profiles.')+'</small></form>');
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{const a=JSON.parse(await file.text());
 if(!Array.isArray(a)||new Set(a.map(x=>x.id)).size!==a.length||!a.every(x=>typeof x.id==='string'&&/^[a-z0-9-]+$/.test(x.id)&&Object.hasOwn(types,x.type)&&['title','cat','body'].every(k=>typeof x[k]==='string')&&(x.type!=='ctf'||(typeof x.url==='string'&&typeof x.level==='string'&&typeof x.a==='boolean'&&typeof x.b==='boolean'))))throw Error();
 if(confirm(t('¿Sustituir el contenido local por '+a.length+' registros?','Replace local data with '+a.length+' entries?')))save(a)
 }catch{alert(t('Copia de /ROOT no válida. No se han cambiado los datos.','Invalid /ROOT backup. Nothing was changed.'))}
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
 case 'delete':if(confirm(t('¿Eliminar «'+x.title+'»?','Delete “'+x.title+'”?')))save(data.filter(v=>v!==x));break;
 case 'copy':try{await navigator.clipboard.writeText(x.body);toast(t('Comando copiado','Command copied'))}catch{toast(t('Selecciona el texto para copiarlo','Select the text to copy it'))};break;
 case 'backup':backup();break;
 case 'download':{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='ROOT-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);break}
 case 'team':team();break;
 case 'manage':mode=!mode;picker();break;
 case 'profile':profile(k);break;
 case 'settings':settings();break;
 case 'enter':case 'switch':
 modal.close();active=k||null;mode=false;page='home';q.value='';$('toast').textContent='';
 if(active){const p=prefs(active);if(!p.lang||!p.theme)persist(prefKey(active),{lang,theme,...p})}
 render();window.scrollTo(0,0);break;
 case 'theme':case 'lang':
 persist(prefKey('gate'),{lang:act==='lang'?t('en','es'):lang,theme:act==='theme'?(theme==='dark'?'light':'dark'):theme});render();break
 }
});
$('menu').onclick=()=>$('rail').classList.toggle('open');
$('lens').innerHTML=ic('search');
q.oninput=render;document.onkeydown=e=>{
 if(modal.open||!active)return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();q.focus()}
 if(e.key==='Escape'){q.value='';render();$('rail').classList.remove('open')}
};
window.onstorage=e=>{
 if(e.key===key&&e.newValue){data=JSON.parse(e.newValue);render();toast(t('Cambios en otra pestaña','Data updated in another tab'))}
 if(e.key?.startsWith('root.pref.'))render()
};
render()
