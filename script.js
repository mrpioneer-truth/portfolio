// 이미지 확대 · 유튜브 재생 창
const box = document.getElementById('box');
const stage = box.querySelector('.stage');
const cap = box.querySelector('.cap');
let set = [], at = 0;

function show(i) {
  at = (i + set.length) % set.length;
  const shot = set[at], img = shot.querySelector('img'), id = shot.dataset.yt;
  stage.replaceChildren();
  if (id) {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.title = img.alt;
    f.classList.toggle('v', 'vert' in shot.dataset);
    stage.append(f);
    const a = document.createElement('a');
    a.href = `https://youtu.be/${id}`; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'YouTube에서 보기';
    cap.replaceChildren(img.alt + '  ', a);
  } else {
    const big = new Image(); big.src = img.currentSrc || img.src; big.alt = img.alt;
    big.style.maxWidth = `min(100%, ${img.naturalWidth * 1.7}px)`; // 원본보다 너무 커져 뭉개지지 않게
    stage.append(big);
    cap.textContent = img.alt;
  }
}
document.querySelectorAll('.shot').forEach(s => s.addEventListener('click', () => {
  set = [...s.closest('section').querySelectorAll('.shot')];
  show(set.indexOf(s));
  box.showModal();
  box.querySelector('[data-a=close]').focus(); // 플레이어가 아닌 닫기 버튼에 포커스 → Esc로 닫힘
}));
box.addEventListener('close', () => stage.replaceChildren());
box.addEventListener('click', e => {
  const a = e.target.dataset?.a;
  if (a === 'prev') show(at - 1);
  else if (a === 'next') show(at + 1);
  else if (a === 'close' || e.target === box || e.target === stage) box.close();
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
});

// 현재 섹션 표시
const tabs = new Map([...document.querySelectorAll('.bar div a')].map(a => [a.hash.slice(1), a]));
const row = document.querySelector('.bar div');
const io = new IntersectionObserver(es => es.forEach(e => {
  const a = tabs.get(e.target.id);
  a.classList.toggle('on', e.isIntersecting);
  if (e.isIntersecting) row.scrollTo({ left: a.offsetLeft - row.offsetLeft - 18, behavior: 'smooth' });
}), { rootMargin: '-45% 0px -54% 0px' });
tabs.forEach((_, id) => io.observe(document.getElementById(id)));
