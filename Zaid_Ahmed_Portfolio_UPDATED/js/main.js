/* ---------- helpers ---------- */
const lerp=(a,b,t)=>a+(b-a)*t;
const clamp=(v,a,b)=>Math.min(Math.max(v,a),b);
const smooth=(a,b,t)=>{ const x=clamp((t-a)/(b-a),0,1); return x*x*(3-2*x); };
const isTouch = window.matchMedia('(hover:none)').matches;

function parseYouTubeId(url){
  if(!url) return null;
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : null;
}
function parseVimeoId(url){
  if(!url) return null;
  const m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return m ? m[1] : null;
}
function videoType(url){
  if(parseYouTubeId(url)) return 'youtube';
  if(parseVimeoId(url)) return 'vimeo';
  return null;
}
function videoEmbed(url, autoplay=true){
  const yt=parseYouTubeId(url), vm=parseVimeoId(url);
  if(yt) return `https://www.youtube.com/embed/${yt}?autoplay=${autoplay?1:0}&mute=1&loop=1&playlist=${yt}&controls=0&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3&fs=0&enablejsapi=1`;
  if(vm) return `https://player.vimeo.com/video/${vm}?autoplay=${autoplay?1:0}&muted=1&loop=1&autopause=0&background=1&title=0&byline=0&portrait=0&playsinline=1&dnt=1`;
  return null;
}
function makeThumb(video){
  const id = parseYouTubeId(video.url);
  if(id) return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
  return null;
}
function playerMarkup(url){
  const src=videoEmbed(url,true);
  if(!src) return `<div class="pending-frame"><span>Video source unavailable</span></div>`;
  return `<iframe src="${src}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" loading="lazy" title="" tabindex="-1"></iframe>`;
}

/* ---------- loader ---------- */
window.addEventListener('load', ()=>{
  setTimeout(()=>document.getElementById('loader')?.classList.add('done'), 900);
});

/* ---------- nav reveal + active chapter ---------- */
const navEl = document.querySelector('nav');
const introEl = document.getElementById('top');
if(navEl && introEl) new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ navEl.classList.toggle('visible', !en.isIntersecting); });
}, {threshold:.3}).observe(introEl);

const chapterLinks = document.querySelectorAll('.chapters a');
['about','work','concepts','process','contact'].forEach(id=>{
  const el = document.getElementById(id);
  if(el) new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting) chapterLinks.forEach(a=>a.classList.toggle('active', a.dataset.target===id));
    });
  }, {threshold:.3}).observe(el);
});

