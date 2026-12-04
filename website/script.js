const $=id=>document.getElementById(id);
const scenes=[...document.querySelectorAll('.scene')];
function showScene(id){scenes.forEach(s=>s.classList.toggle('active',s.id===id));}
const birthday=$('birthdayAudio'),remix=$('remixAudio');
function playAudio(a){if(a)a.play().catch(()=>{});}
function stopAudio(a){if(a){a.pause();a.currentTime=0;}}
const petals=document.querySelector('.petals');
if(petals){for(let i=0;i<7;i++){const p=document.createElement('span');p.className='petal';p.textContent=['✿','❀','·','♡'][i%4];p.style.left=(Math.random()*100)+'%';p.style.animationDuration=(12+Math.random()*13)+'s';p.style.animationDelay=(-Math.random()*22)+'s';p.style.fontSize=(10+Math.random()*13)+'px';petals.appendChild(p);}}

let cakeTimers=[];
function clearCakeTimers(){cakeTimers.forEach(clearTimeout);cakeTimers=[];}
function setCakeFrame(n){const cake=$('cake');cake.src=`images/cake-frame-${n}.webp`;cake.style.opacity='1';cake.classList.add('cake-arrive');}
function resetCake(){
  clearCakeTimers();
  const cake=$('cake'),assembly=$('cakeAssembly');
  cake.src='images/cake-whole.webp';
  cake.style.display='block';cake.style.opacity='0';cake.classList.remove('cake-arrive');
  $('cakeSliced').style.display='none';$('cakeSliced').classList.remove('visible');
  $('cakeKnife').classList.remove('cut');
  assembly.style.display='flex';assembly.classList.remove('assembled');
  // Restart the CSS layer-drop animations from their first frame.
  assembly.querySelectorAll('.assembly-sponge,.assembly-cream,.assembly-glaze,.assembly-berries,.assembly-candles').forEach(el=>{
    el.style.animation='none';void el.offsetWidth;el.style.animation='';
  });
}
$('openHeart').addEventListener('click',()=>{
  playAudio(birthday);showScene('cakeScene');resetCake();
  $('cakeHint').textContent='Let’s make your cake together, layer by layer. ❤️';
  $('cakeActions').innerHTML='<p class="hint">Watch each chocolate layer fall into place…</p>';
  const stages=[
    'First, a soft chocolate sponge…',
    'A silky layer of chocolate cream…',
    'The second sponge settles gently…',
    'Another layer of chocolate cream…',
    'The final sponge completes the stack…',
    'Glossy chocolate ganache flows over the cake…',
    'Berries and chocolate curls are added…',
    'Five little candles finish your cake…'
  ];
  stages.forEach((label,i)=>cakeTimers.push(setTimeout(()=>{$('assemblyLabel').textContent=label;},i*1050)));
  cakeTimers.push(setTimeout(()=>{
    $('cakeAssembly').classList.add('assembled');
    $('cake').style.opacity='1';$('cake').classList.add('cake-arrive');
    $('cakeHint').textContent='Your cake is ready. Shall we light the candles? ❤️';
    $('cakeActions').innerHTML='<button class="main-btn" id="lightBtn">Light the candles ✨</button>';
    $('lightBtn').addEventListener('click',lightCandles);
  },9600));
});
function lightCandles(){
  clearCakeTimers();
  $('cakeHint').textContent='One little flame at a time… make a wish. ✨';
  $('cakeActions').innerHTML='<p class="hint">Watch the candles glow, Dimple…</p>';
  [1,2,3,4,5].forEach((n,i)=>cakeTimers.push(setTimeout(()=>setCakeFrame(n),i*520)));
  cakeTimers.push(setTimeout(()=>{
    $('cakeHint').textContent='Close your eyes and make a beautiful wish. ❤️';
    $('cakeActions').innerHTML='<button class="main-btn" id="blowBtn">Blow the candles 💨</button>';
    $('blowBtn').addEventListener('click',blowCandles);
  },2850));
}
function blowCandles(){
  clearCakeTimers();$('cakeHint').textContent='And let your wish drift into the stars…';
  setCakeFrame(6);
  cakeTimers.push(setTimeout(()=>setCakeFrame(7),420));
  cakeTimers.push(setTimeout(()=>setCakeFrame(8),1050));
  $('cakeActions').innerHTML='<p class="hint">A little wish, carried with all my love.</p>';
  cakeTimers.push(setTimeout(()=>{
    $('cakeHint').textContent='Now, let’s cut your cake.';
    $('cakeActions').innerHTML='<button class="main-btn" id="cutBtn">Cut the cake 🍰</button>';
    $('cutBtn').addEventListener('click',cutCake);
  },2500));
}
function cutCake(){
  clearCakeTimers();
  $('cakeHint').textContent='One gentle cut… just for you. ❤️';
  $('cakeActions').innerHTML='<p class="hint">A little slice of something sweet.</p>';
  const knife=$('cakeKnife'),whole=$('cake'),sliced=$('cakeSliced');
  knife.classList.remove('cut');void knife.offsetWidth;knife.classList.add('cut');
  cakeTimers.push(setTimeout(()=>{
    whole.style.opacity='0';sliced.style.display='block';void sliced.offsetWidth;sliced.classList.add('visible');
  },900));
  cakeTimers.push(setTimeout(()=>{
    $('cakeHint').textContent='Made with love, every little layer. ❤️';
    $('cakeActions').innerHTML='<button class="main-btn" id="letterBtn">Open your birthday letter 💌</button>';
    $('letterBtn').addEventListener('click',()=>showScene('letterScene'));
  },2400));
}
$('toMemories').addEventListener('click',()=>{stopAudio(birthday);playAudio(remix);showScene('memoriesScene');renderMemory(0);});
let memories=[],current=0;
fetch('memories.json').then(r=>r.json()).then(data=>{memories=data;buildDots();}).catch(()=>{$('memoryCaption').textContent='The memories could not be loaded. Please check that memories.json is in the website folder.';});
function buildDots(){const wrap=$('memoryDots');wrap.innerHTML='';memories.forEach((_,i)=>{const d=document.createElement('span');d.className='memory-dot';d.dataset.index=i;wrap.appendChild(d);});}
const photoCache=new Map();let renderToken=0;
function preloadMemory(i){
  if(!memories.length)return Promise.resolve();
  const m=memories[(i+memories.length)%memories.length],url='images/'+encodeURIComponent(m.file);
  if(photoCache.has(url))return photoCache.get(url);
  const promise=new Promise(resolve=>{const p=new Image();p.decoding='async';p.onload=()=>{if(p.decode)p.decode().catch(()=>{}).finally(()=>resolve(url));else resolve(url);};p.onerror=()=>resolve(url);p.src=url;});
  photoCache.set(url,promise);return promise;
}
async function renderMemory(index){
  if(!memories.length)return;
  current=(index+memories.length)%memories.length;
  const token=++renderToken,m=memories[current],img=$('memoryPhoto');
  $('memoryCaption').textContent=m.caption;
  $('memoryCount').textContent=`Memory ${String(current+1).padStart(2,'0')} of ${memories.length}`;
  document.querySelectorAll('.memory-dot').forEach((d,i)=>d.classList.toggle('active',i===current));
  $('memoryCaption').style.fontSize=m.caption.length>190?'clamp(13px,1.8vh,16px)':m.caption.length>130?'clamp(14px,2vh,18px)':'clamp(15px,2.2vh,22px)';
  img.classList.add('is-transitioning');img.classList.remove('photo-enter');
  const url=await preloadMemory(current);
  if(token!==renderToken)return;
  await new Promise(resolve=>setTimeout(resolve,180));
  if(token!==renderToken)return;
  img.src=url;img.alt=`Memory ${current+1}`;
  if(img.decode){try{await img.decode();}catch(e){}}
  if(token!==renderToken)return;
  img.classList.remove('is-transitioning');img.classList.add('photo-enter');
  img.classList.remove('is-loading');
  preloadMemory(current+1);preloadMemory(current-1);
}
$('prevMemory').addEventListener('click',()=>renderMemory(current-1));$('nextMemory').addEventListener('click',()=>renderMemory(current+1));
let touchStart=0;$('memoryPhoto').addEventListener('touchstart',e=>touchStart=e.changedTouches[0].screenX,{passive:true});$('memoryPhoto').addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-touchStart;if(Math.abs(dx)>45)renderMemory(current+(dx<0?1:-1));},{passive:true});
$('toReasons').addEventListener('click',()=>{stopAudio(remix);showScene('reasonsScene');});
let released=0;
const balloonVideo=$('balloonReleaseVideo');
const balloonButtons=[...document.querySelectorAll('.balloon')];
balloonVideo.pause();balloonVideo.currentTime=0;
let balloonSegmentTimer=null;
balloonButtons.forEach((b,i)=>b.addEventListener('click',async()=>{
  if(b.classList.contains('released'))return;
  b.classList.add('released');b.disabled=true;released++;
  $('balloonReveal').textContent=b.dataset.reason;
  $('balloonReveal').classList.remove('reason-pop');void $('balloonReveal').offsetWidth;$('balloonReveal').classList.add('reason-pop');
  const duration=Number.isFinite(balloonVideo.duration)&&balloonVideo.duration>0?balloonVideo.duration:10;
  const segment=duration/6;
  const segmentStart=(released-1)*segment;
  const segmentEnd=released===6?duration:released*segment;
  if(balloonSegmentTimer)clearInterval(balloonSegmentTimer);
  balloonVideo.pause();
  try{
    balloonVideo.currentTime=segmentStart;
    await new Promise(resolve=>{
      if(Math.abs(balloonVideo.currentTime-segmentStart)<0.08)return resolve();
      const onSeek=()=>{balloonVideo.removeEventListener('seeked',onSeek);resolve();};
      balloonVideo.addEventListener('seeked',onSeek,{once:true});
      setTimeout(resolve,350);
    });
    await balloonVideo.play();
  }catch(e){
    $('balloonHint').textContent='Tap the balloon again if the video did not start.';
  }
  $('balloonHint').textContent='A little love is floating into the sky…';
  balloonSegmentTimer=setInterval(()=>{
    if(balloonVideo.currentTime>=segmentEnd-0.06){
      balloonVideo.pause();clearInterval(balloonSegmentTimer);balloonSegmentTimer=null;
    }
  },80);
  if(released===6){
    $('toFinale').classList.remove('hidden');
    $('balloonHint').textContent='All six little wishes have been released. ♡';
  }
}));
$('toFinale').addEventListener('click',()=>{showScene('finaleScene');stopAudio(remix);playAudio(birthday);});

const style=document.createElement('style');style.textContent='@keyframes reasonPop{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}.reason-pop{animation:reasonPop .45s ease both}';document.head.appendChild(style);
