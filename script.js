(() => {
 const $=id=>document.getElementById(id);
 const video=$('introVideo'), music=$('weddingMusic'), musicBtn=$('musicToggle');
 if(video){
  const revealIntro=()=>{const intro=$('intro'),copy=$('introCopy');intro?.classList.add('finished');copy?.setAttribute('aria-hidden','false')};
  video.addEventListener('ended',revealIntro,{once:true});
  // If the media file cannot load, avoid leaving the invitation permanently hidden.
  video.addEventListener('error',revealIntro,{once:true});
 }
 $('scrollCue')?.addEventListener('click',()=>document.querySelector('main')?.scrollIntoView({behavior:'smooth'}));
 let musicStarted=false;
 function startMusic(){if(!music||musicStarted)return;music.volume=.65;music.play().then(()=>{musicStarted=true;musicBtn.textContent='♫'}).catch(()=>{})}
 ['pointerdown','touchstart','wheel','keydown'].forEach(e=>document.addEventListener(e,startMusic,{once:true,passive:true}));
 musicBtn?.addEventListener('click',()=>{if(music.paused){music.play().then(()=>musicBtn.textContent='♫').catch(()=>{})}else{music.pause();musicBtn.textContent='♪'}});
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 // Main day countdown: 16 January 2027, 8:00 PM IST.
 const target=new Date('2027-01-16T20:00:00+05:30').getTime();
 function tick(){let d=Math.max(0,target-Date.now());const vals=[Math.floor(d/86400000),Math.floor(d%86400000/3600000),Math.floor(d%3600000/60000),Math.floor(d%60000/1000)];['days','hours','minutes','seconds'].forEach((id,i)=>{if($(id))$(id).textContent=String(vals[i]).padStart(2,'0')})}
 tick();setInterval(tick,1000);
 // Elegant falling petals as the visitor scrolls through the invitation.
 let lastPetal=0;window.addEventListener('scroll',()=>{const now=Date.now();if(now-lastPetal<260)return;lastPetal=now;for(let i=0;i<2;i++){const p=document.createElement('span');p.className='petal';p.textContent=Math.random()>.45?'✿':'❀';p.style.left=(Math.random()*100)+'vw';p.style.setProperty('--drift',(Math.random()*180-90)+'px');p.style.animationDuration=(5+Math.random()*5)+'s';p.style.fontSize=(12+Math.random()*12)+'px';document.body.appendChild(p);setTimeout(()=>p.remove(),11000)}},{passive:true});
 // Heart-shaped scratch coating; mouse, pen and touch are supported.
 const canvas=$('scratchCanvas'),card=$('scratchCard'),ctx=canvas?.getContext('2d');if(canvas&&ctx){const w=600,h=540;ctx.clearRect(0,0,w,h);ctx.save();ctx.beginPath();ctx.moveTo(300,492);ctx.bezierCurveTo(256,452,48,302,48,164);ctx.bezierCurveTo(48,38,210,14,300,132);ctx.bezierCurveTo(390,14,552,38,552,164);ctx.bezierCurveTo(552,302,344,452,300,492);ctx.closePath();ctx.clip();const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#e7a6bc');g.addColorStop(.48,'#c76d91');g.addColorStop(1,'#9f4569');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);for(let i=0;i<1300;i++){ctx.fillStyle=`rgba(255,255,255,${Math.random()*.18})`;ctx.beginPath();ctx.arc(Math.random()*w,Math.random()*h,Math.random()*1.6,0,Math.PI*2);ctx.fill()}ctx.fillStyle='#fff8fb';ctx.textAlign='center';ctx.font='600 17px Montserrat';ctx.letterSpacing='3px';ctx.fillText('A DATE TO REMEMBER',300,224);ctx.font='600 15px Montserrat';ctx.letterSpacing='3px';ctx.fillText('SCRATCH HERE',300,292);ctx.font='500 12px Montserrat';ctx.letterSpacing='2px';ctx.fillText('GENTLY RUB THE HEART',300,338);ctx.restore();let drawing=false;function erase(e){if(!drawing)return;const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*w,y=(e.clientY-r.top)/r.height*h;ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(x,y,34,0,Math.PI*2);ctx.fill();if(e.cancelable)e.preventDefault();}canvas.addEventListener('pointerdown',e=>{drawing=true;canvas.setPointerCapture(e.pointerId);erase(e)});canvas.addEventListener('pointermove',erase);['pointerup','pointercancel','lostpointercapture'].forEach(ev=>canvas.addEventListener(ev,()=>drawing=false));}
})();
