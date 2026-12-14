const menuData = [
  {category:'Ensaladas y entrantes', items:[
    ['ensalada-estacion','Ensalada La Estación','Lechuga, tomate, atún, cebolla, maíz, zanahoria y huevo duro',[9.9]],
    ['bulebar-2007','BuleBar 2007','Tomate, cebolla, boquerones en vinagre y anchoas',[10.9]],
    ['ave-cesar','Ave César','Mezclum, bacon, queso, nueces, pollo empanado y salsa César',[12.9]],
    ['ensaladilla-rusa','Ensaladilla rusa','',[4.9,8.9,12.9]],
    ['ensaladilla-gambas','Ensaladilla de gambas','',[5.9,9.9,13.9]],
    ['salmorejo','Salmorejo cordobés','Huevos y piquitos de jamón',[4.9,8.9,12.9]],
    ['mazamorra','Mazamorra','Almendra, aceituna negra y huevo',[4.9,8.9,12.9]],
    ['boquerones-vinagre','Boquerones en vinagre','',[5.9,9.9,13.9]],
    ['matrimonio','Matrimonio','Anchoas y boquerones sobre base de tomate natural y salsa verde',[6.9,10.9,14.9]]
  ]},
  {category:'Entrantes calientes',items:[
    ['alcachofas','Alcachofas confitadas','A la plancha con foie y jamón ibérico',[13.9,18.9]],
    ['mix-verduras','Mix de verduras','Setas, espárragos, habitas baby, jamón y huevo',[10.9]],
    ['croquetas','Croquetas','Jamón · Chuleta · Jalapeños · Cabrales',[5.9,9.9,13.9]],
    ['mix-croquetas','Mix de croquetas','Surtido de 4 croquetas (una de cada sabor)',[5.9]],
    ['bravas','Patatas bravas','',[5.9,9.9,13.9]],
    ['volcan-papas','Volcán de papas','Con gulas, jamón y huevo frito',[13.9]],
    ['papas-camperas','Papas camperas','Con huevos, torreznos y pimientos fritos',[14.9]],
    ['papas-arrieras','Papas arrieras','Con gambas al ajillo y alioli',[15.9]]
  ]},
  {category:'Pescados',items:[
    ['calamares','Calamares','',[10.9,14.9]],['rosada','Rosada','Frita · a la plancha',[10.9,14.9]],
    ['gambas','Gambas','Fritas · al ajillo',[10.9,14.9]],['bacalao','Bacalao','Frito · con tomate',[10.9,14.9]],
    ['arana','Araña frita','',[10.9,14.9]],['choco','Choco frito','',[10.9,14.9]],['boquerones-fritos','Boquerones fritos','',[10.9,14.9]],
    ['fritura','Fritura de pescado','',[14.9,19.9]],['pulpo','Pulpo a la plancha','Con parmentier de patata y puré de mango',[19.9]]
  ]},
  {category:'Carnes',items:[
    ['flamenquin','Flamenquín cordobés','',[13.9]],['presa-iberica','Presa ibérica D.O. Los Pedroches','',[19.9]],
    ['churrasco','Churrasco ibérico','Con salsa verde y mozárabe',[18.9]],['boina-verde','Boina verde','Lomo con pimientos, salsa verde y patatas fritas',[12.9,16.9]],
    ['lechon','Lechón D.O. Los Pedroches','',[12.9,16.9]],['torreznos','Torreznos de Soria','',[12.9,16.9]],
    ['callos','Callos caseros con patatas','',[10.9,14.9]],['carrillada','Carrillada ibérica','',[16.9]],['rabo','Rabo de toro','',[19.9]],['presa-angus','Presa de Angus','',[24.9]]
  ]},
  {category:'Hamburguesas y bocatas',items:[
    ['muy-gourmet','Burger Muy Gourmet','180 g carne Angus, cheddar fundido, bacon, cebolla y salsa burger',[15.9]],
    ['muy-iberica','Burger Muy Ibérica','180 g carne de cerdo 100% ibérico de bellota, mezclum y tomate. Torreznos, queso chili y salsa de jamón ibérico',[14.9]],
    ['muy-serrana','Burger Muy Serrana','Carne de presa ibérica con jamón, pimientos y queso crema',[14.9]],
    ['crispy-chicken','Burger Crispy Chicken','Pollo crujiente, mezclum, queso fundido y salsa burger',[13.9]],
    ['bocata-calamares','Bocata de calamares','',[9.9]],['serranito','Serranito deluxe','',[9.9]],['flamenking','Bocata de Flamenking','',[9.9]]
  ]},
  {category:'Postres con helado',note:'Todos a 6,9 €',items:[
    ['tarta-queso','Tarta de queso tradicional','',[6.9]],['tarta-lotus','Tarta de Lotus','',[6.9]],['tarta-pistacho','Tarta de pistacho','',[6.9]],
    ['tarta-zanahoria','Tarta de zanahoria','',[6.9]],['coulant','Coulant de chocolate','',[6.9]],['brioche','Brioche de torrija caramelizada','',[6.9]]
  ]},
  {category:'Para los peques',items:[
    ['pollo-patatas','Filete de pollo empanado con patatas','',[9.5]],['mix-peques','Mix de croquetas y nuggets','',[9.9]],['chicken-junior','Chicken Burger Junior','',[10.5]]
  ]}
];

