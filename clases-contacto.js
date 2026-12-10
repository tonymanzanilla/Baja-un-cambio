const icon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.8a8.5 8.5 0 1 1 16.1-4.1Z" stroke="currentColor" stroke-width="1.8"/><path d="M8 7.4c-.9.8-.6 2.6.8 4.4 1.7 2.1 4.4 3.5 5.7 2.8l1.2-1.3-2.4-1.4-.9.8c-1.1-.4-2.3-1.6-2.6-2.4l.7-.8L9.2 7Z" fill="currentColor"/></svg>';document.querySelectorAll('[data-message]').forEach(a=>{a.href='https://wa.me/5491173556626?text='+encodeURIComponent(a.dataset.message);a.target='_blank';a.rel='noopener noreferrer';a.insertAdjacentHTML('afterbegin',icon)});
// Collect only package clicks, without WhatsApp message text or personal data.
if (['www.baja2cambios.com','baja2cambios.com'].includes(location.hostname)) {
 window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function(){window.dataLayer.push(arguments)};
 const ga=document.createElement('script');ga.async=true;ga.src='https://www.googletagmanager.com/gtag/js?id=G-T2YXQ3KP5X';document.head.append(ga);
 gtag('js',new Date());gtag('config','G-T2YXQ3KP5X');
 document.querySelectorAll('[data-package]').forEach(a=>a.addEventListener('click',()=>gtag('event','whatsapp_clases_click',{package:a.dataset.package,placement:'pagina_clases'})));
}
