(() => {
  const live = ['www.baja2cambios.com','baja2cambios.com'].includes(location.hostname);
  if (live && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-T2YXQ3KP5X';
    document.head.append(tag);
    gtag('js',new Date());
    gtag('config','G-T2YXQ3KP5X',{allow_google_signals:false});
  }
  window.b2cTrack = (name,fields) => {
    if (live) window.gtag('event',name,fields);
    else window.dispatchEvent(new CustomEvent('b2c-preview',{detail:{name,...fields}}));
  };
  document.addEventListener('click',event=>{
    const link = event.target.closest('a');
    if (!link) return;
    if (link.dataset.package) {
      const areas = {
        'villa-devoto':'Villa Devoto', 'villa-urquiza':'Villa Urquiza',
        barracas:'Barracas', floresta:'Floresta', chacarita:'Chacarita'
      };
      const slug = location.pathname.match(/\/clases-de-manejo-([a-z-]+)\.html$/)?.[1];
      b2cTrack('whatsapp_clases_click',{
        package:link.dataset.package, placement:'pagina_clases', lesson_area:areas[slug] || 'CABA'
      });
    }
    if (link.matches('[data-join]')) b2cTrack('instructor_link_click',{placement:location.pathname});
    if (link.matches('[data-apply]')) b2cTrack('whatsapp_instructor_click',{placement:'instructores'});
  });
})();
