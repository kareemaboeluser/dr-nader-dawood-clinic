(function(){
  'use strict';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.getElementById('bar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(bar) bar.style.transform='scaleX('+Math.min(h>0?scrollY/h:0,1)+')';
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var h1=document.querySelector('.h1');
  if(h1) requestAnimationFrame(function(){h1.classList.add('in')});

  var rev=$$('.reveal, .band');
  if(!('IntersectionObserver' in window)||reduce){rev.forEach(function(e){e.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    rev.forEach(function(e){io.observe(e)});
  }

  /* margin rail: the three published numbers swap as the reader passes each section */
  var metrics=$$('.metric'), dots=$$('.rail__d');
  function setMetric(i){
    metrics.forEach(function(m,k){m.classList.toggle('on',k===i)});
    dots.forEach(function(d,k){d.classList.toggle('on',k===i);d.setAttribute('aria-selected',k===i?'true':'false')});
  }
  var secs=['top','record','contact'].map(function(id){return document.getElementById(id)});
  if(metrics.length&&('IntersectionObserver' in window)){
    var mo=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        var i=secs.indexOf(e.target);
        if(i>-1) setMetric(i);
      });
    },{rootMargin:'-45% 0px -45% 0px'});
    secs.forEach(function(s){if(s) mo.observe(s)});
  }
  dots.forEach(function(d){
    d.addEventListener('click',function(){
      var t=document.getElementById(d.getAttribute('data-goto'));
      if(t) scrollTo({top:t.getBoundingClientRect().top+scrollY-80,behavior:reduce?'auto':'smooth'});
    });
  });
  document.addEventListener('keydown',function(e){
    if(!document.activeElement||!document.activeElement.classList.contains('rail__d'))return;
    var i=dots.indexOf(document.activeElement);
    if(e.key==='ArrowRight'&&i>0){e.preventDefault();dots[i-1].focus();dots[i-1].click()}
    if(e.key==='ArrowLeft'&&i<dots.length-1){e.preventDefault();dots[i+1].focus();dots[i+1].click()}
  });

  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2)return;
      var t=document.querySelector(id); if(!t)return;
      e.preventDefault();
      scrollTo({top:t.getBoundingClientRect().top+scrollY-80,behavior:reduce?'auto':'smooth'});
    });
  });
})();
