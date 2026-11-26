(function(){
  var esc=function(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML};
  // videos
  var grid=document.getElementById('video-grid');
  var list=window.VIDEOS||[];
  if(!list.length){grid.innerHTML='<p class="empty body-3">الفيديوهات الأولى جاية قريب. اشترك عشان توصلك.</p>'}
  else{
    grid.innerHTML=list.map(function(v){
      return '<article class="vcard"><button class="vthumb" data-id="'+esc(v.id)+'" aria-label="شغّل: '+esc(v.title)+'">'+
        '<img src="'+esc(v.thumb)+'" alt="صورة من فيديو '+esc(v.title)+'" loading="lazy">'+
        '<span class="play" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor"><path d="M240 128a15.74 15.74 0 0 1-7.6 13.51L88.32 229.65a16 16 0 0 1-16.2.3A15.86 15.86 0 0 1 64 216.13V39.87a15.86 15.86 0 0 1 8.12-13.82 16 16 0 0 1 16.2.3l144.08 88.14A15.74 15.74 0 0 1 240 128z"/></svg></span>'+
        '<span class="len caption-3">'+esc(v.length||'')+'</span></button>'+
        '<div class="vbody"><h3 class="title-1">'+esc(v.title)+'</h3><p class="body-6 caption-2">'+esc(v.note||'')+'</p>'+
        '<a class="title-4" href="https://youtu.be/'+esc(v.id)+'" rel="noopener">افتح على يوتيوب</a></div></article>';
    }).join('');
    grid.addEventListener('click',function(e){
      var b=e.target.closest('.vthumb');if(!b||b.querySelector('iframe'))return;
      b.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0" title="مشغل الفيديو" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    });
  }
  // nav
  var nav=document.getElementById('nav'),burger=document.getElementById('burger');
  burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'إغلاق القائمة':'فتح القائمة')});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')})});
  // reveals
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  // tagline words
  var t=document.getElementById('tagline');
  t.innerHTML=t.textContent.trim().split(/\s+/).map(function(w){return '<span class="w">'+esc(w)+'</span>'}).join(' ');
  var wio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');wio.unobserve(e.target)}})},{rootMargin:'0px 0px -30% 0px'});
  t.querySelectorAll('.w').forEach(function(w){if(reduce)w.classList.add('on');else wio.observe(w)});
})();
