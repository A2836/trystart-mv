const el = (selector) => document.querySelector(selector);
const {shots, chapters, assets} = window.library;
const modal = el('dialog');
const search = el('input');
const sourceBase = location.protocol === 'file:' ? '' : el('#repo').href + '/blob/main/';
el('#rights').href = sourceBase + 'RIGHTS.md';
let gallery = false;
let filter = '';
let results = [];
let index = 0;
const number = (id) => String(id).padStart(3, '0');
const label = (s) => s.id ? '#' + number(s.id) + '　' + s.chapter : s.category;

function create(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function present(i) {
  index = (i + results.length) % results.length;
  const s = results[index];
  el('#pic').src = el('#link').href = s.image;
  el('#pic').alt = el('#title').textContent = s.title;
  el('#note').textContent = s.note;
  el('#tag').textContent = label(s) + (s.id ? '　 /　' + s.tcIn + ' — ' + s.tcOut : '');
  el('#lyrics').textContent = s.lyrics ? '字幕　' + s.lyrics : '';
  const info = el('#info');
  info.textContent = s.id ? '起拍 ' + s.beatIn + '　·　' + s.beats + ' 拍　·　' +
    (s.frameOut - s.frameIn) + ' 帧　·　选帧 ' + s.poster + '　/　' : s.image;
  if (s.id) {
    const link = create('a', s.component + '.tsx ↗');
    link.href = sourceBase + 'pv/src/' + s.component + '.tsx';
    link.target = '_blank';
    link.rel = 'noopener';
    info.append(link);
  }
  el('#prev').disabled = el('#next').disabled = results.length < 2;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}

function update() {
  const q = search.value.trim().toLowerCase();
  results = (gallery ? assets : shots).filter(s => {
    if (filter && (s.chapter || s.category) !== filter) return false;
    if (s.id && /^#?\d+$/.test(q)) return Number(q.replace('#', '')) === s.id;
    const fields = [s.title, s.note, s.lyrics, s.key, s.chapter, s.category, s.tcIn, s.image, s.component];
    return fields.join(' ').toLowerCase().includes(q);
  });
  const grid = el('#grid');
  grid.classList.toggle('assets', gallery);
  grid.replaceChildren();
  el('#count').textContent = results.length + (gallery ? ' 件物料' : ' 镜');
  results.forEach((s, i) => {
    const card = create('button');
    const img = create('img');
    img.alt = '';
    img.loading = 'lazy';
    img.src = s.image;
    const line = create('div');
    line.append(create('small', s.id ? number(s.id) : s.category), create('strong', s.title));
    if (s.id) line.append(create('time', s.tcIn));
    card.append(img, line);
    card.onclick = () => present(i);
    grid.append(card);
  });
  if (!results.length) {
    const reset = create('button', '没有匹配的资料，清除筛选 ↺');
    reset.onclick = () => switchMode(gallery);
    grid.append(reset);
  }
}

function switchMode(useGallery) {
  gallery = useGallery;
  filter = search.value = '';
  search.placeholder = gallery ? '搜索原画名称、内容或路径' : '搜索镜号、歌词、场景或时间码';
  const filters = el('#filter');
  filters.replaceChildren();
  const values = gallery ? ['原画', '封面与过程'] : chapters;
  ['', ...values].forEach((name) => {
    const button = create('button', name || '全部');
    button.setAttribute('aria-pressed', String(!name));
    button.onclick = () => {
      filter = name;
      for (const item of filters.children) item.setAttribute('aria-pressed', String(item === button));
      update();
    };
    filters.append(button);
  });
  [...el('#mode').children].forEach((btn, i) => {
    btn.setAttribute('aria-pressed', String(Boolean(i) === gallery));
    btn.onclick = () => switchMode(Boolean(i));
  });
  update();
}

el('#close').onclick = () => modal.close();
el('#prev').onclick = () => present(index-1);
el('#next').onclick = () => present(index+1);
modal.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') present(index-1);
  if (e.key === 'ArrowRight') present(index+1);
});
modal.addEventListener('click', (e) => {
  if (e.target === modal && !modal.matches(':hover')) modal.close();
});
search.oninput = update;
switchMode(false);
