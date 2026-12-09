/* Blog içi arama: /yazilar/ara.json üzerinde, Türkçe harf duyarsız */
(function(){
  function ac(){var h=decodeURIComponent(location.hash.slice(1));if(!h)return;var d=document.getElementById(h);if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView({block:'start'})}}
  window.addEventListener('hashchange',ac);ac();
  var q=document.getElementById('blog-q');if(!q)return;
  var ul=document.getElementById('blog-q-sonuc'),durum=document.getElementById('blog-q-durum'),veri=null,yukleniyor=null,t;
  function norm(s){return (s||'').toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,function(c){return {'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'}[c]}).replace(/[^a-z0-9%]+/g,' ').trim()}
  function yukle(){if(veri)return Promise.resolve(veri);if(!yukleniyor)yukleniyor=fetch(q.getAttribute('data-index')||'/yazilar/ara.json').then(function(r){return r.json()}).then(function(d){veri=d.map(function(o){o._t=norm(o.t);o._d=norm(o.d+' '+o.k);o._h=norm(o.h);o._x=norm(o.x);return o});return veri});return yukleniyor}
  function puan(o,ks){var p=0;for(var i=0;i<ks.length;i++){var k=ks[i],w=0;
      if(o._t.indexOf(k)>-1)w=10;else if(o._h.indexOf(k)>-1)w=5;else if(o._d.indexOf(k)>-1)w=4;else if(o._x.indexOf(k)>-1)w=1;else return 0;
      if((' '+o._t+' ').indexOf(' '+k)>-1)w+=2;p+=w}return p+(o.k==='Konu'?1:0)}
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function ara(){var v=norm(q.value);if(v.length<2){ul.hidden=true;ul.innerHTML='';durum.textContent='';return}
    yukle().then(function(d){var ks=v.split(' ').filter(function(k){return k.length>1});if(!ks.length)ks=[v];
      var r=d.map(function(o){return [puan(o,ks),o]}).filter(function(x){return x[0]>0}).sort(function(a,b){return b[0]-a[0]}).slice(0,8);
      if(!r.length){ul.hidden=false;ul.innerHTML='<li class="bs-yok">Bu aramayla eşleşen sonuç yok. Farklı bir kelime deneyin ya da <a href="/sss/">sık sorulan sorulara</a> bakın.</li>';durum.textContent='Sonuç bulunamadı';return}
      ul.innerHTML=r.map(function(x){var o=x[1];return '<li><a href="'+o.u+'"><strong>'+esc(o.t)+'</strong><span>'+esc(o.k)+'</span></a></li>'}).join('');
      ul.hidden=false;durum.textContent=r.length+' sonuç'})}
  q.addEventListener('input',function(){clearTimeout(t);t=setTimeout(ara,120)});
  q.addEventListener('focus',yukle,{once:true});
  q.addEventListener('keydown',function(e){var a=ul.querySelectorAll('a');
    if(e.key==='Enter'&&a.length){e.preventDefault();location.href=a[0].getAttribute('href')}
    else if(e.key==='ArrowDown'&&a.length){e.preventDefault();a[0].focus()}
    else if(e.key==='Escape'){q.value='';ara()}});
  ul.addEventListener('keydown',function(e){var a=[].slice.call(ul.querySelectorAll('a')),i=a.indexOf(document.activeElement);
    if(e.key==='ArrowDown'&&i<a.length-1){e.preventDefault();a[i+1].focus()}
    else if(e.key==='ArrowUp'){e.preventDefault();(i>0?a[i-1]:q).focus()}
    else if(e.key==='Escape'){q.focus()}});
})();
