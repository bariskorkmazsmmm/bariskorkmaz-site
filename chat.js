(function(){
  var WA="905316738389";
  var topics=[
    {t:"Şirket kurmak istiyorum",u:"/hizmetler/sirket-kurulusu/",r:"Şirket türünü seçmekten tescile kadar tüm adımlarda yardımcı olabilirim. İsterseniz WhatsApp’tan yazın, ilk görüşmeyi planlayalım."},
    {t:"Muhasebecimi değiştirmek istiyorum",u:"/hizmetler/muhasebe/",r:"Devir işlemlerini sizin yerinize planlarım; beyanname takviminiz aksamaz. Ayrıntıları WhatsApp’tan konuşabiliriz."},
    {t:"E-ticarete başlıyorum",u:"/hizmetler/e-ticaret-muhasebesi/",r:"Şahıs mı şirket mi, e-Arşiv ve pazaryeri kayıtları gibi konularda başlangıcı birlikte kurabiliriz."},
    {t:"Bordro ve SGK",u:"/hizmetler/bordro-sgk/",r:"Personel girişleri, bordro ve SGK bildirimlerini düzenli olarak yürütürüm."},
    {t:"Vergi ve beyannameler",u:"/hizmetler/vergi-danismanligi/",r:"Beyannamelerinizi sürelerinde hazırlar, vergi konularında yol gösteririm."}
  ];
  var css=document.createElement("style");css.textContent='\
.bkc-btn{position:fixed;right:18px;bottom:18px;z-index:40;width:60px;height:60px;border-radius:50%;border:0;background:#25d366;color:#fff;box-shadow:0 10px 30px -8px rgba(0,0,0,.4);cursor:pointer;display:grid;place-items:center}\
.bkc-btn svg{width:30px;height:30px}\
.bkc-tip{position:fixed;right:88px;bottom:30px;z-index:40;background:#fff;color:#12305a;border-radius:14px 14px 4px 14px;padding:10px 14px;font:500 .95rem/1.3 Instrument Sans,system-ui,sans-serif;box-shadow:0 10px 30px -10px rgba(0,0,0,.35);max-width:220px;cursor:pointer}\
.bkc-panel{position:fixed;right:18px;bottom:90px;z-index:41;width:min(360px,calc(100vw - 24px));max-height:min(560px,calc(100vh - 120px));display:flex;flex-direction:column;background:#f4f9fe;border-radius:16px;overflow:hidden;box-shadow:0 24px 60px -16px rgba(0,0,0,.45);font-family:Instrument Sans,system-ui,sans-serif}\
.bkc-head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#2a76c9;color:#fff}\
.bkc-head img{width:38px;height:38px;border-radius:50%;background:#fff}\
.bkc-head b{display:block;font-size:1rem}.bkc-head small{opacity:.85}\
.bkc-x{margin-left:auto;background:none;border:0;color:#fff;font-size:1.6rem;line-height:1;cursor:pointer;width:40px;height:40px}\
.bkc-body{padding:14px;overflow:auto;display:flex;flex-direction:column;gap:10px}\
.bkc-m{max-width:85%;padding:10px 12px;border-radius:14px;font-size:.95rem;line-height:1.4;color:#12305a;background:#fff;box-shadow:0 2px 6px -3px rgba(0,0,0,.2);align-self:flex-start;border-bottom-left-radius:4px}\
.bkc-m.me{align-self:flex-end;background:#2a76c9;color:#fff;border-radius:14px;border-bottom-right-radius:4px}\
.bkc-chips{display:flex;flex-wrap:wrap;gap:8px}\
.bkc-chips button,.bkc-chips a{border:1px solid #2a76c9;background:#fff;color:#1d5ea8;border-radius:999px;padding:9px 12px;font-family:inherit;font-size:.88rem;font-weight:600;line-height:1.2;cursor:pointer;text-decoration:none;min-height:40px;display:inline-flex;align-items:center}\
.bkc-chips a.wa{background:#25d366;border-color:#25d366;color:#0b2a17}\
@media(max-width:760px){.bkc-btn{bottom:84px}.bkc-tip{bottom:96px}.bkc-panel{bottom:156px}}\
@media(prefers-reduced-motion:no-preference){.bkc-panel{animation:bkcIn .2s ease-out}.bkc-panel[hidden],.bkc-tip[hidden]{display:none!important}@keyframes bkcIn{from{opacity:0;transform:translateY(10px)}}}';
  document.head.appendChild(css);
  var icon='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.2 21l3.6-1.6c1.3.5 2.7.7 4.2.7 5.5 0 10-3.9 10-8.7S17.5 3 12 3z"/></svg>';
  var btn=document.createElement("button");btn.className="bkc-btn";btn.setAttribute("aria-label","Sohbeti aç: Size nasıl yardımcı olabilirim?");btn.innerHTML=icon;
  var tip=document.createElement("div");tip.className="bkc-tip";tip.textContent="Size nasıl yardımcı olabilirim? 👋";tip.hidden=true;
  document.body.appendChild(tip);document.body.appendChild(btn);
  var panel=null;
  function wa(text){return "https://wa.me/"+WA+"?text="+encodeURIComponent("Merhaba Barış Bey, "+text+" konusunda bilgi almak istiyorum.")}
  function msg(body,html,me){var d=document.createElement("div");d.className="bkc-m"+(me?" me":"");if(html)d.innerHTML=html;else d.textContent=html===false?"":body;if(!html)d.textContent=body;body&&html&&0;return d}
  function add(el){var b=panel.querySelector(".bkc-body");b.appendChild(el);b.scrollTop=b.scrollHeight}
  function chips(){var c=document.createElement("div");c.className="bkc-chips";topics.forEach(function(t){var x=document.createElement("button");x.type="button";x.textContent=t.t;x.onclick=function(){choose(t)};c.appendChild(x)});var o=document.createElement("a");o.className="wa";o.href=wa("mali müşavirlik");o.target="_blank";o.rel="noopener";o.textContent="Başka bir konu (WhatsApp)";c.appendChild(o);return c}
  function choose(t){add(msg(t.t,null,true));setTimeout(function(){add(msg(t.r));var c=document.createElement("div");c.className="bkc-chips";c.innerHTML='<a class="wa" target="_blank" rel="noopener" href="'+wa(t.t.toLowerCase())+'">WhatsApp’tan yaz</a><a href="tel:+905316738389">Hemen ara</a><a href="'+t.u+'">Ayrıntılı bilgi</a>';add(c)},350)}
  function open(){tip.hidden=true;try{sessionStorage.setItem("bkcSeen","1")}catch(e){}
    if(panel){panel.hidden=false;return}
    panel=document.createElement("div");panel.className="bkc-panel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Barış Korkmaz ile sohbet");
    panel.innerHTML='<div class="bkc-head"><img src="/logo-192.png" alt=""><div><b>Barış Korkmaz</b><small>Serbest Muhasebeci Mali Müşavir</small></div><button class="bkc-x" type="button" aria-label="Kapat">×</button></div><div class="bkc-body"></div>';
    document.body.appendChild(panel);panel.querySelector(".bkc-x").onclick=function(){panel.hidden=true};
    add(msg("Merhaba, ben Barış Korkmaz. Size nasıl yardımcı olabilirim?"));add(chips())}
  btn.onclick=function(){if(panel&&!panel.hidden){panel.hidden=true}else open()};tip.onclick=open;
  var seen=false;try{seen=sessionStorage.getItem("bkcSeen")}catch(e){}
  if(!seen)setTimeout(function(){if(!panel||panel.hidden)tip.hidden=false},4000);
})();