/* ---------- intro mark parallax ---------- */
const introMark = document.querySelector('.intro-mark-wrap');
if(introMark && !isTouch && introEl){
  introEl.addEventListener('mousemove', (e)=>{
    const r = introEl.getBoundingClientRect();
    const px = (e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
    introMark.style.transform = `translate(${px*16}px, ${py*16}px)`;
  });
  introEl.addEventListener('mouseleave', ()=> introMark.style.transform='translate(0,0)');
}

/* ---------- SCREEN 02 — Fragments / About scroll-linked assembly ---------- */
const fragmentsSection = document.getElementById('fragScrollZone');
const fragName = document.querySelector('.frag-name');
const fragImgs = Array.from(document.querySelectorAll('.frag-img'));
const revealAt = fragImgs.map((_,i)=> 0.03 + i*0.032);
function updateFragments(){
  if(!fragmentsSection || window.innerWidth <= 760) return;
  const rect = fragmentsSection.getBoundingClientRect();
  const stickyH = window.innerHeight;
  const total = rect.height - stickyH;
  let p = total>0 ? (-rect.top)/total : 0;
  p = clamp(p,0,1);
  fragImgs.forEach((img,i)=>{
    img.classList.toggle('in', p > revealAt[i]);
    const depth = parseFloat(img.dataset.depth) || .3;
    const drift = lerp(0, -70, smooth(.5,.95,p)) * depth;
    img.style.transform = p>revealAt[i] ? `scale(${lerp(1,1.04,smooth(.5,.95,p))}) translateY(${drift}px)` : '';
  });
  const nameIn = smooth(.22,.42,p), fadeOut = smooth(.65,.95,p);
  if(fragName){ fragName.style.opacity = clamp(nameIn - fadeOut,0,1); fragName.style.filter=`blur(${lerp(6,0,nameIn)}px)`; }
  const stickyWrap=document.getElementById('fragmentsSticky');
  if(stickyWrap) stickyWrap.style.opacity=clamp(1-smooth(.9,1,p),0,1);
}
let fragTicking=false;
window.addEventListener('scroll',()=>{ if(!fragTicking){requestAnimationFrame(()=>{updateFragments();fragTicking=false;});fragTicking=true;} });
window.addEventListener('resize',updateFragments); updateFragments();

/* ---------- fade-up reveals ---------- */
const fadeIO = new IntersectionObserver((entries)=>{ entries.forEach(en=>{ if(en.isIntersecting){en.target.classList.add('in');fadeIO.unobserve(en.target);} }); }, {threshold:.15});
document.querySelectorAll('.fade').forEach(el=>fadeIO.observe(el));

/* ============================================================
   WORK — render featured projects, filtering, campaign modal
   ============================================================ */
const scenesEl=document.getElementById('scenes');
const viewAllBtn=document.getElementById('viewAllBtn');
let currentCat='all', showingAll=false;
function projectMatchesCat(project,cat){
  if(cat==='all') return true;
  if(project.category===cat) return true;
  return project.videos.some(v=>v.tags && v.tags.includes(cat));
}

function sceneMarkup(project,index){
  const n=String(index+1).padStart(2,'0'), first=project.videos[0], isCampaign=project.videos.length>1;
  const thumb=makeThumb(first), type=videoType(first.url);
  const roleTag=first.role ? first.role : (isCampaign ? `${project.videos.length} Films` : '');
  const catLabel=({automotive:'Automotive',fashion:'Fashion & Lifestyle',tech:'Tech',product:'Product',cgvfx:'CG / VFX',music:'Music & Culture'})[project.category] || project.category;
  const cursorLabel=isCampaign?'enter':(type?'mute':'');
  return `
    <div class="veil"><div class="veil-top"></div><div class="veil-bottom"></div><div class="veil-line"></div></div>
    <div class="scene-meta"><span class="scene-index">${n}</span><span class="scene-name">${project.name}</span><span class="scene-tags">${catLabel}${roleTag?' — '+roleTag:''}${isCampaign?' · '+project.videos.length+' Films':''}</span></div>
    <div class="scene-visual" data-cursor="${cursorLabel}" data-campaign="${isCampaign}" data-video-url="${first.url||''}" tabindex="0" role="button" aria-label="${isCampaign?'Explore '+project.name:'Play '+project.name}">
      ${thumb ? `<img src="${thumb}" loading="lazy" alt="">` : (type ? `<div class="video-placeholder"></div>` : `<div class="pending-frame"><span>Video source unavailable</span></div>`)}
      ${!isCampaign && first.role ? `<div class="scene-notes"><div>Role<span>${first.role}</span></div><div>Category<span>${catLabel}</span></div></div>`:''}
      ${!isCampaign && type ? `<div class="mute-badge">🔇</div>`:''}
    </div>`;
}

function forcePlay(frame, url){
  if(!frame) return;
  const play = () => {
    try {
      if(parseYouTubeId(url)) {
        frame.contentWindow?.postMessage(JSON.stringify({event:'command',func:'mute',args:[]}), '*');
        frame.contentWindow?.postMessage(JSON.stringify({event:'command',func:'playVideo',args:[]}), '*');
      } else if(parseVimeoId(url)) {
        frame.contentWindow?.postMessage({method:'setVolume',value:0}, '*');
        frame.contentWindow?.postMessage({method:'play'}, '*');
      }
    } catch(e) {}
  };
  frame.addEventListener('load', play, {once:true});
  setTimeout(play, 250);
  setTimeout(play, 1000);
}

const playerIO=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    const el=en.target, url=el.dataset.videoUrl;
    if(!url) return;
    if(en.isIntersecting){
      if(!el.querySelector('iframe')){
        el.querySelector('img, .video-placeholder')?.remove();
        el.insertAdjacentHTML('afterbegin',playerMarkup(url));
      }
      forcePlay(el.querySelector('iframe'), url);
    } else {
      const frame=el.querySelector('iframe');
      if(frame) frame.remove();
      if(!el.querySelector('img') && parseYouTubeId(url)) el.insertAdjacentHTML('afterbegin',`<img src="${makeThumb({url})}" loading="lazy" alt="">`);
      else if(!el.querySelector('img') && videoType(url)) el.insertAdjacentHTML('afterbegin','<div class="video-placeholder"></div>');
    }
  });
},{threshold:.2,rootMargin:'0px 0px 300px 0px'});

