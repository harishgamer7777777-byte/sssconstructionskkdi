(()=>{const nav=document.querySelector('.site-nav'),menu=document.querySelector('.menu-toggle');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));const glow=document.querySelector('.cursor-glow'),orb=document.querySelector('.cursor-orb');let x=0,y=0,tx=0,ty=0;window.addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(glow){glow.style.left=x+'px';glow.style.top=y+'px'}});function follow(){tx+=(x-tx)*.22;ty+=(y-ty)*.22;if(orb){orb.style.left=tx+'px';orb.style.top=ty+'px'}requestAnimationFrame(follow)}if(matchMedia('(pointer:fine)').matches)follow();document.querySelectorAll('a,button,input,select,textarea').forEach(el=>{el.addEventListener('mouseenter',()=>orb?.classList.add('is-hover'));el.addEventListener('mouseleave',()=>orb?.classList.remove('is-hover'))});const header=document.querySelector('.site-header');window.addEventListener('scroll',()=>header?.classList.toggle('scrolled',scrollY>12),{passive:true});const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));document.querySelectorAll('[data-enquiry]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=['Hello SSS CONSTRUCTIONS','Name: '+(d.get('name')||''),'Phone: '+(d.get('phone')||''),'Email: '+(d.get('email')||''),'Service: '+(d.get('service')||''),'Details: '+(d.get('message')||'')].join('\n');window.open('https://wa.me/919600830100?text='+encodeURIComponent(msg),'_blank','noopener');const status=form.querySelector('[data-status]');if(status)status.textContent='Your enquiry is ready in WhatsApp. Please review and press Send.'}));const calc=document.querySelector('#cost-estimator');calc?.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(calc),payload={project:d.get('project'),area:Number(d.get('area')),floors:Number(d.get('floors')),rate:Number(d.get('rate')),contingency:Number(d.get('contingency')),location:String(d.get('location')||''),finish:String(d.get('finish')||'')};if(!(payload.area>=100&&payload.rate>=100&&payload.floors>=1&&payload.contingency>=0&&payload.contingency<=50))return;const out=document.querySelector('#estimate-result'),strong=out.querySelector('strong'),formula=out.querySelector('[data-formula]');strong.textContent='Calculating…';out.classList.add('show');try{const r=await fetch('/api/estimate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await r.json();if(!r.ok)throw new Error(data.error||'Could not calculate');strong.textContent=data.range;formula.textContent=data.formula+(data.aiNote?' AI planning note: '+data.aiNote:'')+(data.aiEnabled?'':' AI narrative is offline; the transparent calculation above still works.');out.dataset.estimate=JSON.stringify(payload)}catch(err){const total=payload.area*payload.floors*payload.rate,fmt=n=>'₹'+Math.round(n).toLocaleString('en-IN');strong.textContent=fmt(total*(1-payload.contingency/100))+' – '+fmt(total*(1+payload.contingency/100));formula.textContent='Calculation: '+payload.area.toLocaleString('en-IN')+' sq.ft × '+payload.floors+' floor(s) × ₹'+payload.rate.toLocaleString('en-IN')+'/sq.ft, with ±'+payload.contingency+'% allowance. Planning estimate only; no verified rate card used.';out.dataset.estimate=JSON.stringify(payload)}});document.querySelector('[data-estimate-whatsapp]')?.addEventListener('click',()=>{const text=document.querySelector('#estimate-result [data-formula]')?.textContent||'I would like a construction estimate.';window.open('https://wa.me/919600830100?text='+encodeURIComponent('Hello SSS CONSTRUCTIONS. Please review my preliminary estimate. '+text),'_blank','noopener')});})();
;(()=>{if(document.querySelector('.ai-launcher'))return;const launch=document.createElement('button');launch.className='ai-launcher';launch.innerHTML='<span></span> ASK SSS AI';launch.setAttribute('aria-label','Open SSS AI assistant');const panel=document.createElement('section');panel.className='ai-panel';panel.innerHTML='<div class="ai-head"><div><strong>SSS AI / PROJECT ASSISTANT</strong><small>Architecture · planning · construction</small></div><button class="ai-close" aria-label="Close chat">×</button></div><div class="ai-messages"><div class="ai-msg">Hey! I’m SSS AI. Ask me about building plans, construction services or getting started with your project.</div></div><form class="ai-form"><input name="message" placeholder="Ask about your project…" maxlength="1200" required><button type="submit">SEND</button></form>';document.body.append(launch,panel);launch.addEventListener('click',()=>panel.classList.toggle('open'));panel.querySelector('.ai-close').addEventListener('click',()=>panel.classList.remove('open'));const form=panel.querySelector('form'),messages=panel.querySelector('.ai-messages'),history=[];form.addEventListener('submit',async e=>{e.preventDefault();const input=form.elements.message,value=input.value.trim();if(!value||form.dataset.busy)return;form.dataset.busy='1';form.querySelector('button').disabled=true;input.value='';const add=(text,who='')=>{const el=document.createElement('div');el.className='ai-msg '+who;el.textContent=text;messages.append(el);messages.scrollTop=messages.scrollHeight;return el};add(value,'user');history.push({role:'user',content:value});const pending=add('Thinking…');try{const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-8)})});const data=await response.json();if(!response.ok)throw new Error(data.error||'AI temporarily unavailable');pending.textContent=data.reply||'Please try again.';history.push({role:'assistant',content:pending.textContent})}catch(err){pending.textContent=err.message.includes('not configured')?'SSS AI is being connected. Please call +91 96008 30100 for now.':'I’m temporarily unavailable. Please call +91 96008 30100 or use the contact page.'}finally{delete form.dataset.busy;form.querySelector('button').disabled=false}})})();

