(function(g){
  var DAMGA=0.00759, TAVAN=73729.87;
  function num(s){s=String(s||'').trim().replace(/\s|TL/g,'');if(!s)return NaN;
    if(s.indexOf(',')>-1)s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
    return /^\d+(\.\d+)?$/.test(s)?Number(s):NaN}
  function tl(x){return x.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL'}
  function day(s){var p=String(s||'').split('-');return p.length===3?Date.UTC(+p[0],p[1]-1,+p[2]):NaN}
  function addM(t,n){var d=new Date(t),y=d.getUTCFullYear(),m=d.getUTCMonth()+n,last=new Date(Date.UTC(y,m+1,0)).getUTCDate();return Date.UTC(y,m,Math.min(d.getUTCDate(),last))}
  var GUN=864e5;
  function kidem(giris,cikis,ucret){
    var a=day(giris),b=day(cikis);if(!(b>a)||!(ucret>0))return null;
    var son=b+GUN,y=0;while(addM(a,12*(y+1))<=son)y++;
    var gun=Math.round((son-addM(a,12*y))/GUN),sure=y+gun/365,esas=Math.min(ucret,TAVAN);
    var brut=y>=1?esas*sure:0;
    var hafta=son<=addM(a,6)?2:son<=addM(a,18)?4:son<=addM(a,36)?6:8;
    return {yil:y,gun:gun,kidem:brut,damga:brut*DAMGA,ihbar:ucret/30*7*hafta,hafta:hafta,tavanli:ucret>TAVAN,y2027:b>=Date.UTC(2027,0,1)}}
  var ORAN=[[Date.UTC(2024,4,21),4.5],[Date.UTC(2025,10,13),3.7],[Date.UTC(2026,10,27),3.2]];
  function gecikme(tutar,vade,odeme){
    var v=day(vade),o=day(odeme);if(!(tutar>0)||isNaN(v)||isNaN(o)||v<ORAN[0][0])return null;
    if(o<=v)return {zam:0,gun:0};
    var toplam=0,bas=v;
    while(bas<o){var sonraki=addM(v,Math.round(monthsBetween(v,bas))+1),bit=Math.min(sonraki,o),tam=bit===sonraki,oranSon=oranAt(bas+GUN),degisim=null;
      ORAN.forEach(function(r){if(r[0]-GUN>bas&&r[0]-GUN<bit)degisim=r[0]-GUN});
      if(tam&&degisim===null){toplam+=oranSon}
      else{var pay=0,say=0;for(var d=bas+GUN;d<=bit;d+=GUN){pay+=oranAt(d);say++}toplam+=pay/(tam?say:30)}
      bas=bit}
    return {zam:Math.max(tutar*toplam/100,1),gun:Math.round((o-v)/GUN)}}
  function monthsBetween(v,t){var n=0;while(addM(v,n+1)<=t)n++;return n}
  function oranAt(t){var x=ORAN[0][1];ORAN.forEach(function(r){if(t>=r[0])x=r[1]});return x}
  g.Hesap={num:num,tl:tl,kidem:kidem,gecikme:gecikme};
  if(typeof document==='undefined')return;
  function v(f,id){return f.querySelector('#'+id).value}
  function n(f,id){return num(v(f,id))}
  function ok(){for(var i=0;i<arguments.length;i++)if(!(arguments[i]>0))return false;return true}
  var H={
    kidem:function(f){var r=kidem(v(f,'k-giris'),v(f,'k-cikis'),n(f,'k-ucret'));if(!r)return '';
      if(v(f,'k-cikis')<'2026-07-01')return 'Bu araç 01.07.2026 ve sonrası çıkışlar içindir.';
      return 'Çalışma süresi: '+r.yil+' yıl '+r.gun+' gün<br>'+(r.yil>=1?'Brüt kıdem: <strong>'+tl(r.kidem)+'</strong><br>Damga vergisi sonrası: <strong>'+tl(r.kidem-r.damga)+'</strong>':'1 yıl dolmadığı için kıdem tazminatı doğmaz.')+'<br>Brüt ihbar ('+r.hafta+' hafta): <strong>'+tl(r.ihbar)+'</strong>'+(r.tavanli?'<br>Kıdemde tavan uygulandı.'+(r.y2027?' 2027 tavanı açıklanmadığı için 2026 tavanı kullanıldı; kesin sonuç değildir.':''):'')},
    kdv:function(f){var t=n(f,'v-tutar'),o=+v(f,'v-oran');if(!ok(t))return '';var m=v(f,'v-tip')==='dahil'?t/(1+o/100):t,k=m*o/100;return 'Matrah: '+tl(m)+'<br>KDV: <strong>'+tl(k)+'</strong><br>KDV dahil: <strong>'+tl(m+k)+'</strong>'},
    tevkifat:function(f){var t=n(f,'t-tutar');if(!ok(t))return '';var k=t*v(f,'t-oran')/100,x=k*v(f,'t-pay')/10;return 'Hesaplanan KDV: '+tl(k)+'<br>Alıcının keseceği KDV: <strong>'+tl(x)+'</strong><br>Satıcıya ödenecek KDV: '+tl(k-x)+'<br>Satıcıya toplam ödeme: <strong>'+tl(t+k-x)+'</strong>'},
    gecikme:function(f){var t=n(f,'g-tutar'),r=gecikme(t,v(f,'g-vade'),v(f,'g-odeme'));if(!r)return v(f,'g-vade')&&v(f,'g-vade')<'2024-05-21'?'Bu araç 21.05.2024 ve sonrası vadeler içindir.':'';return 'Geciken gün: '+r.gun+'<br>Gecikme zammı: <strong>'+tl(r.zam)+'</strong><br>Toplam: <strong>'+tl(t+r.zam)+'</strong>'},
    adat:function(f){var t=n(f,'a-tutar'),d=n(f,'a-gun'),o=n(f,'a-oran');if(!ok(t,d,o))return '';var x=t*d*o/100/v(f,'a-baz');return 'Adat (tutar × gün): '+tl(t*d)+'<br>Faiz: <strong>'+tl(x)+'</strong>'},
    mesai:function(f){var u=n(f,'m-ucret'),s=n(f,'m-saat');if(!ok(u,s))return '';var h=u/225*v(f,'m-kat');return 'Zamlı saat ücreti: '+tl(h)+'<br>Brüt mesai ücreti: <strong>'+tl(h*s)+'</strong>'},
    izin:function(f){var u=n(f,'y-ucret'),d=n(f,'y-gun');return ok(u,d)?'Brüt izin ücreti: <strong>'+tl(u/30*d)+'</strong>':''},
    issizlik:function(f){var u=n(f,'i-ucret');if(!ok(u))return '';var tavan=v(f,'i-yil')*0.8,b=Math.min(u*0.4,tavan);return 'Brüt aylık ödenek: '+tl(b)+'<br>Net aylık: <strong>'+tl(b*(1-DAMGA))+'</strong>'+(u*0.4>tavan?'<br>Üst sınır uygulandı.':'')},
    kira:function(f){var k=n(f,'r-kira'),o=n(f,'r-oran');return ok(k,o)?'En fazla artış: '+tl(k*o/100)+'<br>Yeni kira üst sınırı: <strong>'+tl(k*(1+o/100))+'</strong>':''},
    stopaj:function(f){var t=n(f,'s-tutar');if(!ok(t))return '';var b=v(f,'s-tip')==='net'?t/0.8:t;return 'Brüt kira: <strong>'+tl(b)+'</strong><br>Stopaj (%20): '+tl(b*0.2)+'<br>Net kira: <strong>'+tl(b*0.8)+'</strong>'}
  };
  document.querySelectorAll('[data-hs]').forEach(function(f){
    function run(){f.querySelector('output').innerHTML=H[f.dataset.hs](f)}
    f.addEventListener('input',run);f.addEventListener('change',run)});
})(typeof window!=='undefined'?window:globalThis);
