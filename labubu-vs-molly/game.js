'use strict';
(() => {
const rounds = [
 {topic:'外貌爭議 · Appearance',labubu:'我有被人罵過醜萌，你沒有！',molly:'被人罵醜有甚麼值得驕傲的？'},
 {topic:'網絡爭議 · Controversy',labubu:'我有被人傳成是惡魔，你沒有！',molly:'等等……你確定這是好事？'},
 {topic:'負面新聞 · Negative publicity',labubu:'我有讓人搶到打架，連門店都要暫停賣我，你沒有！',molly:'這也能拿來炫耀？！'},
 {topic:'商業成功 · Commercial success',labubu:'可是，我還是登上了2025年泡泡瑪特IP收入榜第一名！',molly:'我輸了'}
];
const $=id=>document.getElementById(id),game=$('game');
let round=-1,phase='intro',typing=null,fullText='',muted=false,audio=null,endingTimer=null;
const images=[];for(let n=0;n<=4;n++){const im=new Image();im.src=`assets/molly-${n}.png`;images.push(im);}
function sound(kind){if(muted)return;try{audio ||= new (window.AudioContext||window.webkitAudioContext)();audio.resume();const now=audio.currentTime;const notes=kind==='victory'?[523.25,659.25,783.99,1046.5]:kind==='down'?[330]:[700];notes.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=now+i*.16;const d=kind==='victory'?.45:.2;o.type=kind==='down'?'triangle':'sine';o.frequency.setValueAtTime(f,t);if(kind!=='victory')o.frequency.exponentialRampToValueAtTime(kind==='down'?100:220,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.14,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d+.02);});}catch(e){/* Silent play remains available when Web Audio is unsupported. */}}
function animate(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);}
function finishTyping(){clearInterval(typing);typing=null;$('dialogue').textContent=fullText;}
function say(who,text){finishTyping();fullText=text;$('speaker').textContent=who;$('dialogue').textContent='';let i=0;const chars=Array.from(text);animate($('bubble'),'pop');sound('pop');if(matchMedia('(prefers-reduced-motion: reduce)').matches){finishTyping();return;}typing=setInterval(()=>{$('dialogue').textContent=chars.slice(0,++i).join('');if(i>=chars.length)finishTyping();},35);}
function startRound(){phase='labubu';$('topic').textContent=rounds[round].topic;$('progress').textContent=`ROUND 0${round+1} / 04`;$('next').textContent='MOLLY 回應';say('LABUBU',rounds[round].labubu);}
function win(){phase='won';game.classList.add('won');$('ending').hidden=false;$('progress').textContent='GAME OVER';$('next').textContent='再玩一次 · Replay';sound('victory');}
function reset(){clearTimeout(endingTimer);finishTyping();round=-1;phase='intro';game.classList.remove('won');$('ending').hidden=true;$('molly').src=images[4].src;$('molly').alt='MOLLY 舉起四隻手指';$('counter').querySelector('strong').textContent=4;$('topic').textContent='四個回合，一場話題之戰。';$('progress').textContent='READY / 04';$('next').textContent='開始遊戲';fullText='有人愛，有人討厭。\n準備好迎接這場話題之戰了嗎？';$('speaker').textContent='我有，你沒有！';finishTyping();}
function advance(){if(typing){finishTyping();return;}if(phase==='intro'){round=0;startRound();}else if(phase==='labubu'){phase='molly';say('MOLLY',rounds[round].molly);$('next').textContent='收起一隻手指';}else if(phase==='molly'){phase='down';const n=3-round;$('molly').src=images[n].src;$('molly').alt=`MOLLY 剩下 ${n} 隻手指`;$('counter').querySelector('strong').textContent=n;animate($('molly'),'down');sound('down');$('next').textContent=round===3?'查看結局':'下一回合';if(round===3)endingTimer=setTimeout(win,1000);}else if(phase==='down'){clearTimeout(endingTimer);if(round===3)win();else{round++;startRound();}}else if(phase==='won')reset();}
$('next').addEventListener('click',e=>{e.stopPropagation();advance();});game.addEventListener('click',e=>{if(!e.target.closest('button'))advance();});document.addEventListener('keydown',e=>{if(e.repeat||e.target.closest('button'))return;if(e.code==='Space'||e.code==='Enter'){e.preventDefault();advance();}});$('sound').addEventListener('click',e=>{e.stopPropagation();muted=!muted;$('sound').textContent=muted?'音效：關':'音效：開';$('sound').setAttribute('aria-pressed',String(!muted));if(muted&&audio)audio.suspend();});
window.addEventListener('message',e=>{if(e.origin===location.origin&&e.data?.type==='story-pause'&&audio)audio.suspend();});
})();
