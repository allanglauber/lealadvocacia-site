/* Google Analytics (GA4): só carrega depois que a pessoa aceita os cookies.
   O texto das mensagens de WhatsApp nunca é enviado ao Google. */
(function(){
  var GA = 'G-33PGE7CTJ7', CHAVE = 'lc_cookies2', ativo = false;
  function ler(){ try { return localStorage.getItem(CHAVE); } catch(e) { return null; } }
  function gravar(v){ try { localStorage.setItem(CHAVE, v); } catch(e) {} }
  function carregar(){
    if(ativo) return; ativo = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
  }
  /* Conta o contato e impede que o Analytics leia o endereço do link,
     que pode trazer as respostas da triagem. O link abre normalmente. */
  window.addEventListener('click', function(e){
    if(!ativo || !e.target.closest) return;
    var a = e.target.closest('a[href*="wa.me"], a[href*="whatsapp.com"], a[href^="tel:"]');
    if(!a) return;
    gtag('event', a.href.indexOf('tel:') === 0 ? 'contato_telefone' : 'contato_whatsapp');
    if(window.fbq) fbq('track', 'Contact');
    e.stopImmediatePropagation();
  }, true);
  var box = document.getElementById('cookies'), sim = document.getElementById('ck-yes'), nao = document.getElementById('ck-no');
  var escolha = ler();
  if(escolha === 'sim') carregar();
  else if(!escolha && box) box.hidden = false;
  if(sim) sim.addEventListener('click', function(){ gravar('sim'); if(box) box.hidden = true; carregar(); });
  if(nao) nao.addEventListener('click', function(){ gravar('nao'); if(box) box.hidden = true; });
})();
