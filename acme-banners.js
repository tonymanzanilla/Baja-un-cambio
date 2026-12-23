(() => {
const phone='5491173556626';
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.8 11.6a8.8 8.8 0 0 1-13.1 7.7L3 20.5l1.3-4.6a8.8 8.8 0 1 1 16.5-4.3Z"/><path d="M8.2 7.5c.5-.3 1.1 1.7 1.3 2s-.5.9-.7 1.1c.7 1.5 1.8 2.6 3.4 3.3.3-.4.9-1.2 1.2-1.1l2.1 1c.4.3-.1 1.7-.6 2-2.5 1.4-8.6-3.3-8.2-6.5.1-.8.7-1.6 1.5-1.8Z"/></svg>';
const areas={'comuna 9':'Parque Avellaneda','comuna 11':'Villa Devoto','comuna 10':'Floresta','comuna 12':'Villa Urquiza','comuna 4':'Barracas',chacarita:'Chacarita'};
const art={'Villa Devoto':'isla-devoto.webp','Recoleta':'isla-recoleta-480.webp','Núñez':'isla-monumental-480.webp','Saavedra':'isla-saavedra-480.webp'};
const circuits=window.DRIVING_CIRCUITS||[];
const observer=new IntersectionObserver(entries=>{
  for(const {target,intersectionRatio} of entries){
    if(intersectionRatio>=.5 && !document.hidden && target.isConnected){
      observer.unobserve(target);target.dataset.seen="1";
      b2cTrack('banner_clases_view',JSON.parse(target.dataset.stats));
    }
  }
},{threshold:.5});
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden) document.querySelectorAll('[data-stats]:not([data-seen])').forEach(el=>{observer.unobserve(el);observer.observe(el)});
});
function mount(node,id){
  const source=node.dataset.acmeSource;
  const practice=node.id==='acmePracticeEnd',theory=node.id==='acmeTheoryBanner';
  const route=circuits.find(c=>c.id===id);
  const zone=areas[source]||route?.title.split(' ·')[0].replace(/ Comuna .*/,'').replace(/^Urquiza$/,'Villa Urquiza').replace(/^Nunez$/,'Núñez')||'';
  const variant=practice?'final':theory?'teoria':zone?'barrio':'general';
  const headline=practice?'Ya lo hiciste virtual. ¿Ahora lo hacemos de verdad?':theory?'¿Mucha teoría y poca práctica?':zone?'¿Rendís en '+zone+'?':'¿En qué barrio querés practicar?';
  const copy=practice?'Practicá en auto el circuito de '+(zone||'tu sede')+'.':theory?'Tomá clases de manejo a tu medida en CABA.':zone?'Practicá el circuito de tu examen con un instructor de la zona.':'Coordiná tu clase de manejo en CABA según tu zona y tus horarios.';
  const stats={placement:source,banner_variant:variant,lesson_area:zone||'CABA',circuit_id:route?.id||'general'};
  const banner=document.createElement('aside');
  banner.className='b2c-ad';
  banner.setAttribute('aria-label','Clases de manejo de Bajá 2 Cambios');
  banner.dataset.stats=JSON.stringify(stats);
  banner.innerHTML=`<img class="b2c-art" src="./assets/home/${art[zone]||'acme-island.png'}" alt=""><div><small>BAJÁ 2 CAMBIOS · 1 HR CON AUTOMÁTICO O MANUAL</small><h2></h2><p></p></div><div class="b2c-action"><strong>Desde $38.000 por clase</strong><a href="./clases-de-manejo-caba.html#precios">En el pack de 10 clases</a><a class="b2c-chat" target="_blank" rel="noopener noreferrer">${icon}Consultar por WhatsApp</a></div>`;
  banner.querySelector('h2').textContent=headline;
  banner.querySelector('p').textContent=copy;
  const link=banner.querySelector('.b2c-chat');
  link.href='https://wa.me/'+phone+'?text='+encodeURIComponent('Hola, vengo de Bajá 2 Cambios. Vi '+source+'. Quiero consultar por clases de manejo'+(zone?' en '+zone:'')+(route?' ('+route.title+')':'')+'.');
  link.addEventListener('click',()=>b2cTrack('whatsapp_clases_click',stats));
  if(node.firstElementChild) observer.unobserve(node.firstElementChild);
  node.replaceChildren(banner);
  observer.observe(banner);
}
document.querySelectorAll('[data-acme-banner]').forEach(node=>{
  if(node.id==='acmePracticeEnd'){
    const requested=new URLSearchParams(location.search).get('circuit');
    mount(node,circuits.some(c=>c.id===requested)?requested:'aca-libertador-a');
  }else{
    mount(node);
    if(node.dataset.acmeSource.includes('mapa')) window.addEventListener('b2c-route',e=>mount(node,e.detail));
  }
});
})();