function renderWork(){
  if(!scenesEl) return;
  scenesEl.innerHTML='';
  const list=PROJECTS.filter(p=>projectMatchesCat(p,currentCat));
  // The homepage stays intentionally edited. Category clicks reveal the
  // curated cut for that category; the full catalogue lives in Archive.
  let toShow;
  if(currentCat==='all') toShow=list.filter(p=>p.featured);
  else toShow=list.filter(p=>p.curated || p.featured);
  toShow.forEach((project,i)=>{
    const scene=document.createElement('div');
    scene.className='scene';
    scene.innerHTML=sceneMarkup(project,i);
    scenesEl.appendChild(scene);
    new IntersectionObserver((entries,obs)=>{
      entries.forEach(en=>{if(en.isIntersecting){scene.classList.add('played');obs.unobserve(scene);}});
    },{threshold:.25}).observe(scene);
    const visual=scene.querySelector('.scene-visual');
    if(visual.dataset.videoUrl){
      playerIO.observe(visual);
      if(visual.dataset.campaign==='true'){
        visual.addEventListener('click',()=>openProject(project));
        visual.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();openProject(project);}});
      } else {
        visual.addEventListener('click',()=>toggleMute(visual));
        visual.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();toggleMute(visual);}});
      }
    }
  });
  const hasArchive=list.length>toShow.length || currentCat==='all';
  viewAllBtn?.classList.toggle('hidden',!hasArchive);
  if(viewAllBtn) viewAllBtn.textContent='Open Archive';
}

function toggleMute(visual){
  const frame=visual.querySelector('iframe'); if(!frame) return;
  const src=frame.src;
  if(parseYouTubeId(visual.dataset.videoUrl)){
    const muted=src.includes('mute=1'); frame.src=src.replace(muted?'mute=1':'mute=0',muted?'mute=0':'mute=1');
  } else if(parseVimeoId(visual.dataset.videoUrl)){
    const muted=src.includes('muted=1'); frame.src=src.replace(muted?'muted=1':'muted=0',muted?'muted=0':'muted=1');
  }
  const badge=visual.querySelector('.mute-badge'); if(badge) badge.textContent=badge.textContent==='🔇'?'🔊':'🔇';
}
viewAllBtn?.addEventListener('click',()=>document.getElementById('archive')?.scrollIntoView({behavior:'smooth'}));
const catChips=document.querySelectorAll('.cat-chip');
catChips.forEach(chip=>chip.addEventListener('click',()=>{catChips.forEach(c=>c.classList.remove('active'));chip.classList.add('active');currentCat=chip.dataset.cat;showingAll=false;renderWork();}));

/* ---------- project / campaign modal ---------- */
const modal = document.getElementById('campaignModal');
const modalTitle = document.getElementById('campaignModalTitle');
const modalStage = document.getElementById('campaignModalStage');
const modalList = document.getElementById('campaignModalList');
const modalClose = document.querySelector('.campaign-modal-close');

function stageMarkup(video){
  const src=videoEmbed(video.url,true);
  if(src) return `<iframe src="${src}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" loading="eager" title=""></iframe>`;
  return `<div class="pending-frame pending-frame--large"><span>Video source unavailable</span></div>`;
}

