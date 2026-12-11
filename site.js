(()=>{const nav=document.querySelector('.site-nav'),menu=document.querySelector('.menu-toggle');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));const glow=document.querySelector('.cursor-glow'),orb=document.querySelector('.cursor-orb');let x=0,y=0,tx=0,ty=0;window.addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(glow){glow.style.left=x+'px';glow.style.top=y+'px'}});function follow(){tx+=(x-tx)*.22;ty+=(y-ty)*.22;if(orb){orb.style.left=tx+'px';orb.style.top=ty+'px'}requestAnimationFrame(follow)}if(matchMedia('(pointer:fine)').matches)follow();document.querySelectorAll('a,button,input,select,textarea').forEach(el=>{el.addEventListener('mouseenter',()=>orb?.classList.add('is-hover'));el.addEventListener('mouseleave',()=>orb?.classList.remove('is-hover'))});const header=document.querySelector('.site-header');window.addEventListener('scroll',()=>header?.classList.toggle('scrolled',scrollY>12),{passive:true});const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));document.querySelectorAll('[data-enquiry]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=['Hello SSS CONSTRUCTIONS','Name: '+(d.get('name')||''),'Phone: '+(d.get('phone')||''),'Email: '+(d.get('email')||''),'Service: '+(d.get('service')||''),'Details: '+(d.get('message')||'')].join('\n');window.open('https://wa.me/919600830100?text='+encodeURIComponent(msg),'_blank','noopener');const status=form.querySelector('[data-status]');if(status)status.textContent='Your enquiry is ready in WhatsApp. Please review and press Send.'}));const calc=document.querySelector('#cost-estimator');calc?.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(calc),payload={project:d.get('project'),area:Number(d.get('area')),floors:Number(d.get('floors')),rate:Number(d.get('rate')),contingency:Number(d.get('contingency')),location:String(d.get('location')||''),finish:String(d.get('finish')||'')};if(!(payload.area>=100&&payload.rate>=100&&payload.floors>=1&&payload.contingency>=0&&payload.contingency<=50))return;const out=document.querySelector('#estimate-result'),strong=out.querySelector('strong'),formula=out.querySelector('[data-formula]');strong.textContent='Calculating…';out.classList.add('show');try{const r=await fetch('/api/estimate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await r.json();if(!r.ok)throw new Error(data.error||'Could not calculate');strong.textContent=data.range;formula.textContent=data.formula+(data.aiNote?' AI planning note: '+data.aiNote:'')+(data.aiEnabled?'':' AI narrative is offline; the transparent calculation above still works.');out.dataset.estimate=JSON.stringify(payload)}catch(err){const total=payload.area*payload.floors*payload.rate,fmt=n=>'₹'+Math.round(n).toLocaleString('en-IN');strong.textContent=fmt(total*(1-payload.contingency/100))+' – '+fmt(total*(1+payload.contingency/100));formula.textContent='Calculation: '+payload.area.toLocaleString('en-IN')+' sq.ft × '+payload.floors+' floor(s) × ₹'+payload.rate.toLocaleString('en-IN')+'/sq.ft, with ±'+payload.contingency+'% allowance. Planning estimate only; no verified rate card used.';out.dataset.estimate=JSON.stringify(payload)}});document.querySelector('[data-estimate-whatsapp]')?.addEventListener('click',()=>{const text=document.querySelector('#estimate-result [data-formula]')?.textContent||'I would like a construction estimate.';window.open('https://wa.me/919600830100?text='+encodeURIComponent('Hello SSS CONSTRUCTIONS. Please review my preliminary estimate. '+text),'_blank','noopener')});})();
;(()=>{if(document.querySelector('.ai-launcher'))return;const launch=document.createElement('button');launch.className='ai-launcher';launch.innerHTML='<span></span> ASK SSS AI';launch.setAttribute('aria-label','Open SSS AI assistant');const panel=document.createElement('section');panel.className='ai-panel';panel.innerHTML='<div class="ai-head"><div><strong>SSS AI / PROJECT ASSISTANT</strong><small>Architecture · planning · construction</small></div><button class="ai-close" aria-label="Close chat">×</button></div><div class="ai-messages"><div class="ai-msg">Hey! I’m SSS AI. Ask me about building plans, construction services or getting started with your project.</div></div><form class="ai-form"><input name="message" placeholder="Ask about your project…" maxlength="1200" required><button type="submit">SEND</button></form>';document.body.append(launch,panel);launch.addEventListener('click',()=>panel.classList.toggle('open'));panel.querySelector('.ai-close').addEventListener('click',()=>panel.classList.remove('open'));const form=panel.querySelector('form'),messages=panel.querySelector('.ai-messages'),history=[];form.addEventListener('submit',async e=>{e.preventDefault();const input=form.elements.message,value=input.value.trim();if(!value||form.dataset.busy)return;form.dataset.busy='1';form.querySelector('button').disabled=true;input.value='';const add=(text,who='')=>{const el=document.createElement('div');el.className='ai-msg '+who;el.textContent=text;messages.append(el);messages.scrollTop=messages.scrollHeight;return el};add(value,'user');history.push({role:'user',content:value});const pending=add('Thinking…');try{const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-8)})});const data=await response.json();if(!response.ok)throw new Error(data.error||'AI temporarily unavailable');pending.textContent=data.reply||'Please try again.';history.push({role:'assistant',content:pending.textContent})}catch(err){pending.textContent=err.message.includes('not configured')?'SSS AI is being connected. Please call +91 96008 30100 for now.':'I’m temporarily unavailable. Please call +91 96008 30100 or use the contact page.'}finally{delete form.dataset.busy;form.querySelector('button').disabled=false}})})();

