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
  var UFE={2019:[0,0,0,0,0,0,0,0,0,0,0,454.08],
    2020:[462.42,464.64,468.69,474.69,482.02,485.37,490.33,501.85,515.13,533.44,555.18,568.27],
    2021:[583.38,590.52,614.93,641.63,666.79,693.54,710.61,730.28,741.58,780.45,858.43,1022.25],
    2022:[1129.03,1210.60,1321.90,1423.27,1548.01,1652.75,1738.21,1780.05,1865.09,2011.13,2026.08,2021.19],
    2023:[2105.17,2138.04,2147.44,2164.94,2179.02,2320.72,2511.75,2659.60,2749.98,2803.29,2882.04,2915.02],
    2024:[3035.59,3149.03,3252.79,3369.98,3435.96,3483.25,3550.88,3610.51,3659.84,3707.10,3731.43,3746.52],
    2025:[3861.33,3943.01,4017.30,4128.19,4230.69,4334.94,4409.73,4518.89,4632.89,4708.20,4747.63,4783.04],
    2026:[4910.53,5029.76,5145.36,5308.46,5454.58,5552.52,5637.14,5781.74,5901.26,5998.51,6076.82]};
  var YIL={2025:{istisna:120000,d:[158000,330000,800000,4300000]},2026:{istisna:150000,d:[190000,400000,1000000,5300000]}};
  function oncekiAy(t){var d=new Date(t),y=d.getUTCFullYear(),m=d.getUTCMonth()-1;if(m<0){m=11;y--}return UFE[y]&&UFE[y][m]}
  function vergi(m,d){var o=[.15,.20,.27,.35,.40],alt=0,v=0;for(var i=0;i<5;i++){var ust=i<4?d[i]:Infinity;if(m>alt)v+=(Math.min(m,ust)-alt)*o[i];alt=ust}return v}
  function evsatis(alis,satis,abedel,sbedel,gider){
    var a=day(alis),s=day(satis);if(!(s>a)||!(abedel>0)||!(sbedel>0))return null;
    var yil=YIL[new Date(s).getUTCFullYear()],i0=oncekiAy(a),i1=oncekiAy(s);
    if(!yil||!i0||!i1)return {kapsamDisi:true};
    if(s>=addM(a,60))return {besYil:true};
    var artis=i1/i0-1,maliyet=artis>=0.1?abedel*(1+artis):abedel,kazanc=sbedel-maliyet-(gider||0),ist=yil.istisna,matrah=Math.max(kazanc-ist,0);
    return {i0:i0,i1:i1,artis:artis,maliyet:maliyet,kazanc:kazanc,istisna:ist,matrah:matrah,vergi:vergi(matrah,yil.d),yil:new Date(s).getUTCFullYear()}}
  g.Hesap={num:num,tl:tl,kidem:kidem,gecikme:gecikme,evsatis:evsatis};
  if(typeof document==='undefined')return;
  function v(f,id){return f.querySelector('#'+id).value}
  function n(f,id){return num(v(f,id))}
  function ok(){for(var i=0;i<arguments.length;i++)if(!(arguments[i]>0))return false;return true}
  function gv(m){if(m<=0)return 0;var d=[[190000,0,0,.15],[400000,190000,28500,.20],[1000000,400000,70500,.27],[5300000,1000000,232500,.35],[1/0,5300000,1737500,.40]];for(var i=0;i<d.length;i++)if(m<=d[i][0])return d[i][2]+(m-d[i][1])*d[i][3]}
  function karsilastir(k){var kv=k*.25,d=k-kv,st=d*.15,beyan=d/2>400000,ort=beyan?gv(d/2):st;return {sahis:gv(k),kv:kv,dagitim:d,stopaj:st,beyan:beyan,ortak:ort,limited:kv+ort}}
  var H={
    evsatis:function(f){var r=evsatis(v(f,'e-alis'),v(f,'e-satis'),n(f,'e-abedel'),n(f,'e-sbedel'),n(f,'e-gider'));if(!r)return '';
      if(r.kapsamDisi)return 'Bu araç 2025 ve 2026 yılı satışları ile 2020 ve sonrası alışlar içindir.';
      if(r.besYil)return '<strong>5 yıl dolduktan sonraki satış: değer artış kazancı vergisi doğmaz.</strong>';
      return 'Yİ-ÜFE: '+r.i0.toLocaleString('tr-TR')+' → '+r.i1.toLocaleString('tr-TR')+' (artış %'+(r.artis*100).toLocaleString('tr-TR',{maximumFractionDigits:2})+')<br>'+(r.artis>=0.1?'Endekslenmiş alış bedeli: ':'Artış %10’un altında, endeksleme yok: ')+tl(r.maliyet)+'<br>'+(r.kazanc>0?'Kazanç: '+tl(r.kazanc)+'<br>İstisna: '+tl(r.istisna)+'<br>Vergiye tabi tutar: '+tl(r.matrah)+'<br>Gelir vergisi: <strong>'+tl(r.vergi)+'</strong>'+(r.matrah>0?'<br>Beyan: '+(r.yil+1)+' Mart ayında yıllık gelir vergisi beyannamesi.':'<br>Beyanname gerekmez.'):'<strong>Vergiye tabi kazanç yok.</strong>')},
    kidem:function(f){var r=kidem(v(f,'k-giris'),v(f,'k-cikis'),n(f,'k-ucret'));if(!r)return '';
      if(v(f,'k-cikis')<'2026-07-01')return 'Bu araç 01.07.2026 ve sonrası çıkışlar içindir.';
      return 'Çalışma süresi: '+r.yil+' yıl '+r.gun+' gün<br>'+(r.yil>=1?'Brüt kıdem: <strong>'+tl(r.kidem)+'</strong><br>Damga vergisi sonrası: <strong>'+tl(r.kidem-r.damga)+'</strong>':'1 yıl dolmadığı için kıdem tazminatı doğmaz.')+'<br>Brüt ihbar ('+r.hafta+' hafta): <strong>'+tl(r.ihbar)+'</strong>'+(r.tavanli?'<br>Kıdemde tavan uygulandı.'+(r.y2027?' 2027 tavanı açıklanmadığı için 2026 tavanı kullanıldı; kesin sonuç değildir.':''):'')},
    gelirvergisi:function(f){var m=n(f,'gv-matrah');if(!ok(m))return '';var v_=gv(m);return 'Hesaplanan gelir vergisi: <strong>'+tl(v_)+'</strong><br>Ortalama vergi oranı: %'+(v_/m*100).toLocaleString('tr-TR',{maximumFractionDigits:1})+'<br>Vergi sonrası kalan: '+tl(m-v_)},
    karsilastirma:function(f){var k=n(f,'sl-kar');if(!ok(k))return '';var r=karsilastir(k);return 'Şahıs işletmesi, gelir vergisi: <strong>'+tl(r.sahis)+'</strong><br>Limited, kârın tamamı dağıtılmazsa (kurumlar vergisi): <strong>'+tl(r.kv)+'</strong><br>Limited, kârın tamamı tek ortağa dağıtılırsa toplam vergi: <strong>'+tl(r.limited)+'</strong>'+(r.beyan?'<br>(Kâr payı beyannameye girer; kesilen %15 mahsup edilir.)':'<br>(%15 stopaj nihai vergidir.)')},
    kdv:function(f){var t=n(f,'v-tutar'),o=+v(f,'v-oran');if(!ok(t))return '';var m=v(f,'v-tip')==='dahil'?t/(1+o/100):t,k=m*o/100;return 'Matrah: '+tl(m)+'<br>KDV: <strong>'+tl(k)+'</strong><br>KDV dahil: <strong>'+tl(m+k)+'</strong>'},
    tevkifat:function(f){var t=n(f,'t-tutar');if(!ok(t))return '';var k=t*v(f,'t-oran')/100,x=k*v(f,'t-pay')/10;return 'Hesaplanan KDV: '+tl(k)+'<br>Alıcının keseceği KDV: <strong>'+tl(x)+'</strong><br>Satıcıya ödenecek KDV: '+tl(k-x)+'<br>Satıcıya toplam ödeme: <strong>'+tl(t+k-x)+'</strong>'},
    gecikme:function(f){var t=n(f,'g-tutar'),r=gecikme(t,v(f,'g-vade'),v(f,'g-odeme'));if(!r)return v(f,'g-vade')&&v(f,'g-vade')<'2024-05-21'?'Bu araç 21.05.2024 ve sonrası vadeler içindir.':'';return 'Geciken gün: '+r.gun+'<br>Gecikme zammı: <strong>'+tl(r.zam)+'</strong><br>Toplam: <strong>'+tl(t+r.zam)+'</strong>'},
    adat:function(f){var t=n(f,'a-tutar'),d=n(f,'a-gun'),o=n(f,'a-oran');if(!ok(t,d,o))return '';var x=t*d*o/100/v(f,'a-baz');return 'Adat (tutar × gün): '+tl(t*d)+'<br>Faiz: <strong>'+tl(x)+'</strong>'},
    mesai:function(f){var u=n(f,'m-ucret'),s=n(f,'m-saat');if(!ok(u,s))return '';var h=u/225*v(f,'m-kat');return 'Zamlı saat ücreti: '+tl(h)+'<br>Brüt mesai ücreti: <strong>'+tl(h*s)+'</strong>'},
    izin:function(f){var u=n(f,'y-ucret'),d=n(f,'y-gun');return ok(u,d)?'Brüt izin ücreti: <strong>'+tl(u/30*d)+'</strong>':''},
    issizlik:function(f){var u=n(f,'i-ucret');if(!ok(u))return '';var tavan=v(f,'i-yil')*0.8,b=Math.min(u*0.4,tavan);return 'Brüt aylık ödenek: '+tl(b)+'<br>Net aylık: <strong>'+tl(b*(1-DAMGA))+'</strong>'+(u*0.4>tavan?'<br>Üst sınır uygulandı.':'')},
    kira:function(f){var k=n(f,'r-kira'),o=n(f,'r-oran');return ok(k,o)?'En fazla artış: '+tl(k*o/100)+'<br>Yeni kira üst sınırı: <strong>'+tl(k*(1+o/100))+'</strong>':''},
    amortisman:function(f){var t=n(f,'am-tutar'),y=Math.round(n(f,'am-omur'));if(!ok(t)||!(y>=1&&y<=50))return '';var az=v(f,'am-yontem')==='azalan',o=az?Math.min(2/y,0.5):1/y,k=t,s='<table><tr><th>Yıl</th><th>Amortisman</th><th>Kalan değer</th></tr>';for(var i=1;i<=y;i++){var a=i===y?k:(az?k*o:t/y);k-=a;s+='<tr><td>'+i+'</td><td>'+tl(a)+'</td><td>'+tl(Math.max(k,0))+'</td></tr>'}return 'Oran: %'+(o*100).toLocaleString('tr-TR',{maximumFractionDigits:2})+'<br>'+s+'</table>'},
    stopaj:function(f){var t=n(f,'s-tutar');if(!ok(t))return '';var b=v(f,'s-tip')==='net'?t/0.8:t;return 'Brüt kira: <strong>'+tl(b)+'</strong><br>Stopaj (%20): '+tl(b*0.2)+'<br>Net kira: <strong>'+tl(b*0.8)+'</strong>'}
  };
  document.querySelectorAll('[data-hs]').forEach(function(f){
    function run(){f.querySelector('output').innerHTML=H[f.dataset.hs](f)}
    f.addEventListener('input',run);f.addEventListener('change',run);if(f.dataset.hs==='evsatis')run()});
})(typeof window!=='undefined'?window:globalThis);
