(() => {
  const root=document.querySelector('#celebrity-section'), arc=root.querySelector('#celebrity-carousel');
  const photos=[...arc.querySelectorAll('img')], title=root.querySelector('#celebrity-name'), count=root.querySelector('#celebrity-count'), reveal=root.querySelector('.celebrity-reveal'), toggle=root.querySelector('#celebrity-auto');
  const colors=Array(photos.length).fill('#e5e8f4');
  const motion=matchMedia('(prefers-reduced-motion: reduce)'), clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), mod=n=>(n%photos.length+photos.length)%photos.length;
  let pos=0,target=0,tween=null,drag=null,last=performance.now(),auto=!motion.matches,visible=false,transition=null;
  const track=document.querySelector('.celebrity-scroll-track'), destination=document.querySelector('#lisa-section');
  const intro=root.querySelector('#article-celebrity');
  const compact=matchMedia('(max-width: 900px), (max-height: 700px)');
  function placeIntro(){const outside=compact.matches||document.documentElement.classList.contains('reading-mode')||motion.matches;if(outside){if(intro.parentNode===root){track.before(intro);intro.style.opacity='1';intro.style.visibility='visible';intro.inert=false;}}else if(intro.parentNode!==root)root.insertBefore(intro,arc);}
  compact.addEventListener('change',placeIntro);motion.addEventListener('change',placeIntro);new MutationObserver(placeIntro).observe(document.documentElement,{attributes:true,attributeFilter:['class']});placeIntro();
  document.querySelector('.story-nav a[href="#article-celebrity"]').addEventListener('click',e=>{e.preventDefault();(intro.parentNode===root?track:intro).scrollIntoView({block:'start',behavior:motion.matches?'auto':'smooth'});});
  const ui=[...root.querySelectorAll('.celebrity-kicker,.celebrity-caption,#celebrity-count,.celebrity-controls,.celebrity-hint,.celebrity-rings')];
  const ease=t=>(1-Math.cos(Math.PI*t))/2;
  let scrollState=null;
  const lisaIndex=photos.findIndex(photo=>photo.alt.toLowerCase()==='lisa');
  function scrollProgress(){const rect=track.getBoundingClientRect();const hold=root.clientHeight*.65;return clamp((-rect.top-hold)/Math.max(1,root.clientHeight*1.1));}
  const updateToggle=()=>{toggle.textContent=(auto?'Ⅱ':'▷')+' AUTOPLAY';toggle.setAttribute('aria-pressed',String(auto));};updateToggle();
  function go(n,duration=650){
    if(scrollState) return;
    target=n;last=performance.now();tween={from:pos,to:n,start:last,duration:motion.matches?0:duration};
    const selected=mod(n);title.textContent=photos[selected].alt.toUpperCase();count.textContent=String(selected+1).padStart(2,'0');
    if(transition)transition.cancel();
    if(motion.matches){root.style.background=colors[selected];reveal.style.background='transparent';}
    else if(colors.every(c=>c===colors[0])){reveal.style.background='transparent';title.animate([{transform:'translateY(20px)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:420,easing:'ease-out'});} else {reveal.style.background=colors[selected];transition=reveal.animate([{clipPath:'circle(0 at 50% 41%)'},{clipPath:'circle(150% at 50% 41%)'}],{duration:420,delay:78,easing:'cubic-bezier(.25,.75,.2,1)',fill:'both'});transition.onfinish=()=>{root.style.background=colors[selected];reveal.style.background='transparent';};title.animate([{transform:'translateY(30px)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});}
  }
  // Woofle's original interpolated arc table and 4.6-second floating cycle.
  function arcState(j,now,w,h,u){let k=j-pos,a=Math.min(4,Math.abs(k)),lo=Math.floor(a),hi=Math.min(4,lo+1),f=a-lo,sg=Math.sign(k),tbl=[[0,0,430,0,0],[245,24,330,4,16],[452,44,312,8,26],[660,80,296,12,34],[860,118,280,15,40]],v=tbl[lo].map((n,i)=>n+(tbl[hi][i]-n)*f),bob=(motion.matches||document.documentElement.classList.contains('motion-paused'))?0:Math.sin(now/4600*Math.PI*2+1.37*j);return{x:w/2+sg*v[0]*u*(w<820?1.02:1),y:(w<820?h*.4:h/2-78*u)+v[1]*u-(.5*bob+.5)*9*u-70,h:v[2]*u*.84,rz:sg*v[3]+.4*bob,ry:sg*v[4],z:-a*34*u,op:1-clamp((a-3.3)/.6)};}
  arc.onpointerdown=e=>{if(e.button!==0||scrollState)return;drag={x:e.clientX,pos,prev:pos,time:performance.now(),v:0,moved:false,id:e.pointerId,index:photos.indexOf(e.target)};last=performance.now();};
  arc.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x;if(Math.abs(dx)>6&&!drag.moved){drag.moved=true;arc.setPointerCapture(e.pointerId);tween=null;arc.classList.add('dragging');}if(drag.moved){let now=performance.now(),u=unit();pos=drag.pos-dx/(245*u);drag.v=drag.v*.6+(pos-drag.prev)/Math.max(1,now-drag.time)*.4;drag.prev=pos;drag.time=now;last=now;}};
  function release(e){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;arc.classList.remove('dragging');if(arc.hasPointerCapture(e.pointerId))arc.releasePointerCapture(e.pointerId);if(d.moved)go(Math.round(pos+(e.type==='pointercancel'?0:clamp(d.v*220,-2,2))));else if(d.index>=0)go(Math.round(pos+(d.index-mod(Math.round(pos))+photos.length*1.5)%photos.length-photos.length/2));}
  arc.onpointerup=release;arc.onpointercancel=release;
  root.querySelector('#celebrity-prev').onclick=()=>go(target-1);root.querySelector('#celebrity-next').onclick=()=>go(target+1);
  toggle.onclick=()=>{if(scrollState)return;auto=!auto;last=performance.now();updateToggle();};
  root.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(target+(e.key==='ArrowRight'?1:-1));}};
  motion.addEventListener('change',()=>{auto=!motion.matches;updateToggle();go(target,0);});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=performance.now();},{threshold:.2}).observe(root);
  function unit(){if(intro.parentNode===root)return Math.min(root.clientWidth/1440,Math.max(.25,(root.clientHeight-intro.offsetHeight-145)/440)*.85,root.clientHeight/900);return root.clientWidth<820?Math.min(root.clientWidth/780,root.clientHeight/900):Math.min(root.clientWidth/1440,root.clientHeight/900);}
  function frame(now){
    if(!visible||document.hidden){requestAnimationFrame(frame);return;}
    const progress=document.documentElement.classList.contains('reading-mode')?0:scrollProgress();
    if(progress>0&&!scrollState){
      scrollState={pos,target,time:now,lisa:lisaIndex+Math.round((pos-lisaIndex)/photos.length)*photos.length};
      tween=null;drag=null;arc.classList.remove('dragging');
      if(transition)transition.cancel();reveal.style.background='transparent';
      title.getAnimations().forEach(animation=>animation.cancel());
      arc.inert=true;root.querySelector('.celebrity-controls').inert=true;
    }else if(progress===0&&scrollState){
      pos=scrollState.pos;target=scrollState.target;scrollState=null;last=now;
      arc.inert=false;root.querySelector('.celebrity-controls').inert=false;
      root.style.background=colors[mod(target)];
    }
    if(!document.hidden&&(visible||scrollState)){
      if(!scrollState){
        if(tween){let t=clamp((now-tween.start)/Math.max(1,tween.duration));pos=tween.from+(tween.to-tween.from)*(1-(1-t)**4);if(t===1)tween=null;}
        if(auto&&!drag&&now-last>3200)go(target+1);
      }else{
        // Focus Lisa along the original arc before handing her to the traveller path.
        pos=scrollState.pos+(scrollState.lisa-scrollState.pos)*ease(clamp(progress/.25));
        last=now;
      }
      const travel=clamp((progress-.25)/.75), blend=ease(travel);
      const fade=1-clamp(1.6*travel); // Original Woofle pool fade choreography.
      ui.forEach(element=>element.style.opacity=fade);
      if(intro.parentNode===root){intro.style.opacity=String(fade);intro.style.visibility=fade>.01?'visible':'hidden';intro.inert=fade<.5;}else{intro.style.opacity='1';intro.style.visibility='visible';intro.inert=false;}
      destination.style.visibility=progress>.55?'visible':'hidden';
      root.dataset.scrollProgress=progress.toFixed(4); root.style.setProperty("--carousel-accent",String(mod(target)));
      const w=root.clientWidth,h=root.clientHeight,u=unit(),introInside=intro.parentNode===root,introTop=introInside?intro.offsetTop+intro.offsetHeight:0;
      photos.forEach((photo,i)=>{
        const j=i+Math.round((pos-i)/photos.length)*photos.length;
        const s=arcState(j,scrollState?scrollState.time:now,w,h,u);
        if(introInside){s.y+=introTop+(h-introTop-145)/2-(h/2-78*u-70);}
        if(scrollState&&i===lisaIndex){
          // Woofle A→B cosine interpolation, with B confined to the right half.
          const compact=w<=780;const B={x:w*(compact?.5:.76),y:compact?h*.15:h*.5-25,h:Math.min(h*(compact?.25:.72),w*(compact?.42:.56)),rz:compact?3:8,ry:0,z:0,op:1};
          Object.keys(B).forEach(key=>s[key]+=(B[key]-s[key])*blend);
        }else s.op*=fade;
        photo.style.height=s.h+'px';
        photo.style.transform=`translate3d(${s.x}px,${s.y}px,${s.z}px) translate(-50%,-50%) rotateZ(${-s.rz}deg) rotateY(${s.ry}deg)`;
        photo.style.opacity=s.op;photo.style.zIndex=String(100-Math.round(Math.abs(j-pos)*10));
        photo.style.pointerEvents=!scrollState&&s.op>.1?'auto':'none';
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
