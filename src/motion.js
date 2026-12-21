export function initMotion() {
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const progress=document.querySelector('.scroll-progress');
  let scrollFrame=0;
  const updateProgress=()=>{scrollFrame=0;const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';};
  const scroll=()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateProgress);};
  updateProgress();window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);
  const cleanup=[()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);if(scrollFrame)cancelAnimationFrame(scrollFrame);}];
  if(reduce.matches)return ()=>cleanup.forEach(f=>f());
  const glow=document.querySelector('.cursor-glow'), ring=document.querySelector('.cursor-ring'), trail=document.querySelector('.cursor-trail');
  const fine=window.matchMedia('(pointer:fine) and (hover:hover)').matches;
  if(fine&&ring&&trail){
    const dots=[...trail.querySelectorAll('i')],points=dots.map(()=>({x:0,y:0}));
    let x=0,y=0,rx=0,ry=0,frame=0,active=false;
    const tick=()=>{
      frame=0;if(!active)return;
      rx+=(x-rx)*.28;ry+=(y-ry)*.28;
      ring.style.transform='translate3d('+rx+'px,'+ry+'px,0) translate(-50%,-50%)';
      let px=x,py=y;
      points.forEach((point,i)=>{point.x+=(px-point.x)*.34;point.y+=(py-point.y)*.34;dots[i].style.transform='translate3d('+point.x+'px,'+point.y+'px,0) translate(-50%,-50%)';px=point.x;py=point.y;});
      if(glow){glow.style.setProperty('--mx',x+'px');glow.style.setProperty('--my',y+'px');}
      if(Math.abs(x-rx)+Math.abs(y-ry)+Math.abs(x-px)+Math.abs(y-py)>.35)frame=requestAnimationFrame(tick);
    };
    const move=e=>{
      if(e.pointerType==='touch')return;
      x=e.clientX;y=e.clientY;
      if(!active){rx=x;ry=y;points.forEach(q=>{q.x=x;q.y=y;});}
      active=true;ring.classList.add('active');trail.classList.add('active');glow?.classList.add('active');
      ring.classList.toggle('over-link',Boolean(e.target.closest?.('a,button')));
      if(!frame)frame=requestAnimationFrame(tick);
    };
    const hide=()=>{active=false;ring.classList.remove('active');trail.classList.remove('active');glow?.classList.remove('active');if(frame)cancelAnimationFrame(frame);frame=0;};
    window.addEventListener('pointermove',move,{passive:true});document.documentElement.addEventListener('pointerleave',hide);window.addEventListener('blur',hide);
    cleanup.push(()=>{hide();window.removeEventListener('pointermove',move);document.documentElement.removeEventListener('pointerleave',hide);window.removeEventListener('blur',hide);});
    for(const card of document.querySelectorAll('.skill-card,.project')){
      const track=e=>{const r=card.getBoundingClientRect();card.style.setProperty('--card-x',(e.clientX-r.left)+'px');card.style.setProperty('--card-y',(e.clientY-r.top)+'px');};
      card.addEventListener('pointermove',track,{passive:true});cleanup.push(()=>card.removeEventListener('pointermove',track));
    }
  }
  if('IntersectionObserver' in window){
    const items=[...document.querySelectorAll('section .section-head,section .about-text,section .quick-facts,section .skill-card,section .project,section .education-card,section .contact-box')];
    items.forEach((el,i)=>el.style.setProperty('--reveal-delay',((i%3)*65)+'ms'));
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('reveal-in');observer.unobserve(entry.target);}}},{threshold:.10});
    items.forEach(el=>observer.observe(el));cleanup.push(()=>observer.disconnect());
  }
  // Lightweight animated network in the hero. Pause when outside the viewport.
  const canvas=document.querySelector('.hero-network');
  const ctx=canvas?.getContext('2d');
  if(canvas&&ctx){
    let width=0,height=0,dpr=1,frame=0,visible=true,points=[];
    let seed=42;
    const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    function resize(){
      const box=canvas.getBoundingClientRect();width=box.width;height=box.height;dpr=Math.min(devicePixelRatio||1,1.6);
      canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);
      seed=42;const count=width<400?20:33;
      points=Array.from({length:count},()=>({x:width*(.08+rand()*.84),y:height*(.09+rand()*.82),vx:(rand()-.5)*.38,vy:(rand()-.5)*.38,r:1.2+rand()*1.9,phase:rand()*6.28}));
    }
    function draw(time){
      frame=0;if(!visible||document.hidden)return;
      ctx.clearRect(0,0,width,height);
      const centerX=width*.64,centerY=height*.49,base=Math.min(width,height)*.22;
      for(let ring=1;ring<=3;ring++){
        ctx.beginPath();ctx.ellipse(centerX,centerY,base*ring*.51,base*ring*.31,time*.00016+ring*.72,0,Math.PI*2);
        ctx.strokeStyle='rgba(245,185,92,'+(.13-ring*.022)+')';ctx.lineWidth=1;ctx.stroke();
      }
      for(const point of points){
        point.x+=point.vx;point.y+=point.vy;
        if(point.x<0||point.x>width)point.vx*=-1;
        if(point.y<0||point.y>height)point.vy*=-1;
      }
      const limit=Math.min(width,height)*.31;
      for(let i=0;i<points.length;i++){
        const a=points[i];
        for(let j=i+1;j<points.length;j++){
          const b=points[j],distance=Math.hypot(a.x-b.x,a.y-b.y);
          if(distance<limit){
            const alpha=(1-distance/limit)*.33;
            ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle='rgba(245,185,92,'+alpha+')';ctx.lineWidth=.85;ctx.stroke();
            if((i+j)%8===0){const t=(time*.00035+(i*.13+j*.07))%1;ctx.beginPath();ctx.arc(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,1.65,0,Math.PI*2);ctx.fillStyle='rgba(255,220,150,'+(alpha+.22)+')';ctx.fill();}
          }
        }
        const pulse=.5+.5*Math.sin(time*.002+a.phase);
        ctx.beginPath();ctx.arc(a.x,a.y,a.r+1.3*pulse,0,Math.PI*2);ctx.fillStyle='rgba(248,221,167,'+(.43+.42*pulse)+')';ctx.fill();
      }
      frame=requestAnimationFrame(draw);
    }
    const start=()=>{if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw);};
    const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;};
    const vis=()=>{document.hidden?stop():start();};
    resize();start();
    let watcher;
    if('IntersectionObserver' in window){watcher=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;visible?start():stop();});watcher.observe(canvas);}
    window.addEventListener('resize',resize);document.addEventListener('visibilitychange',vis);
    cleanup.push(()=>{stop();watcher?.disconnect();window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',vis);});
  }
  return ()=>cleanup.forEach(f=>f());
}