function openProject(project){
  modalTitle.textContent = project.name;
  modalList.innerHTML = '';
  project.videos.forEach((v,i)=>{
    const item = document.createElement('button');
    item.className = 'campaign-item' + (i===0 ? ' active' : '');
    item.innerHTML = `<span class="campaign-item-index">${String(i+1).padStart(2,'0')}</span><span>${v.title || project.name}</span>${v.role ? `<span class="campaign-item-role">${v.role}</span>` : ''}`;
    item.addEventListener('click', ()=>{
      modalList.querySelectorAll('.campaign-item').forEach(el=>el.classList.remove('active'));
      item.classList.add('active');
      modalStage.innerHTML = stageMarkup(v);
    });
    modalList.appendChild(item);
  });
  modalStage.innerHTML = stageMarkup(project.videos[0]);
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeProject(){
  modal.classList.remove('open');
  modalStage.innerHTML = '';
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeProject);
modal.addEventListener('click', (e)=>{ if(e.target === modal) closeProject(); });
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape' && modal.classList.contains('open')) closeProject(); });

/* ============================================================
   ARCHIVE INDEX + SEARCH
   ============================================================ */
const archiveGrid=document.getElementById('archiveGrid');
const searchOverlay=document.getElementById('searchOverlay');
const searchInput=document.getElementById('workSearch');
const searchResults=document.getElementById('searchResults');
const searchTrigger=document.getElementById('searchTrigger');
const archiveSearchBtn=document.getElementById('archiveSearchBtn');
const searchClose=document.getElementById('searchClose');

function catLabelFor(project){
  return ({automotive:'Automotive',fashion:'Fashion & Lifestyle',tech:'Tech',product:'Product',cgvfx:'CG / VFX',music:'Music & Culture'})[project.category] || project.category;
}
function searchableText(project){
  return [project.name,project.subtitle,project.category,...project.videos.map(v=>v.title||''),...project.videos.map(v=>v.role||'')].join(' ').toLowerCase();
}
function archiveCard(project,index){
  const campaign=project.videos.length>1;
  return `<button class="archive-card" data-project-index="${PROJECTS.indexOf(project)}" data-cursor="enter">
    <span class="archive-card-no">${String(index+1).padStart(2,'0')}</span>
    <span class="archive-card-main"><strong>${project.name}</strong><small>${catLabelFor(project)}${project.subtitle?' · '+project.subtitle:''}</small></span>
    <span class="archive-card-arrow">${campaign?project.videos.length+' films':'↗'}</span>
  </button>`;
}
function renderArchive(){
  // Intentionally no long catalogue list on the page.
  // The full archive remains available through the elegant search overlay.
  if(archiveGrid) archiveGrid.innerHTML='';
}
function openSearch(){
  if(!searchOverlay) return;
  searchOverlay.classList.add('open');
  searchOverlay.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  setTimeout(()=>searchInput?.focus(),120);
  renderSearch('');
}
function closeSearch(){
  if(!searchOverlay) return;
  searchOverlay.classList.remove('open');
  searchOverlay.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
function renderSearch(query){
  if(!searchResults) return;
  const q=(query||'').trim().toLowerCase();
  const results=PROJECTS.filter(p=>!q || searchableText(p).includes(q));
  if(!q){
    searchResults.innerHTML=`<div class="search-hint">Search the archive by brand, film, category or role.</div>`;
    return;
  }
  if(!results.length){
    searchResults.innerHTML=`<div class="search-empty">Nothing found for <strong>${query.replace(/[&<>]/g,'')}</strong>.</div>`;
    return;
  }
  searchResults.innerHTML=results.slice(0,12).map((p,i)=>`<button class="search-result" data-project-index="${PROJECTS.indexOf(p)}"><span>${String(i+1).padStart(2,'0')}</span><strong>${p.name}</strong><small>${catLabelFor(p)}</small><em>↗</em></button>`).join('');
  searchResults.querySelectorAll('.search-result').forEach(btn=>btn.addEventListener('click',()=>{
    const project=PROJECTS[Number(btn.dataset.projectIndex)];
    closeSearch();
    setTimeout(()=>openProject(project),180);
  }));
}
searchTrigger?.addEventListener('click',openSearch);
archiveSearchBtn?.addEventListener('click',openSearch);
searchClose?.addEventListener('click',closeSearch);
searchOverlay?.addEventListener('click',e=>{if(e.target===searchOverlay) closeSearch();});
searchInput?.addEventListener('input',e=>renderSearch(e.target.value));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && searchOverlay?.classList.contains('open')) closeSearch();
  if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}
});
renderArchive();

renderWork();

/* ============================================================
   CONCEPTS & PITCHES — treatment grid (external links only)
   ============================================================ */
const treatmentGrid = document.getElementById('treatmentGrid');
if(treatmentGrid){
  TREATMENTS.forEach((t,i)=>{
    const card = document.createElement('a');
    card.className = 'treatment-card';
    card.href = t.url;
    card.target = '_blank';
    card.rel = 'noopener';
    card.setAttribute('data-cursor','enter');
    card.innerHTML = `
      <span class="treatment-num">T${String(i+1).padStart(2,'0')}</span>
      <span class="treatment-label">Treatment</span>
      <span class="treatment-view">View →</span>
    `;
    treatmentGrid.appendChild(card);
  });
}

/* ---------- custom cursor — ZA monogram only ---------- */
const cmark = document.getElementById('cursorMark');
if(!isTouch && cmark){
  let mx=0,my=0,rx=0,ry=0;
  window.addEventListener('mousemove', e=>{
    mx=e.clientX; my=e.clientY;
    cmark.style.opacity=1;
  });
  function loop(){
    rx += (mx-rx)*0.22; ry += (my-ry)*0.22;
    cmark.style.left=rx+'px'; cmark.style.top=ry+'px';
    requestAnimationFrame(loop);
  }
  loop();

  document.addEventListener('mouseover', (e)=>{
    const el = e.target.closest('a, .scene-visual, .treatment-card, .campaign-item, button');
    if(el) cmark.classList.add('hover');
  });
  document.addEventListener('mouseout', (e)=>{
    const el = e.target.closest('a, .scene-visual, .treatment-card, .campaign-item, button');
    if(el) cmark.classList.remove('hover');
  });
}
