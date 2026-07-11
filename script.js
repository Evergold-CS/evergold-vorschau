// EvergoldAI — gemeinsames Verhalten (alle Seiten)
(function(){
  document.documentElement.className+=' js';
  window.egContact=function(e,f){
    e.preventDefault();
    var g=function(n){var el=f.querySelector('[name="'+n+'"]');return el?el.value:'';};
    var body='Name: '+g('name')+'\nUnternehmen: '+g('firma')+'\nE-Mail: '+g('email')+'\nTeamgröße: '+g('team')+'\n\nWorum geht es:\n'+g('msg');
    window.location.href='mailto:info@evergoldai.com?subject='+encodeURIComponent('Anfrage Erstgespräch · Evergold AI Academy')+'&body='+encodeURIComponent(body);
    f.style.display='none'; var t=document.getElementById('thx'); if(t) t.style.display='block';
    return false;
  };
  var hdr=document.getElementById('hdr');
  var heroLogo=document.getElementById('heroLogo');
  var navBrand=document.getElementById('navBrand');
  var cue=document.getElementById('cue');
  var figs=document.querySelectorAll('.fig img');

  function onScroll(){
    var y=window.scrollY, vh=window.innerHeight;
    if(hdr) hdr.classList.toggle('solid', y>40);
    if(heroLogo){
      var p=Math.min(1, y/(vh*0.62));
      if(y>2){ heroLogo.style.transform='translateY('+(-y*0.14).toFixed(0)+'px)'; heroLogo.style.opacity=(1-p).toFixed(2); }
      else { heroLogo.style.transform=''; heroLogo.style.opacity=''; }
      if(navBrand && navBrand.classList.contains('hide-home')) navBrand.classList.toggle('show', p>0.5);
      if(cue) cue.style.opacity=(1-p*2.5).toFixed(2);
    } else if(navBrand){
      navBrand.classList.add('show');
    }
    for(var k=0;k<figs.length;k++){
      var im=figs[k], r=im.getBoundingClientRect();
      if(r.bottom<-50 || r.top>vh+50) continue;
      var off=(r.top + r.height/2) - vh/2;
      im.style.transform='translateY('+(off*-0.035).toFixed(1)+'px) scale(1.08)';
    }
  }
  addEventListener('scroll', function(){ requestAnimationFrame(onScroll); }, {passive:true});
  onScroll();

  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        var cus=e.target.querySelectorAll ? e.target.querySelectorAll('.cu') : [];
        cus.forEach(function(cu){
          if(cu._d) return; cu._d=1;
          var to=+cu.dataset.to, pre=cu.dataset.pre||'', suf=cu.dataset.suf||'', dv=+cu.dataset.div||0, st=performance.now();
          (function tk(t){var p=Math.min(1,(t-st)/1100);p=1-Math.pow(1-p,3);var v=to*p;
            cu.textContent=pre+(dv?(v/dv).toFixed(1).replace('.',','):Math.round(v))+suf; if(p<1)requestAnimationFrame(tk);})(st);
        });
        io.unobserve(e.target);
      }
    });
  }, {threshold:.16});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  var dust=document.getElementById('dust');
  if(dust){
    for(var i=0;i<18;i++){
      var s=document.createElement('i');
      var sz=(2+Math.random()*4).toFixed(1);
      s.style.left=(Math.random()*100).toFixed(1)+'%';
      s.style.width=sz+'px'; s.style.height=sz+'px';
      s.style.animationDuration=(9+Math.random()*9).toFixed(1)+'s';
      s.style.animationDelay=(-Math.random()*12).toFixed(1)+'s';
      dust.appendChild(s);
    }
  }

  if(!document.querySelector('.stickym')){
    var sm=document.createElement('div'); sm.className='stickym';
    sm.innerHTML='<a class="btn btn-gold" href="kontakt.html">Unverbindliches Erstgespräch →</a>';
    document.body.appendChild(sm);
  }
})();

// Mobiles Menü umschalten
window.egMenu = function(btn){
  var m = document.getElementById('menu');
  if(!m) return;
  var offen = m.classList.toggle('offen');
  btn.setAttribute('aria-expanded', offen ? 'true' : 'false');
};
