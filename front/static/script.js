function showToast(text, timeout = 2500){
  const root = document.getElementById('toast-root');
  if(!root) return alert(text);
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  root.appendChild(el);
  setTimeout(()=>{el.style.opacity='0';el.style.transform='translateY(-6px)';}, timeout-200);
  setTimeout(()=>{ if(root.contains(el)) root.removeChild(el); }, timeout);
}

// Handle actions from section buttons
function callAction(name){
  return fetch(`/api/action/${encodeURIComponent(name)}`).then(res => {
    if(!res.ok) throw new Error('network');
    return res.json();
  });
}

document.querySelectorAll('.section .action').forEach(btn => {
  btn.addEventListener('click', async (ev) => {
    const section = btn.closest('.section');
    const name = section.dataset.action;
    try{
      const json = await callAction(name);
      showToast(json.message);
    }catch(e){
      showToast('Ошибка связи с сервером');
    }
    // короткая нажатие-анимация
    btn.animate([{transform:'scale(1)'},{transform:'scale(.98)'},{transform:'scale(1)'}],{duration:160});
  });
});

// Dots navigation reflecting current section (only when `.section` slides exist)
const sections = Array.from(document.querySelectorAll('.section'));
const dotsRoot = document.getElementById('dots');
if(sections.length > 0 && dotsRoot){
  sections.forEach((s, i) => {
    const d = document.createElement('div'); d.className='dot'; if(i===0) d.classList.add('active'); dotsRoot.appendChild(d);
    d.addEventListener('click', ()=> s.scrollIntoView({behavior:'smooth'}));
  });

  const dots = Array.from(dotsRoot.children);
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        const idx = sections.indexOf(en.target);
        dots.forEach(dd=>dd.classList.remove('active'));
        if(dots[idx]) dots[idx].classList.add('active');
      }
    });
  },{root:document.getElementById('sections') || null,threshold:0.6});
  sections.forEach(s=>observer.observe(s));
}

// keyboard navigation (arrow keys)
document.addEventListener('keydown', (e)=>{
  if(sections.length === 0) return; // no horizontal sections in single-screen mode
  const root = document.getElementById('sections') || document.getElementById('main-screen');
  if(!root) return;
  const rootRect = root.getBoundingClientRect();
  const centerX = rootRect.left + rootRect.width/2;
  const activeIndex = sections.reduce((bestIdx, s, i)=>{
    const r = s.getBoundingClientRect();
    const center = r.left + r.width/2;
    const dist = Math.abs(center - centerX);
    return (bestIdx === -1 || dist < Math.abs((sections[bestIdx].getBoundingClientRect().left + sections[bestIdx].getBoundingClientRect().width/2) - centerX)) ? i : bestIdx;
  }, -1);

  if(e.key === 'ArrowRight' || e.key === 'PageDown'){
    const next = sections[Math.min(sections.length-1, Math.max(0, activeIndex+1))]; if(next) next.scrollIntoView({behavior:'smooth', inline:'center'});
  } else if(e.key === 'ArrowLeft' || e.key === 'PageUp'){
    const prev = sections[Math.max(0, activeIndex-1)]; if(prev) prev.scrollIntoView({behavior:'smooth', inline:'center'});
  }
});

// large blocks handlers
document.querySelectorAll('.big-block').forEach(btn => {
  btn.addEventListener('click', async () => {
    const name = btn.dataset.action;
    try{
      const json = await callAction(name);
      showToast(json.message);
    }catch(e){
      showToast('Ошибка связи с сервером');
    }
    btn.animate([{transform:'scale(1)'},{transform:'scale(.98)'},{transform:'scale(1)'}],{duration:160});
  });
});

// Pagination for .page elements (3 pages of 2 buttons)
const pages = Array.from(document.querySelectorAll('.page'));
const pagerLeft = document.getElementById('pager-left');
const pagerRight = document.getElementById('pager-right');
const dotsContainer = document.getElementById('dots');
let currentPage = 0;

function renderPages(){
  pages.forEach((p,i)=>{
    p.classList.toggle('active', i === currentPage);
  });
  // update dots
  if(dotsContainer){
    dotsContainer.innerHTML = '';
    pages.forEach((_,i)=>{
      const d = document.createElement('div'); d.className='dot'; if(i===currentPage) d.classList.add('active'); dotsContainer.appendChild(d);
      d.addEventListener('click', ()=>{
        currentPage = i; renderPages();
      });
    });
  }
}

if(pagerLeft){pagerLeft.addEventListener('click', ()=>{ currentPage = Math.max(0,currentPage-1); renderPages(); });}
if(pagerRight){pagerRight.addEventListener('click', ()=>{ currentPage = Math.min(pages.length-1,currentPage+1); renderPages(); });}

// keyboard nav for pages
document.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowRight'){
    currentPage = Math.min(pages.length-1,currentPage+1); renderPages();
  } else if(e.key === 'ArrowLeft'){
    currentPage = Math.max(0,currentPage-1); renderPages();
  }
});

if(pages.length>0) renderPages();

// Swipe / trackpad support for pages
const mainScreen = document.getElementById('main-screen');
function nextPage(){ if(pages.length===0) return; currentPage = Math.min(pages.length-1, currentPage+1); renderPages(); }
function prevPage(){ if(pages.length===0) return; currentPage = Math.max(0, currentPage-1); renderPages(); }

if(mainScreen){
  let startX = 0, startY = 0, isDown = false;
  mainScreen.addEventListener('pointerdown', (e)=>{
    startX = e.clientX; startY = e.clientY; isDown = true;
  });
  mainScreen.addEventListener('pointermove', (e)=>{
    // no-op for now (could implement drag preview)
  });
  function handlePointerUp(e){
    if(!isDown) return; isDown = false;
    const dx = e.clientX - startX; const dy = e.clientY - startY;
    if(Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy)){
      if(dx < 0) nextPage(); else prevPage();
    }
  }
  mainScreen.addEventListener('pointerup', handlePointerUp);
  mainScreen.addEventListener('pointercancel', ()=>{ isDown = false; });

  // wheel horizontal swipes from touchpad
  let wheelCooldown = false;
  mainScreen.addEventListener('wheel', (e)=>{
    if(wheelCooldown) return;
    const ax = Math.abs(e.deltaX), ay = Math.abs(e.deltaY);
    if(ax > 30 && ax > ay){
      wheelCooldown = true;
      setTimeout(()=> wheelCooldown = false, 350);
      if(e.deltaX > 0) nextPage(); else prevPage();
    }
  }, {passive: true});
}