;(()=>{const bar=document.querySelector('.page-progress');let ticking=false;const paint=()=>{if(!bar)return;const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%';ticking=false};addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(paint);ticking=true}},{passive:true});paint();const cards=[...document.querySelectorAll('[data-lightbox]')],box=document.querySelector('.lightbox'),photo=box?.querySelector('img'),index=box?.querySelector('.lightbox-index');let active=0;const show=n=>{if(!cards.length||!box)return;active=(n+cards.length)%cards.length;const a=cards[active];photo.src=a.href;photo.alt=a.querySelector('img')?.alt||'SSS Constructions project';index.textContent=String(active+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'};const close=()=>{box?.classList.remove('open');box?.setAttribute('aria-hidden','true');document.body.style.overflow=''};cards.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();show(i)}));box?.querySelector('.lightbox-close')?.addEventListener('click',close);box?.querySelector('.lightbox-prev')?.addEventListener('click',()=>show(active-1));box?.querySelector('.lightbox-next')?.addEventListener('click',()=>show(active+1));box?.addEventListener('click',e=>{if(e.target===box)close()});addEventListener('keydown',e=>{if(!box?.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(active-1);if(e.key==='ArrowRight')show(active+1)});if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&document.startViewTransition){document.querySelectorAll('a[href]').forEach(a=>{const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname===location.pathname||a.target||a.hasAttribute('download'))return;a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();document.startViewTransition(()=>location.href=u.href)})})}})();
;(()=>{const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;document.querySelectorAll('.work-card img').forEach(img=>{img.addEventListener('error',()=>{const card=img.closest('.work-card');card?.classList.add('image-missing');img.remove()},{once:true});if(img.complete&&img.naturalWidth===0){img.dispatchEvent(new Event('error'))}});if(!reduce){document.querySelectorAll('main section,main .card,main .split,main .form-card,main .section-head').forEach((el,i)=>{if(el.classList.contains('reveal'))return;el.classList.add('reveal');el.style.transitionDelay=Math.min((i%5)*55,220)+'ms'});const nodes=document.querySelectorAll('.reveal');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -30px 0px'});nodes.forEach(el=>observer.observe(el))}})();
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
      element.closest("header, nav, footer") ||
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
