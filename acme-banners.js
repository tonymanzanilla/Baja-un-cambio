(() => {
const phone='5491173556626';
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.8 11.6a8.8 8.8 0 0 1-13.1 7.7L3 20.5l1.3-4.6a8.8 8.8 0 1 1 16.5-4.3Z"/><path d="M8.2 7.5c.5-.3 1.1 1.7 1.3 2s-.5.9-.7 1.1c.7 1.5 1.8 2.6 3.4 3.3.3-.4.9-1.2 1.2-1.1l2.1 1c.4.3-.1 1.7-.6 2-2.5 1.4-8.6-3.3-8.2-6.5.1-.8.7-1.6 1.5-1.8Z"/></svg>';
window.mountAcmeBanner=(node,variant='v1',source='')=>{
const banner=document.createElement('aside');banner.className='acme-banner acme-'+variant;banner.setAttribute('aria-label','Publicidad de Autoescuela ACME');
banner.innerHTML=`<span class="acme-adlabel">Publicidad</span><img class="acme-cloud c1" src="./assets/home/cloud-8.png" alt=""><img class="acme-cloud c2" src="./assets/home/cloud-8.png" alt="">${variant==='v1'?'<div class="acme-logo-wrap"><span class="acme-logo" role="img" aria-label="Autoescuela ACME"></span></div>':'<img class="acme-world" src="./assets/home/Sin-título-2_0000s_0004_Isla.png" alt="Auto de autoescuela en un circuito urbano">'}<div class="acme-copy">${variant==='v2'?'<p class="acme-brand">AUTOESCUELA <b>ACME</b></p>':''}<h2>CLASES DE MANEJO ECONÓMICAS</h2><span class="acme-sub">${variant==='v1'?'APROBÁ SÍ O SÍ':'TODAS LAS COMUNAS · CABA'}</span></div><a class="acme-cta" target="_blank" rel="noopener noreferrer">${icon}<span>Consultar por clases</span></a>`;
const message='Hola, vengo de Baja 2 Cambios. Me interesan las clases de manejo. Estoy viendo '+source+'. Mi zona es: ';
const link=banner.querySelector('a');link.href='https://wa.me/'+phone+'?text='+encodeURIComponent(message);
link.addEventListener('click',()=>{if(typeof window.gtag==='function')window.gtag('event','whatsapp_clases_click',{banner_variant:variant,placement:source});});
node.append(banner);
};
document.querySelectorAll('[data-acme-banner]').forEach(n=>mountAcmeBanner(n,n.dataset.acmeBanner,n.dataset.acmeSource||document.title));
})();