;(()=>{const bar=document.querySelector('.page-progress');let ticking=false;const paint=()=>{if(!bar)return;const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%';ticking=false};addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(paint);ticking=true}},{passive:true});paint();const cards=[...document.querySelectorAll('[data-lightbox]')],box=document.querySelector('.lightbox'),photo=box?.querySelector('img'),index=box?.querySelector('.lightbox-index');let active=0;const show=n=>{if(!cards.length||!box)return;active=(n+cards.length)%cards.length;const a=cards[active];photo.src=a.href;photo.alt=a.querySelector('img')?.alt||'SSS Constructions project';index.textContent=String(active+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'};const close=()=>{box?.classList.remove('open');box?.setAttribute('aria-hidden','true');document.body.style.overflow=''};cards.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();show(i)}));box?.querySelector('.lightbox-close')?.addEventListener('click',close);box?.querySelector('.lightbox-prev')?.addEventListener('click',()=>show(active-1));box?.querySelector('.lightbox-next')?.addEventListener('click',()=>show(active+1));box?.addEventListener('click',e=>{if(e.target===box)close()});addEventListener('keydown',e=>{if(!box?.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(active-1);if(e.key==='ArrowRight')show(active+1)});if(false&&document.startViewTransition){document.querySelectorAll('a[href]').forEach(a=>{const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname===location.pathname||a.target||a.hasAttribute('download'))return;a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();document.startViewTransition(()=>location.href=u.href)})})}})();
;(()=>{const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;document.querySelectorAll('.work-card img').forEach(img=>{img.addEventListener('error',()=>{const card=img.closest('.work-card');card?.classList.add('image-missing');img.remove()},{once:true});if(img.complete&&img.naturalWidth===0){img.dispatchEvent(new Event('error'))}});if(!reduce){document.querySelectorAll('main section,main .card,main .split,main .form-card,main .section-head').forEach((el,i)=>{if(el.id==='sss-build-film'||el.closest('#sss-build-film')||el.classList.contains('reveal'))return;el.classList.add('reveal');el.style.transitionDelay=Math.min((i%5)*55,220)+'ms'});const nodes=document.querySelectorAll('.reveal');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -30px 0px'});nodes.forEach(el=>observer.observe(el))}})();
;(()=>{const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce||!matchMedia('(pointer:fine)').matches)return;document.querySelectorAll('[data-spotlight]').forEach(el=>{el.addEventListener('pointermove',event=>{const rect=el.getBoundingClientRect();el.style.setProperty('--spot-x',((event.clientX-rect.left)/rect.width*100)+'%');el.style.setProperty('--spot-y',((event.clientY-rect.top)/rect.height*100)+'%')},{passive:true})});document.querySelectorAll('[data-magnetic]').forEach(el=>{el.addEventListener('pointermove',event=>{const rect=el.getBoundingClientRect();el.style.setProperty('--mag-x',((event.clientX-rect.left-rect.width/2)*.1)+'px');el.style.setProperty('--mag-y',((event.clientY-rect.top-rect.height/2)*.1)+'px')},{passive:true});el.addEventListener('pointerleave',()=>{el.style.setProperty('--mag-x','0px');el.style.setProperty('--mag-y','0px')})})})();

/* ==========================================
   SSS CONSTRUCTIONS — MOTION ENGINE
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) return;

  // Automatically reveal important page sections
  const revealTargets = [
    "section",
    ".card",
    ".service-card",
    ".project-card",
    ".feature-card",
    ".hero-content",
    ".about-content",
    ".contact-card"
  ];

  const elements = document.querySelectorAll(
    revealTargets.join(",")
  );

  elements.forEach((element) => {
    if (
      element.closest("header, nav, footer, #sss-build-film, .ai-panel") ||
      element.classList.contains("motion-reveal")
    ) return;

    element.classList.add("motion-reveal");
  });

  // Reveal elements when they enter the viewport
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  document
    .querySelectorAll(".motion-reveal, .motion-left, .motion-right")
    .forEach((element) => observer.observe(element));

  // Stagger cards inside each group
  document.querySelectorAll(
    ".services-grid, .projects-grid, .features-grid"
  ).forEach((group) => {
    Array.from(group.children).forEach((card, index) => {
      card.style.transitionDelay =
        `${Math.min(index * 90, 450)}ms`;
    });
  });

  // Subtle 3D tilt for cards
  const tiltCards = document.querySelectorAll(
    ".service-card, .project-card, .feature-card"
  );

  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;

      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 5;
      const rotateX = (0.5 - y) * 5;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  // Gentle parallax on marked images
  const parallaxItems = document.querySelectorAll(
    ".parallax-image"
  );

  let scrollScheduled = false;

  window.addEventListener("scroll", () => {
    if (scrollScheduled) return;

    scrollScheduled = true;

    requestAnimationFrame(() => {
      parallaxItems.forEach((item) => {
        const rect = item.getBoundingClientRect();

        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const offset =
            (rect.top - window.innerHeight / 2) * -0.035;

          item.style.transform = `translateY(${offset}px)`;
        }
      });

      scrollScheduled = false;
    });
  }, { passive: true });

  // Small decorative gold particles
  const particleCount = 12;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");

    particle.className = "motion-particle";
    particle.setAttribute("aria-hidden", "true");

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration =
      `${12 + Math.random() * 15}s`;

    particle.style.animationDelay =
      `${Math.random() * 15}s`;

    document.body.appendChild(particle);
  }

  // Smooth same-page navigation
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });

  console.log("SSS CONSTRUCTIONS Motion Engine activated.");
});

/* SSS — 3D architectural hero interaction */
(() => {
  const scene = document.querySelector(".sss-motion-scene");

  if (!scene) return;

  const cards = scene.querySelectorAll(
    ".sss-blueprint-card, .sss-design-card, .sss-stat-card"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const finePointer = window.matchMedia(
    "(pointer: fine)"
  ).matches;

  if (reduceMotion || !finePointer) return;

  scene.addEventListener("pointermove", (event) => {
    const rect = scene.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    cards.forEach((card, index) => {
      const depth = (index + 1) * 4;

      card.style.setProperty(
        "--sss-tilt-x",
        `${-y * depth}deg`
      );

      card.style.setProperty(
        "--sss-tilt-y",
        `${x * depth}deg`
      );
    });
  });

  scene.addEventListener("pointerleave", () => {
    cards.forEach((card) => {
      card.style.removeProperty("--sss-tilt-x");
      card.style.removeProperty("--sss-tilt-y");
    });
  });
})();

;(()=>{const panel=document.querySelector('.ai-panel'),launch=document.querySelector('.ai-launcher');if(panel&&launch){panel.id='sss-ai-panel';launch.setAttribute('aria-controls',panel.id);const sync=()=>{const open=panel.classList.contains('open');launch.setAttribute('aria-expanded',String(open));panel.inert=!open};new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:['class']});sync();panel.querySelector('.ai-messages')?.setAttribute('aria-live','polite');const form=panel.querySelector('.ai-form');if(form){const prompts=document.createElement('div');prompts.className='sss-ai-prompts';['How do I start building a home?','Building approval requirements','Estimate my budget','தமிழில் பேசுங்கள்'].forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',()=>{if(form.dataset.busy)return;form.elements.message.value=q;form.requestSubmit()});prompts.append(b)});form.before(prompts)}document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open')){panel.classList.remove('open');launch.focus()}})}document.querySelectorAll('.sss-lux-toggle').forEach(b=>b.addEventListener('click',()=>{const stage=b.closest('.sss-lux-stage'),paused=stage.toggleAttribute('data-paused');b.setAttribute('aria-pressed',String(paused));b.textContent=paused?'Resume rotation':'Pause rotation'}))})();

