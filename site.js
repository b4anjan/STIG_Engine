/* STIG Engine site: the phone menu, the two videos, Pause motion. Nothing is sent anywhere. */
(function(){
  var d=document,b=d.querySelector('.menu-btn'),m=d.getElementById('m');
  function menu(on){m.classList.toggle('open',on);b.setAttribute('aria-expanded',on)}
  if(b&&m){
    b.addEventListener('click',function(){menu(!m.classList.contains('open'))});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){menu(false);b.focus()}});
    d.addEventListener('click',function(e){if(!e.target.closest('.nav'))menu(false)});
  }
  /* YouTube is asked only after play is pressed */
  [].forEach.call(d.querySelectorAll('[data-yt]'),function(p){p.addEventListener('click',function(){
    var w=d.createElement('div'),f=d.createElement('iframe');w.className='player';
    f.src='https://www.youtube-nocookie.com/embed/'+p.dataset.yt+'?autoplay=1&rel=0';f.title=p.dataset.title;
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
    w.appendChild(f);p.replaceWith(w);f.focus();
  })});
  /* Pause motion, remembered in this browser */
  var k='stig-still',r=d.documentElement,c=d.getElementById('motion');
  function get(){try{return localStorage.getItem(k)==='1'}catch(e){return false}}
  function set(on){r.classList.toggle('still',on);if(c)c.textContent=on?'Play motion':'Pause motion'}
  set(get());
  if(c)c.addEventListener('click',function(){var on=!r.classList.contains('still');set(on);try{localStorage.setItem(k,on?'1':'0')}catch(e){}});
})();
