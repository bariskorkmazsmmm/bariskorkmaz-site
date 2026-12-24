/* HTTP -> HTTPS (sunucu tarafı yönlendirme yoksa yedek) */
if(location.protocol==='http:'&&/(^|\.)bariskorkmaz\.com$/.test(location.hostname)){location.replace('https://'+location.host+location.pathname+location.search+location.hash)}
/* Mobil menü */
(function(){
  var b=document.querySelector('.menu-btn'),n=document.getElementById('ana-menu');if(!b||!n)return;
  function set(o){b.setAttribute('aria-expanded',o?'true':'false');document.documentElement.classList.toggle('menu-acik',o)}
  b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
  n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus()}});
  window.addEventListener('resize',function(){if(window.innerWidth>=1080)set(false)});
})();