;(()=>{const section=document.getElementById('sss-build-film'),canvas=document.getElementById('sss-film-canvas');if(!section||!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const pieces=[];const add=(x,y,z,w,d,h,color,t)=>pieces.push({x,y,z,w,d,h,color,t});add(-.5,-.5,0,11,8,.35,'#b7aa90',.02);add(0,0,.35,10,7,.3,'#ded1b6',.08);let n=0;const bricks=[];for(let row=0;row<9;row++){for(let x=0;x<10;x++){if(row<6&&(x===4||x===5))continue;if(row>=3&&row<=5&&(x===1||x===2||x===7||x===8))continue;bricks.push([x,6.5,.65+row*.37,.96,.48,.34]);}for(let y=0;y<13;y++){if(row>=3&&row<=5&&y>=4&&y<=7)continue;bricks.push([9.5,y*.5,.65+row*.37,.48,.47,.34]);}}bricks.forEach((b,i)=>add(...b,['#ad684c','#bd7858','#c68a67','#a95f47'][i%4],.13+i/bricks.length*.51));add(1,6.48,1.76,2,.06,1.05,'#536a6e',.67);add(7,6.48,1.76,2,.06,1.05,'#536a6e',.68);add(4,6.48,.65,2,.07,2.22,'#73543a',.69);add(9.48,2,1.76,.06,2,1.05,'#536a6e',.7);add(-.2,-.2,4,10.4,7.4,.32,'#f2e5c9',.76);add(.1,.1,4.32,9.8,6.8,.18,'#ad9166',.82);add(-.7,6.9,.02,11.4,1.1,.12,'#b9a88a',.88);for(let i=0;i<5;i++)add(.4+i*2,7.3,.14,.55,.45,.35,'#72835c',.91+i*.012);const clamp=v=>Math.max(0,Math.min(1,v));let queued=false;function draw(){queued=false;const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),w=rect.width,h=rect.height;if(w<1||h<1)return;if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const sticky=section.firstElementChild,range=Math.max(1,section.offsetHeight-sticky.offsetHeight),p=reduced?1:clamp((sticky.offsetTop+section.getBoundingClientRect().top-section.getBoundingClientRect().top)/range);const progress=(reduced||document.documentElement.classList.contains('sss-motion-off'))?1:clamp((parseFloat(getComputedStyle(sticky).top)||0)-section.getBoundingClientRect().top>0?((parseFloat(getComputedStyle(sticky).top)||0)-section.getBoundingClientRect().top)/range:0);const s=Math.min(w/20,h/12),ox=w*.46,oy=h*.56;const project=(x,y,z)=>[ox+(x-y-1.5)*s*.87,oy+(x+y-8)*s*.43-z*s];function poly(points,color){ctx.beginPath();points.forEach((v,i)=>{const q=project(...v);i?ctx.lineTo(...q):ctx.moveTo(...q)});ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#17191544';ctx.lineWidth=.65;ctx.stroke()}function shade(hex,k){const v=parseInt(hex.slice(1),16);return '#'+[v>>16,(v>>8)&255,v&255].map(a=>Math.min(255,Math.round(a*k)).toString(16).padStart(2,'0')).join('')}function box(b,z){const {x,y,w,d,h,color}=b;poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],shade(color,.83));poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],shade(color,.66));poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],color)}pieces.filter(b=>progress>=b.t).sort((a,b)=>(a.x+a.y+a.z*2)-(b.x+b.y+b.z*2)).forEach(b=>{const f=clamp((progress-b.t)/.035);ctx.globalAlpha=f;box(b,b.z+(1-f)*2.2);ctx.globalAlpha=1});document.getElementById('sss-film-progress').style.width=(progress*100)+'%';document.getElementById('sss-film-stage').textContent=progress<.13?'01 / THE FOUNDATION':progress<.66?'02 / BRICK BY BRICK':progress<.76?'03 / WINDOWS & DOORS':progress<.88?'04 / THE ROOF':'05 / YOUR DREAM HOME'}const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(draw)}};addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);schedule()})();

;(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.querySelectorAll('main h1').forEach(el=>el.classList.add('sss-cine-heading'));if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('main .section-head').forEach(el=>{if(el.closest('#sss-build-film'))return;const line=document.createElement('div');line.className='sss-cine-line';line.setAttribute('aria-hidden','true');el.after(line);observer.observe(line)})}if(!matchMedia('(pointer:fine)').matches)return;document.querySelectorAll('main .card,main .work-card').forEach(el=>{el.classList.add('sss-cine-card');el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=el.getBoundingClientRect();el.style.transform='perspective(1000px) rotateX('+((.5-(e.clientY-r.top)/r.height)*5)+'deg) rotateY('+(((e.clientX-r.left)/r.width-.5)*5)+'deg) translateY(-4px)'},{passive:true});el.addEventListener('pointerleave',()=>el.style.removeProperty('transform'))})})();