const menuEl=document.querySelector('#menu'), form=document.querySelector('#vote-form'), statusEl=document.querySelector('#status');
const configured=window.SUPABASE_URL && window.SUPABASE_ANON_KEY && !window.SUPABASE_URL.includes('TU-PROYECTO') && !window.SUPABASE_ANON_KEY.includes('TU_CLAVE');
function money(n){return new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(n)}
function renderMenu(){
  const categoryIcons={'Ensaladas y entrantes':'🥗','Entrantes calientes':'🍤','Pescados':'🐟','Carnes':'🥩','Hamburguesas y bocatas':'🍔','Postres con helado':'🍰','Para los peques':'🍗'};
  document.querySelector('#category-nav').innerHTML=menuData.map((group,i)=>`<a href="#category-${i}">${group.category}</a>`).join('');
  menuEl.innerHTML=menuData.map((group,i)=>`<section class="category" id="category-${i}"><div class="category-head"><h3><span class="category-icon" aria-hidden="true">${categoryIcons[group.category]}</span>${group.category}</h3>${group.note?`<span>${group.note}</span>`:''}</div><div class="dish-list">${group.items.map(([id,name,desc,prices])=>{const sizeNames=prices.length===3?['Tapa','Media','Entera']:prices.length===2?['Media','Entera']:[];const prep=id==='calamares'?`<div class="prep-options" role="radiogroup" aria-label="Preferencia para los calamares"><label class="prep-choice"><input type="radio" name="prep-calamares" value="Fritos" disabled><span>Fritos</span></label><label class="prep-choice"><input type="radio" name="prep-calamares" value="A la plancha" disabled><span>A la plancha</span></label></div>`:'';return `<div class="dish"><input type="checkbox" id="pick-${id}" class="pick" data-id="${id}" data-name="${name}"><label class="dish-copy" for="pick-${id}"><strong>${name}</strong>${desc?`<small>${desc}</small>`:''}</label><span class="dish-price">${prices.length===1?money(prices[0]):prices.map(money).join(' · ')}</span>${prices.length>1?`<select class="price-choice" aria-label="Tamaño del plato para ${name}" disabled>${prices.map((p,j)=>`<option value="${p}">${sizeNames[j]} · ${money(p)}</option>`).join('')}</select>`:''}${prep}</div>`}).join('')}</div></section>`).join('');
  menuEl.addEventListener('change',e=>{if(e.target.matches('.pick')){const dish=e.target.closest('.dish'),select=dish.querySelector('.price-choice'),prep=dish.querySelectorAll('.prep-choice input');if(select)select.disabled=!e.target.checked;prep.forEach(radio=>{radio.disabled=!e.target.checked;if(!e.target.checked)radio.checked=false;});}});
}
function selectedItems(){return [...document.querySelectorAll('.pick:checked')].map(box=>{const dish=box.closest('.dish'),select=dish.querySelector('.price-choice'),prep=dish.querySelector('.prep-choice input:checked');return {id:box.dataset.id,name:box.dataset.name,price:select?Number(select.value):Number(menuData.flatMap(g=>g.items).find(i=>i[0]===box.dataset.id)[3][0]),...(prep?{preparation:prep.value}:{})}})}
function headers(extra={}){return {'apikey':window.SUPABASE_ANON_KEY,'Authorization':`Bearer ${window.SUPABASE_ANON_KEY}`,'Content-Type':'application/json',...extra}}
async function loadVotes(){if(!configured){statusEl.className='status warning';statusEl.textContent='Falta conectar Supabase. Sigue los pasos de README.md para activar el recuento compartido antes de publicar.';document.querySelector('#submit').disabled=true;drawResults([]);return []}try{const res=await fetch(`${window.SUPABASE_URL}/rest/v1/votes?select=name,items,created_at&order=created_at.asc`,{headers:headers()});if(!res.ok)throw Error('No se pudieron cargar los votos.');const votes=await res.json();drawResults(votes);return votes}catch(err){statusEl.className='status warning';statusEl.textContent='No se pudo conectar con la encuesta. Revisa la configuración de Supabase.';document.querySelector('#submit').disabled=true;drawResults([]);return []}}
function drawResults(votes){document.querySelector('#voter-count').textContent=votes.length;document.querySelector('#names').textContent=votes.length?votes.map(v=>v.name).join(' · '):'Todavía no hay votos.';const tally={};let total=0;votes.forEach(v=>(v.items||[]).forEach(item=>{if(!tally[item.id])tally[item.id]={name:item.name,count:0,cost:0,preparations:{}};tally[item.id].count++;tally[item.id].cost+=Number(item.price)||0;if(item.preparation)tally[item.id].preparations[item.preparation]=(tally[item.id].preparations[item.preparation]||0)+1;total+=Number(item.price)||0}));const sorted=Object.values(tally).sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name,'es'));document.querySelector('#stats').innerHTML=sorted.length?sorted.map(x=>{const prepText=Object.entries(x.preparations).map(([prep,n])=>`${prep}: ${n}`).join(' · ');return `<div class="stat-row"><div><strong>${x.name}</strong><span>${x.count} ${x.count===1?'voto':'votos'} · ${money(x.cost)} estimados${prepText?`<br>${prepText}`:''}</span></div><div class="bar-wrap"><i style="width:${Math.max(4,Math.round(x.count/votes.length*100))}%"></i></div><b>${Math.round(x.count/votes.length*100)}%</b></div>`}).join(''):'<p class="muted">Aún no hay selecciones. ¡Sé la primera persona en votar!</p>';document.querySelector('#group-total').textContent=money(total);document.querySelector('#per-person').textContent=votes.length?money(total/votes.length):'—'}
form.addEventListener('submit',async e=>{e.preventDefault();if(!configured)return;const name=document.querySelector('#voter-name').value.trim(),boxes=[...document.querySelectorAll('.pick:checked')];if(!boxes.length){statusEl.className='status warning';statusEl.textContent='Elige al menos un plato antes de enviar.';return}if(boxes.some(box=>box.dataset.id==='calamares'&&!box.closest('.dish').querySelector('.prep-choice input:checked'))){statusEl.className='status warning';statusEl.textContent='Indica si prefieres los calamares fritos o a la plancha.';document.querySelector('#pick-calamares').closest('.dish').scrollIntoView({behavior:'smooth',block:'center'});return}const items=selectedItems(),button=document.querySelector('#submit');button.disabled=true;button.textContent='Guardando…';statusEl.className='status';statusEl.textContent='';try{const res=await fetch(`${window.SUPABASE_URL}/rest/v1/votes`,{method:'POST',headers:headers({'Prefer':'return=minimal'}),body:JSON.stringify({name,items})});if(res.status===409){statusEl.className='status warning';statusEl.textContent='Ese nombre ya ha votado. Cada persona puede enviar un voto.'}else if(!res.ok){throw Error('No se pudo guardar el voto.')}else{statusEl.className='status success';statusEl.textContent='¡Voto guardado! Gracias. Ya aparece en el recuento.';form.reset();document.querySelectorAll('.price-choice,.prep-choice input').forEach(s=>s.disabled=true);await loadVotes()}}catch(err){statusEl.className='status warning';statusEl.textContent='No se pudo guardar el voto. Inténtalo de nuevo más tarde.'}finally{button.disabled=false;button.innerHTML='Guardar mi voto <span>↗</span>'}});
renderMenu();loadVotes();setInterval(loadVotes,30000);
