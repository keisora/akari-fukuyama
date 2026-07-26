// hamburger
(function(){
  var b=document.getElementById('burger'),m=document.getElementById('menu');
  if(!b||!m)return;
  b.addEventListener('click',function(){
    var open=m.classList.toggle('open');
    b.setAttribute('aria-expanded',open);
    b.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
  });
  m.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){
      m.classList.remove('open');
      b.setAttribute('aria-expanded','false');
      b.setAttribute('aria-label','メニューを開く');
    });
  });
})();
// reveal on scroll
(function(){
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(ents){
    ents.forEach(function(en){
      if(en.isIntersecting){
        en.target.classList.add('in');
        // rating bars
        en.target.querySelectorAll('.bar-fill').forEach(function(bf){
          bf.style.width=bf.getAttribute('data-w')+'%';
        });
        io.unobserve(en.target);
      }
    });
  },{threshold:.14});
  els.forEach(function(e){io.observe(e)});
})();