;(()=>{if(document.querySelector('.sss-studio-tools'))return;const bar=document.createElement('div');bar.className='sss-studio-progress';bar.setAttribute('aria-hidden','true');const tools=document.createElement('div');tools.className='sss-studio-tools';const motion=document.createElement('button');motion.type='button';const top=document.createElement('button');top.type='button';top.textContent='↑ Top';top.setAttribute('aria-label','Back to top');const root=document.documentElement;let off=matchMedia('(prefers-reduced-motion: reduce)').matches;try{off=off||localStorage.getItem('sss-motion-off')==='1'}catch{}function sync(){root.classList.toggle('sss-motion-off',off);motion.textContent=off?'Motion: off':'Motion: on';motion.setAttribute('aria-pressed',String(!off));window.dispatchEvent(new Event('resize'))}motion.addEventListener('click',()=>{off=!off;try{localStorage.setItem('sss-motion-off',off?'1':'0')}catch{}sync()});top.addEventListener('click',()=>window.scrollTo({top:0,behavior:off?'instant':'smooth'}));tools.append(motion,top);document.body.append(bar,tools);sync();let pending=false;function paint(){pending=false;const max=root.scrollHeight-innerHeight;bar.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'}addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(paint)}},{passive:true});addEventListener('resize',paint);paint();document.querySelectorAll('main .card,main .work-card').forEach(el=>el.addEventListener('pointermove',e=>{if(off)return;const r=el.getBoundingClientRect();el.style.setProperty('--spot-x',(e.clientX-r.left)/r.width*100+'%');el.style.setProperty('--spot-y',(e.clientY-r.top)/r.height*100+'%')},{passive:true}))})();

;(()=>{const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');if(reduce.matches)return;const tiles=[...document.querySelectorAll('.sss-editorial-tile')],steps=[...document.querySelectorAll('.sss-path-step')];if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){if(!root.classList.contains('sss-motion-off'))e.target.classList.add('sss-arrive');observer.unobserve(e.target)}}),{threshold:.12});[tiles,steps].forEach(group=>group.forEach((el,i)=>{el.style.setProperty('--sss-delay',Math.min(i,4)*100+'ms');observer.observe(el)}))}if(!tiles.length)return;let queued=false;function draw(){queued=false;const off=root.classList.contains('sss-motion-off');tiles.forEach(el=>{const r=el.getBoundingClientRect();if(off){el.style.removeProperty('--sss-drift');return}if(r.bottom<0||r.top>innerHeight)return;const drift=Math.max(-7,Math.min(7,(innerHeight/2-r.top-r.height/2)*.018));el.style.setProperty('--sss-drift',drift+'px')})}function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);schedule()})();
