// Shared word-cloud element from cover to comparison to evidence; native scroll, reversible.
const $=s=>document.querySelector(s),root=document.documentElement;
const run=$('#gel-runway'),stage=$('#gel-stage'),lab=$('.shared-lab'),mol=$('.shared-molly'),cover=$('.gel-cover'),heading=$('.gel-heading'),intro=$('.gel-stage .cloud-intro'),result=$('.gel-stage .cloud-result'),launcher=$('#game-launcher'),anchor=$('#bilibili'),nextAnchor=$('#next-chapter');
const clamp=v=>Math.min(1,Math.max(0,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),compact=matchMedia('(max-width:780px), (max-height:680px)');
const nav=()=>$('.story-nav').getBoundingClientRect().height;
const travel=(r,s)=>Math.max(1,r.offsetHeight-s.offsetHeight);
let queued=false;
function visible(el,opacity){el.style.opacity=String(opacity);el.style.visibility=opacity>.001?'visible':'hidden';el.inert=opacity<.55;}
function frame(el,x,y,w,h,alpha,labelAlpha){el.style.transform=`translate3d(${x-w/2}px,${y-h/2}px,0) scale(${h/400})`;visible(el,alpha);const caption=el.querySelector('figcaption');caption.style.opacity=String(labelAlpha);caption.style.transform=`scale(${Math.max(1,Math.min(2,320/h))})`;}
function draw(){queued=false;const n=nav();if(root.style.getPropertyValue('--cine-nav')!==n+'px')root.style.setProperty('--cine-nav',n+'px');
 const reading=root.classList.contains('reading-mode')||reduced.matches;const staticGel=reading||compact.matches;const dist=travel(run,stage),orb=$('.orbit-runway'),ost=$('.orbit-stage');
 anchor.style.top=staticGel?'0px':`${dist*.49}px`;nextAnchor.style.top=reading?'0px':`${travel(orb,ost)*.995}px`;
 const bounds=run.getBoundingClientRect();
 if(staticGel){launcher.hidden=!(bounds.top<innerHeight*.7&&bounds.bottom>innerHeight*.2);[lab,mol,cover,heading,intro,result].forEach(e=>{e.inert=false;e.style.visibility='visible';e.style.opacity='1';e.style.pointerEvents='';});return;}
 if(bounds.bottom<0||bounds.top>innerHeight){launcher.hidden=true;return;}
 let p=clamp((n-bounds.top)/dist);const raw=p;if(root.classList.contains('motion-paused'))p=p<.27?0:p<.72?.52:1;
 const a=smooth((p-.10)/.35),b=smooth((p-.57)/.24),leave=smooth((p-.09)/.22),enter=smooth((p-.29)/.20),molEnter=smooth((p-.25)/.24),chartEnter=smooth((p-.77)/.17),titleOut=smooth((p-.55)/.15);
 const w=stage.clientWidth,h=stage.clientHeight,mobile=w<=780;
 // The actual figure node never changes. Its bounding box interpolates between three compositions.
 const heroH=Math.min(h*(mobile?.48:.89),w*(mobile?.75:.46)*888/740),heroW=heroH*740/888;
 const pairH=Math.min(h*(mobile?.47:.58),w*.39*888/740),pairW=pairH*740/888;
 const miniH=h*(mobile?.15:.20),miniW=miniH*740/888;
 const hx=w*(mobile?.50:.76),hy=h*(mobile?.71:.51),px=w*.27,py=h*(mobile?.48:.48);
 frame(lab,mix(mix(hx,px,a),w*.38,b),mix(mix(hy,py,a),h*.145,b),mix(mix(heroW,pairW,a),miniW,b),mix(mix(heroH,pairH,a),miniH,b),1,enter*(1-.15*b));
 const molH=pairH, molW=Math.min(w*.39,molH*721/703),mx=mix(w*1.22,w*.73,molEnter);
 frame(mol,mix(mx,w*.62,b),mix(py,h*.145,b),mix(molW,miniH*721/703,b),mix(molH,miniH,b),molEnter,enter);
 visible(cover,1-leave);cover.style.transform=mobile?`translateX(${-leave*w*.24}px)`:`translate(${-leave*w*.27}px,-50%)`;
 visible($('.gel-rings'),1-leave);visible($('.gel-labels'),1-leave);visible($('.gel-stage .cover-danmaku'),1-leave);
 visible(heading,enter*(1-titleOut));heading.style.transform=`translateY(${(1-enter)*-22-titleOut*30}px)`;
 visible(intro,enter*(1-b));visible(result,chartEnter);result.style.transform=`translateY(${(1-chartEnter)*65}px)`;result.style.pointerEvents=chartEnter>.85?'auto':'none';
 if(chartEnter>.35)result.querySelector('.chart').classList.add('in-view');
 launcher.hidden=!(bounds.top<innerHeight*.70&&bounds.bottom>innerHeight*.2&&raw<.80);
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
function seek(r,s,p){window.scrollTo({top:scrollY+r.getBoundingClientRect().top-nav()+travel(r,s)*p,behavior:reduced.matches?'auto':'smooth'})}
// Explicit navigation keeps the shared scene in the requested state, even though its heading is pinned.
function goBili(){if(root.classList.contains('reading-mode')||reduced.matches||compact.matches)heading.scrollIntoView({block:'start'});else seek(run,stage,.51)}
function goNext(){if(root.classList.contains('reading-mode')||reduced.matches)$('#next-chapter-reading').scrollIntoView({block:'start'});else seek($('.orbit-runway'),$('.orbit-stage'),1)}
$('#game-continue').addEventListener('click',()=>requestAnimationFrame(goBili));
$('.story-nav a[href="#next-chapter"]').addEventListener('click',e=>{e.preventDefault();goNext()});
$('#section-jump').addEventListener('change',e=>{if(e.target.value==='bilibili')goBili();if(e.target.value==='next-chapter')goNext()});
compact.addEventListener('change',schedule);reduced.addEventListener('change',schedule);addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);new ResizeObserver(schedule).observe(stage);new ResizeObserver(schedule).observe($('.story-nav'));new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['class']});schedule();
