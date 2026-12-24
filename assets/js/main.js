(function(){
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* header */
  var hdr=$('#hdr');
  var onScroll=function(){ if(hdr) hdr.classList.toggle('stuck', window.scrollY>40); };
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* drawer */
  var drawer=$('#drawer'), burger=$('#burger'), dx=$('#drawerX');
  var setDrawer=function(o){ if(!drawer) return; drawer.classList.toggle('open',o); drawer.setAttribute('aria-hidden',!o); document.body.style.overflow=o?'hidden':''; };
  if(burger) burger.addEventListener('click',function(){setDrawer(true)});
  if(dx) dx.addEventListener('click',function(){setDrawer(false)});
  $$('#drawer a').forEach(function(a){a.addEventListener('click',function(){setDrawer(false)})});
  window.addEventListener('resize',function(){ if(window.innerWidth>1000) setDrawer(false); });

  /* reveals */
  var rv=$$('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){e.target.classList.add('in'); io.unobserve(e.target);} })},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    rv.forEach(function(el){io.observe(el)});
  } else rv.forEach(function(el){el.classList.add('in')});

  /* V1: product index accordion + hover image */
  var pidx=$('#pidx');
  if(pidx){
    $$('li',pidx).forEach(function(li){
      $('.prow',li).addEventListener('click',function(){
        var was=li.classList.contains('open');
        $$('li',pidx).forEach(function(x){x.classList.remove('open'); $('.prow',x).setAttribute('aria-expanded','false')});
        if(!was){ li.classList.add('open'); this.setAttribute('aria-expanded','true'); }
      });
    });
    var hi=$('#hoverImg'), him=hi?$('img',hi):null;
    if(hi && window.matchMedia('(hover:hover) and (min-width:1001px)').matches){
      $$('li',pidx).forEach(function(li){
        var row=$('.prow',li);
        row.addEventListener('mouseenter',function(){ if(li.classList.contains('open')) return; him.src=li.dataset.img; hi.classList.add('on'); });
        row.addEventListener('mouseleave',function(){ hi.classList.remove('on'); });
        row.addEventListener('mousemove',function(e){ hi.style.left=(e.clientX+190)+'px'; hi.style.top=e.clientY+'px'; });
        row.addEventListener('click',function(){ hi.classList.remove('on'); });
      });
    }
  }

  /* V1: gallery strip */
  var gt=$('#galTrack');
  if(gt){
    var step=function(d){ gt.scrollBy({left:d*Math.min(600,gt.clientWidth*.8),behavior:'smooth'}); };
    var gp=$('#galPrev'), gn=$('#galNext');
    if(gp) gp.addEventListener('click',function(){step(-1)});
    if(gn) gn.addEventListener('click',function(){step(1)});
    var down=false,sx=0,sl=0;
    gt.addEventListener('mousedown',function(e){down=true;sx=e.pageX;sl=gt.scrollLeft;gt.style.cursor='grabbing'});
    window.addEventListener('mouseup',function(){down=false;gt.style.cursor=''});
    gt.addEventListener('mousemove',function(e){ if(!down) return; e.preventDefault(); gt.scrollLeft=sl-(e.pageX-sx); });
  }

  /* V2: hero slider */
  var hs=$('#heroSlider');
  if(hs){
    var slides=$$('.hs-slide',hs), dots=$$('.hs-dot'), cur=0, timer=null, DUR=6500;
    var num=$('#hsNum');
    var go=function(i){
      slides[cur].classList.remove('on'); if(dots[cur]) dots[cur].classList.remove('on');
      cur=(i+slides.length)%slides.length;
      slides[cur].classList.add('on'); if(dots[cur]) dots[cur].classList.add('on');
      if(num) num.textContent=('0'+(cur+1)).slice(-2);
    };
    var play=function(){ clearInterval(timer); timer=setInterval(function(){go(cur+1)},DUR); };
    dots.forEach(function(d,i){d.addEventListener('click',function(){go(i);play();})});
    var pv=$('#hsPrev'), nx=$('#hsNext');
    if(pv) pv.addEventListener('click',function(){go(cur-1);play();});
    if(nx) nx.addEventListener('click',function(){go(cur+1);play();});
    var tx=0;
    hs.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
    hs.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx; if(Math.abs(d)>50){go(cur+(d<0?1:-1));play();}});
    document.addEventListener('visibilitychange',function(){ if(document.hidden) clearInterval(timer); else play(); });
    play();
  }

  /* V2: product tabs */
  var pt=$('#ptabs');
  if(pt){
    var tabs=$$('.pt-tab',pt), panes=$$('.pt-pane');
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){
        tabs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected','false')});
        panes.forEach(function(p){p.classList.remove('on')});
        t.classList.add('on'); t.setAttribute('aria-selected','true'); panes[i].classList.add('on');
        if(window.innerWidth<=1000) t.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
      });
    });
  }

  /* V2: count up */
  var cnt=$$('.cnt');
  if(cnt.length && 'IntersectionObserver' in window){
    var co=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting) return; co.unobserve(e.target);
      var el=e.target, to=+el.dataset.to, fr=+(el.dataset.from||0), t0=null, d=1600;
      var tick=function(t){ if(!t0) t0=t; var p=Math.min(1,(t-t0)/d); el.textContent=Math.round(fr+(to-fr)*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    })},{threshold:.5});
    cnt.forEach(function(c){co.observe(c)});
  }

  /* V2: house cutaway */
  var cut=$('#where');
  if(cut){
    var setK=function(k){
      $$('.hot,.chip,.cp',cut).forEach(function(e){e.classList.toggle('on',e.dataset.k===k)});
      $$('.c-part',cut).forEach(function(e){e.classList.toggle('on',e.getAttribute('data-k')===k)});
    };
    $$('.hot,.chip',cut).forEach(function(b){
      b.addEventListener('click',function(){setK(b.dataset.k); if(b.classList.contains('chip')&&window.innerWidth<=1000){ var p=$('.cut-panel',cut); p.scrollIntoView({behavior:'smooth',block:'nearest'}); }});
      if(b.classList.contains('hot')) b.addEventListener('mouseenter',function(){ if(window.matchMedia('(hover:hover)').matches) setK(b.dataset.k); });
    });
    setK('roof');
  }

  /* V2: gallery filter */
  var bento=$('#bento');
  if(bento){
    $$('.gf button').forEach(function(b){
      b.addEventListener('click',function(){
        var f=b.dataset.f;
        $$('.gf button').forEach(function(x){x.classList.toggle('on',x===b)});
        bento.classList.toggle('is-f',f!=='all');
        $$('figure',bento).forEach(function(fig){
          var show=f==='all'||fig.dataset.cat===f;
          fig.classList.toggle('hide',!show);
          fig.classList.remove('pop'); if(show){ void fig.offsetWidth; fig.classList.add('pop'); }
        });
      });
    });
  }

  /* V1: statement fills word by word */
  var fw=$('.fillw');
  if(fw){
    var wrapWords=function(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(p){
            if(!p) return;
            if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(p));return;}
            var s=document.createElement('span');s.className='w';s.textContent=p;frag.appendChild(s);
          });
          node.replaceChild(frag,n);
        } else if(n.nodeType===1) wrapWords(n);
      });
    };
    wrapWords(fw);
    var ws=$$('.w',fw);
    var paint=function(){
      var r=fw.getBoundingClientRect(), vh=window.innerHeight;
      var p=Math.min(1,Math.max(0,(vh*.85-r.top)/(vh*.55)));
      var n=Math.round(p*ws.length);
      ws.forEach(function(w,i){w.classList.toggle('lit',i<n)});
    };
    window.addEventListener('scroll',paint,{passive:true}); paint();
  }

  /* V1: pinned horizontal gallery on desktop */
  var gal=$('#gallery'), track=$('#galTrack'), bar=$('#galBar');
  if(gal && track && gal.classList && window.matchMedia){
    var mq=window.matchMedia('(min-width:1001px) and (hover:hover) and (prefers-reduced-motion:no-preference)');
    var dist=0;
    var setup=function(){
      if(mq.matches){
        gal.classList.add('pin');
        track.style.transform='';
        dist=Math.max(0,track.scrollWidth-window.innerWidth);
        gal.style.height=(window.innerHeight+dist*.6)+'px';
        move();
      } else {
        gal.classList.remove('pin'); gal.style.height=''; track.style.transform='';
      }
    };
    var move=function(){
      if(!gal.classList.contains('pin')) return;
      var r=gal.getBoundingClientRect();
      var p=Math.min(1,Math.max(0,-r.top/Math.max(1,dist*.6)));
      track.style.transform='translate3d('+(-p*dist)+'px,0,0)';
      if(bar) bar.style.width=(p*100)+'%';
    };
    window.addEventListener('scroll',move,{passive:true});
    window.addEventListener('resize',setup);
    window.addEventListener('load',setup);
    setup();
  }

  $$('.yr').forEach(function(y){y.textContent=new Date().getFullYear()});
})();
