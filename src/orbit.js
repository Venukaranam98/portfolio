// Original orbital navigation interaction, independent of the reference source.
export function initOrbit(){
 const nav=document.querySelector('.orbit-nav');
 if(!nav)return ()=>{};
 const links=[...nav.querySelectorAll('.orbit-node')],rail=[...document.querySelectorAll('.orbit-rail a')],railNav=document.querySelector('.orbit-rail');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let angle=-90,goal=-90,velocity=0,frame=0,drag=false,moved=false,startX=0,startY=0,lastAngle=0,lastTime=0,active='',visible=true;
 const modDelta=(a,b)=>((a-b+540)%360)-180;
 function draw(){
  links.forEach((link,i)=>link.style.setProperty('--angle',(angle+i*72)+'deg'));
 }
 function tick(){
  frame=0;
  if(reduce)return;
  if(!drag){goal+=velocity;velocity*=.90;angle+=modDelta(goal,angle)*.12;}else angle=goal;
  draw();
  if(visible&&(drag||Math.abs(velocity)>.025||Math.abs(modDelta(goal,angle))>.12))frame=requestAnimationFrame(tick);
 }
 function animate(){if(reduce){angle=goal;draw();}else if(!frame&&visible)frame=requestAnimationFrame(tick);}
 function getPointerAngle(e){const r=nav.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI;}
 const down=e=>{
  if(reduce||e.button!==0||e.target.closest('a'))return;
  drag=true;moved=false;velocity=0;startX=e.clientX;startY=e.clientY;lastAngle=getPointerAngle(e);lastTime=performance.now();nav.classList.add('dragging');nav.setPointerCapture?.(e.pointerId);animate();
 };
 const move=e=>{
  if(!drag)return;
  const current=getPointerAngle(e),delta=modDelta(current,lastAngle),now=performance.now();
  if(Math.hypot(e.clientX-startX,e.clientY-startY)>4)moved=true;
  goal+=delta;velocity=Math.max(-4,Math.min(4,delta*16/Math.max(8,now-lastTime)));lastAngle=current;lastTime=now;animate();
 };
 const up=()=>{if(!drag)return;drag=false;nav.classList.remove('dragging');if(!moved)velocity=0;animate();};
 const setActive=(id)=>{
  if(id===active)return;active=id;
  [...links,...rail].forEach(link=>{
   const match=(link.dataset.orbitTarget||link.dataset.railTarget)===id;
   link.classList.toggle('is-current',match);if(match)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
  });
  const i=links.findIndex(link=>link.dataset.orbitTarget===id);
  if(i>=0&&!drag){const target=-90-i*72;goal+=modDelta(target,goal);animate();}
 };
 function onScroll(){
  const hero=document.querySelector('#home'),line=innerHeight*.33;
  const maxScroll=Math.max(0,document.documentElement.scrollHeight-innerHeight);
  let section='';
  links.forEach(link=>{const el=document.getElementById(link.dataset.orbitTarget);if(el&&el.getBoundingClientRect().top<=line)section=link.dataset.orbitTarget;});
  // A short final section cannot always scroll high enough to cross the tracking line.
  // Prefer the last section at the end of the document, or when its content reaches mid-screen.
  const finalId=links[links.length-1]?.dataset.orbitTarget;
  const finalRect=finalId && document.getElementById(finalId)?.getBoundingClientRect();
  if(finalRect && finalRect.bottom>0 && finalRect.top<innerHeight &&
     ((maxScroll>0 && scrollY>=maxScroll-4) || finalRect.top<=innerHeight*.5))section=finalId;
  setActive(section);
  const passed=Boolean(hero&&hero.getBoundingClientRect().bottom<innerHeight*.5);
  railNav?.classList.toggle('rail-visible',passed);
  if(!passed&&!drag&&scrollY>0){const target=-90+scrollY*.24;goal+=modDelta(target,goal);animate();}
  const railBase=-(scrollY/(Math.max(1,document.documentElement.scrollHeight-innerHeight)))*360-90;
  rail.forEach((link,i)=>link.style.setProperty('--rail-angle',(railBase+i*72)+'deg'));
 }
 const onNavClick=e=>{const link=e.target.closest('[data-orbit-target]');if(link){velocity=0;setActive(link.dataset.orbitTarget);}};
 nav.addEventListener('pointerdown',down);nav.addEventListener('pointermove',move);nav.addEventListener('pointerup',up);nav.addEventListener('pointercancel',up);nav.addEventListener('lostpointercapture',up);nav.addEventListener('click',onNavClick);
 window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
 let observer;
 if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)animate();else if(frame){cancelAnimationFrame(frame);frame=0;}});observer.observe(nav);}
 draw();onScroll();
 return ()=>{if(frame)cancelAnimationFrame(frame);observer?.disconnect();nav.removeEventListener('pointerdown',down);nav.removeEventListener('pointermove',move);nav.removeEventListener('pointerup',up);nav.removeEventListener('pointercancel',up);nav.removeEventListener('lostpointercapture',up);nav.removeEventListener('click',onNavClick);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);};
}
