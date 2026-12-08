// ============================================================
// 이 파일은 위에서부터 읽으세요.
// 1~4: 메뉴, 필터, 팝업처럼 비교적 쉬운 부분
// 5: Three.js로 3D 화면을 만드는 고급 부분
// 라이브러리 자체는 assets/three에 있으므로 수정하지 않습니다.
// ============================================================
// Three.js는 startGallery() 안에서, 홈에 있을 때만 불러옵니다.

// 1. HTML에서 필요한 요소를 찾습니다.
// 없는 요소는 null입니다. 페이지 전용 기능은 해당 요소가 있을 때만 연결합니다.
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#main-nav");
const projectGrid = document.querySelector("#project-grid");
const cards = [...document.querySelectorAll(".project-card")];
const projectDialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const imageDialog = document.querySelector("#image-dialog");
const largeImage = document.querySelector("#large-image");
let currentProject = 0;

// 2. 모바일 메뉴: 클래스를 붙이면 CSS가 메뉴를 보여 줍니다.
function closeMenu() {
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "• MENU";
}
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "× CLOSE" : "• MENU";
});
document.querySelectorAll(".site-header a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("click", event => {
  if (!event.target.closest(".site-header")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    closeMenu();
    menuButton.focus();
  }
});

// 3. 필터: 선택한 분류가 없는 작품은 hidden으로 숨깁니다.
const filterButtons = document.querySelectorAll("[data-filter]");
const params = new URLSearchParams(location.search);
const industryFilter = document.querySelector('#industry-filter');
const workSearch = document.querySelector('#work-search');
let activeCategory = [...filterButtons].some(b=>b.dataset.filter===params.get('category')) ? params.get('category') : 'All';
function applyFilters() {
  if (!projectGrid) return;
  const industry = industryFilter.value;
  const query = workSearch.value.trim().toLowerCase();
  let count = 0;
  for (const card of cards) {
    const match = (activeCategory==='All'||card.dataset.categories.split('|').includes(activeCategory)) && (industry==='All'||card.dataset.industry===industry) && `${card.querySelector('.project-title').textContent} ${card.dataset.categories} ${card.dataset.industry} ${card.dataset.summary}`.toLowerCase().includes(query);
    card.hidden = !match; if(match) count++;
  }
  filterButtons.forEach(b=>{ const active=b.dataset.filter===activeCategory; b.classList.toggle('is-active',active); b.setAttribute('aria-pressed',String(active)); });
  document.querySelector('#filter-toggle').textContent = `Filter · ${activeCategory} (${count})`;
  document.querySelector('#filter-result').textContent=`${count} / ${cards.length} projects`;
  document.querySelector('#no-projects').hidden=count!==0;
}
if(projectGrid){
  const dock=document.querySelector('.filter-dock'), panel=document.querySelector('#filters'), toggle=document.querySelector('#filter-toggle');
  function setFilterOpen(open,focus=false){panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));if(focus)(open?document.querySelector('#filter-close'):toggle).focus({preventScroll:true});}
  toggle.addEventListener('click',()=>setFilterOpen(panel.hidden,true));
  document.querySelector('#filter-close').addEventListener('click',()=>setFilterOpen(false,true));
  filterButtons.forEach(b=>b.addEventListener('click',()=>setFilterOpen(false,true)));
  document.addEventListener('pointerdown',e=>{if(!dock.contains(e.target))setFilterOpen(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)setFilterOpen(false,true);});
  if([...industryFilter.options].some(o=>o.value===params.get('industry'))) industryFilter.value=params.get('industry');
  filterButtons.forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.filter;applyFilters();}));
  industryFilter.addEventListener('change',applyFilters); workSearch.addEventListener('input',applyFilters);
  document.querySelector('#reset-filters').addEventListener('click',()=>{activeCategory='All';industryFilter.value='All';workSearch.value='';applyFilters();});
  applyFilters();
}

// Grid / List도 HTML을 다시 만들지 않고 CSS 클래스만 바꿉니다.
const viewButtons = document.querySelectorAll("[data-view]");
viewButtons.forEach(button => {
  button.addEventListener("click", () => {
    projectGrid.classList.toggle("list-view", button.dataset.view === "list");
    viewButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  });
});

// 4. 상세 창: 작품 article 안의 template을 복사합니다.
// template은 HTML에 내용을 보관해 두는 상자입니다.
function openProject(card) {
  currentProject = cards.indexOf(card);
  document.querySelector("#dialog-title").textContent = card.querySelector(".project-title").textContent;
  document.querySelector("#dialog-category").textContent = card.dataset.categories.replaceAll("|", " / ");
  const content = card.querySelector("template").content.cloneNode(true);
  dialogContent.replaceChildren(content);
  const meta=document.createElement('div'); meta.className='detail-meta';
  for(const [label,value] of [['Services',card.dataset.categories.replaceAll('|',' / ')],['Industry',card.dataset.industry],['Overview',card.dataset.summary]]){
    const item=document.createElement('div'); const title=document.createElement('small');title.textContent=label; const text=document.createElement('p');text.textContent=value;item.append(title,text);meta.append(item);
  }
  dialogContent.prepend(meta);
  const related=document.createElement('div');related.className='detail-actions';
  const category=card.dataset.categories.split('|')[0]; const service=category==='Web Design'?'UI / UX Design':category==='Editorial'?'Editorial Design':category;
  for(const [label,href] of [['Related works ↗','works.html?category='+encodeURIComponent(category)],['Explore services ↗','studio.html#services'],['Start a similar project ↗','contact.html?service='+encodeURIComponent(service)]]){const link=document.createElement('a');link.className='action-link';link.textContent=label;link.href=href;related.append(link);}
  dialogContent.append(related);
  if (!projectDialog.open) projectDialog.showModal();
  document.body.classList.add("dialog-open");
  projectDialog.scrollTop = 0;
}
// works.html에만 상세 창이 있으므로, 있을 때만 이벤트를 연결합니다.
if (projectDialog) {
  cards.forEach(card => {
    card.querySelector(".project-open").addEventListener("click", () => openProject(card));
  });
  document.querySelector("#close-project").addEventListener("click", () => projectDialog.close());
  document.querySelector("#next-project").addEventListener("click", () => {
    // %는 나머지입니다. 마지막 작품 다음에는 첫 작품이 나옵니다.
    const nextIndex = (currentProject + 1) % cards.length;
    openProject(cards[nextIndex]);
  });
  projectDialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    dialogContent.replaceChildren();
  });

  // 사진을 누르면 두 번째 dialog에서 확대합니다.
  dialogContent.addEventListener("click", event => {
    const button = event.target.closest(".image-open");
    if (!button) return;
    const image = button.querySelector("img");
    largeImage.src = image.src;
    largeImage.alt = image.alt;
    imageDialog.showModal();
  });
  document.querySelector("#close-image").addEventListener("click", () => imageDialog.close());
  imageDialog.addEventListener("close", () => largeImage.removeAttribute("src"));
  [projectDialog, imageDialog].forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  });

  // 홈의 3D 사진에서 넘어온 경우 주소의 작품 번호로 상세 창을 엽니다.
  const projectId = decodeURIComponent(location.hash.slice(1));
  const linkedCard = document.getElementById(projectId);
  if (linkedCard?.classList.contains("project-card")) openProject(linkedCard);
}
// Escape와 팝업 안의 키보드 초점 관리는 dialog의 기본 기능입니다.

// ============================================================
// 5. Three.js: 무대(scene), 카메라(camera), 그리는 도구(renderer)
// 이 아래는 3D 부분만 담당하며 메뉴와 필터에는 관여하지 않습니다.
// ============================================================
const gallery = document.querySelector("#gallery");
const caption = document.querySelector("#gallery-caption");
const layoutButtons = document.querySelectorAll("[data-layout]");
let galleryMode = "rings";
let selectedCard = null;
layoutButtons.forEach(button => {
  button.addEventListener("click", () => {
    galleryMode = button.dataset.layout;
    layoutButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  });
});
caption?.addEventListener("click", () => {
  location.href = selectedCard ? selectedCard.href : "works.html";
});

function showGalleryFallback() {
  window.dispatchEvent(new Event("k95:ready"));
  gallery.replaceChildren();
  const box = document.createElement("div");
  box.className = "gallery-fallback";
  const image = document.createElement("img");
  image.src = document.querySelector(".gallery-item").dataset.image;
  image.alt = "Selected work";
  const link = document.createElement("a");
  link.href = "works.html";
  link.textContent = "3D를 표시할 수 없습니다. 전체 작품 보기 ↗";
  box.append(image, link);
  gallery.append(box);
}

async function startGallery() {
  // 이 함수는 gallery 요소가 있는 index.html에서만 실행됩니다.
  const THREE = await import("three");
  const { GLTFLoader } = await import("./assets/three/loaders/GLTFLoader.js");
  const { RoomEnvironment } = await import("./assets/three/RoomEnvironment.js");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    showGalleryFallback();
    return;
  }
  renderer.setClearColor(0x1500e1, 0); // 투명 배경으로 CSS의 파란 격자가 보이게 합니다.
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.domElement.setAttribute("aria-hidden", "true");
  gallery.replaceChildren(renderer.domElement);

  // 무대에 사진, 조명, 중앙 모델을 올립니다.
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 70);
  const clock = new THREE.Clock();
  const manager = new THREE.LoadingManager();
  manager.onProgress = (_url,loaded,total) => window.dispatchEvent(new CustomEvent('k95:progress',{detail:{loaded,total}}));
  manager.onLoad = () => window.dispatchEvent(new Event('k95:ready'));
  const textureLoader = new THREE.TextureLoader(manager);
  const photos = [];
  const textures = [];
  const model = new THREE.Group();
  scene.add(model, new THREE.HemisphereLight(0xffffff, 0x7777aa, 3));

  // 금속이 주변 공간을 반사하도록 Three.js의 기본 실내 환경을 씁니다.
  const room = new RoomEnvironment();
  const environmentMaker = new THREE.PMREMGenerator(renderer);
  const environment = environmentMaker.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose();
  environmentMaker.dispose();
  const metal = new THREE.MeshPhysicalMaterial({ color: 0xe3e7ed, metalness: 1, roughness: 0.18 });

  // index.html의 gallery-item 링크 12개를 읽어 3D 사진으로 만듭니다.
  const selected = [...document.querySelectorAll(".gallery-item")];
  selected.forEach(card => {
    const texture = textureLoader.load(card.dataset.image);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
    const photo = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.4), material);
    photo.userData.card = card;
    scene.add(photo);
    photos.push(photo);
  });

  // 원본의 공개 모델을 읽습니다. 모델이 실패해도 작품 탐색은 계속됩니다.
  let disposed = false;
  new GLTFLoader(manager).load("assets/rosa.glb", result => {
    if (disposed) {
      result.scene.traverse(item => { if (item.isMesh) item.geometry.dispose(); });
      return;
    }
    const object = result.scene;
    const box = new THREE.Box3().setFromObject(object);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    object.position.copy(center).multiplyScalar(-1);
    object.traverse(item => {
      if (item.isMesh) { item.material.dispose(); item.material = metal; }
    });
    const holder = new THREE.Group();
    holder.add(object);
    holder.scale.setScalar(3.2 / Math.max(size.x, size.y, size.z));
    model.add(holder);
  }, undefined, () => { /* 모델 없이 사진 갤러리를 유지합니다. */ });

  // 카메라 크기는 HTML의 gallery 공간에 맞춥니다.
  function resizeGallery() {
    const width = gallery.clientWidth;
    const height = gallery.clientHeight;
    const mobile = width <= 768;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.fov = mobile ? 58 : 48;
    camera.position.z = mobile ? 9 : 10.5;
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resizeGallery);
  resizeObserver.observe(gallery);
  resizeGallery();

  // 포인터 좌표를 3D 선택에 필요한 -1~1 사이의 좌표로 바꿉니다.
  const pointer = new THREE.Vector2(5, 5);
  const raycaster = new THREE.Raycaster();
  let rotation = 0.3;
  let targetRotation = 0.3;
  let layoutProgress = 0;
  let pressed = false;
  let startX = 0, startY = 0, lastX = 0, lastY = 0;
  function updatePointer(event) {
    const box = gallery.getBoundingClientRect();
    pointer.x = (event.clientX - box.left) / box.width * 2 - 1;
    pointer.y = -(event.clientY - box.top) / box.height * 2 + 1;
  }
  function pickPhoto() {
    scene.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(photos)[0]?.object || null;
  }
  gallery.addEventListener("pointerdown", event => {
    pressed = true;
    startX = lastX = event.clientX;
    startY = lastY = event.clientY;
    updatePointer(event);
    gallery.setPointerCapture(event.pointerId);
  });
  gallery.addEventListener("pointermove", event => {
    updatePointer(event);
    if (pressed) targetRotation += ((event.clientX - lastX) + (event.clientY - lastY) * 0.6) * 0.004;
    lastX = event.clientX;
    lastY = event.clientY;
  });
  gallery.addEventListener("pointerup", event => {
    pressed = false;
    if (gallery.hasPointerCapture(event.pointerId)) gallery.releasePointerCapture(event.pointerId);
    const distance = Math.hypot(event.clientX - startX, event.clientY - startY);
    if (distance < 8) {
      updatePointer(event);
      const photo = pickPhoto();
      if (photo) location.href = photo.userData.card.href;
    }
  });
  gallery.addEventListener("pointercancel", () => { pressed = false; });
  gallery.addEventListener("pointerleave", () => { if (!pressed) pointer.set(5, 5); });
  gallery.addEventListener("wheel", event => {
    event.preventDefault();
    targetRotation += Math.max(-120, Math.min(120, event.deltaY + event.deltaX)) * 0.0025;
  }, { passive: false });
  gallery.addEventListener("keydown", event => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      targetRotation += ["ArrowLeft", "ArrowUp"].includes(event.key) ? -0.3 : 0.3;
    }
  });

  // 다음 화면을 그릴 때마다 위치를 조금씩 바꿉니다.
  // damp = 목표값을 부드럽게 따라가기, lerp = 두 위치의 중간값 구하기.
  const motionSetting = matchMedia("(prefers-reduced-motion: reduce)");
  let lastTime = 0;
  function draw() {
    const time = clock.getElapsedTime();
    const delta = Math.min(time - lastTime, 0.04);
    lastTime = time;
    const reduced = motionSetting.matches;
    if (!reduced && !pressed) targetRotation += delta * 0.025;
    rotation = THREE.MathUtils.damp(rotation, targetRotation, 7, delta);
    layoutProgress = THREE.MathUtils.damp(layoutProgress, galleryMode === "spiral" ? 1 : 0, reduced ? 100 : 4, delta);
    const mobile = gallery.clientWidth <= 768;
    photos.forEach((photo, index) => {
      const ring = Math.floor(index / 4);
      const angle = index % 4 / 4 * Math.PI * 2 + rotation + ring * 0.59;
      const spiral = index * 1.22 + rotation;
      const radius = mobile ? 4.1 : 5.9;
      const ringX = Math.sin(angle) * radius;
      const ringY = (ring - 1) * 3.6;
      const ringZ = Math.cos(angle) * 3.1 - 1.6;
      photo.position.set(
        THREE.MathUtils.lerp(ringX, Math.sin(spiral) * radius, layoutProgress),
        THREE.MathUtils.lerp(ringY, (index - 5.5) * 1.12, layoutProgress),
        THREE.MathUtils.lerp(ringZ, Math.cos(spiral) * 2.8 - 1.8, layoutProgress)
      );
      photo.rotation.y = Math.sin(angle) * -0.25;
    });
    model.rotation.set(0.12, reduced ? -0.35 : -0.35 + Math.sin(time * 0.3) * 0.55, -0.2);
    const photo = pickPhoto();
    const nextCard = photo?.userData.card || null;
    if (nextCard !== selectedCard) {
      selectedCard = nextCard;
      caption.textContent = selectedCard ? `${selectedCard.textContent} ↗` : "SCROLL TO EXPLORE ↓";
      gallery.style.cursor = selectedCard ? "pointer" : "grab";
    }
    renderer.render(scene, camera);
  }

  // 홈이 안 보일 때는 계산을 쉬게 합니다.
  let stageVisible = true;
  function updateAnimation() {
    renderer.setAnimationLoop(stageVisible && !document.hidden ? draw : null);
  }
  const stageObserver = new IntersectionObserver(entries => {
    stageVisible = entries[0].isIntersecting;
    updateAnimation();
  });
  stageObserver.observe(gallery);
  document.addEventListener("visibilitychange", updateAnimation);
  updateAnimation();

  // 페이지를 완전히 떠날 때는 GPU 메모리를 돌려줍니다.
  window.addEventListener("pagehide", event => {
    if (event.persisted) return;
    disposed = true;
    renderer.setAnimationLoop(null);
    resizeObserver.disconnect();
    stageObserver.disconnect();
    photos.forEach(photo => { photo.geometry.dispose(); photo.material.dispose(); });
    textures.forEach(texture => texture.dispose());
    model.traverse(item => { if (item.isMesh) item.geometry.dispose(); });
    metal.dispose();
    environment.dispose();
    renderer.dispose();
  });
}
// 다른 페이지에는 gallery가 없으므로 3D를 실행하지 않습니다.
if (gallery) startGallery().catch(error => {
  console.warn("3D gallery could not start:", error);
  showGalleryFallback();
});

// Local-only inquiry preview. No network request or persistent storage.
const inquiryForm=document.querySelector('#project-form');
if(inquiryForm){
 inquiryForm.querySelector('button[type=submit]').disabled=false;
 const selectedService=params.get('service');
 for(const input of inquiryForm.querySelectorAll('[name=service]')) input.checked=input.value===selectedService;
 inquiryForm.addEventListener('submit',event=>{
  event.preventDefault(); const data=new FormData(inquiryForm);
  const lines=[['Services',data.getAll('service').join(', ')||'Not sure yet'],['Budget',data.get('budget')],['Timeline',data.get('timeline')],['Project',data.get('description')],['Name',data.get('name')],['Company',data.get('company')],['Email',data.get('email')],['Reference',data.get('reference')]];
  document.querySelector('#inquiry-preview').textContent=lines.map(([k,v])=>`${k}: ${v||'—'}`).join('\n');
  document.querySelector('#inquiry-result').hidden=false;
 });
 document.querySelector('#copy-inquiry').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.querySelector('#inquiry-preview').textContent);document.querySelector('#copy-status').textContent=' Copied.';}catch{document.querySelector('#copy-status').textContent=' Select and copy the preview manually.';}});
}

// Shared original-style cursor and rolling typography on every page.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const cursor = document.createElement('div');
cursor.className='custom-cursor'; cursor.setAttribute('aria-hidden','true'); document.body.append(cursor);
let cursorX=-100,cursorY=-100;
document.addEventListener('pointermove',e=>{
  if(!fine.matches||motion.matches||e.pointerType==='touch')return;
  const host=e.target.closest('dialog[open]')||document.body;
  if(cursor.parentElement!==host)host.append(cursor);
  cursorX=e.clientX;cursorY=e.clientY;
  cursor.style.left=cursorX+'px';cursor.style.top=cursorY+'px';
  cursor.classList.add('cursor-visible'); document.body.classList.add('custom-pointer-active');
  cursor.classList.toggle('cursor-hover',!!e.target.closest('a,button,summary,input,select,textarea,label'));
},{passive:true});
document.addEventListener('pointerout',e=>{if(!e.relatedTarget){cursor.classList.remove('cursor-visible');document.body.classList.remove('custom-pointer-active');}});
window.addEventListener('blur',()=>{cursor.classList.remove('cursor-visible');document.body.classList.remove('custom-pointer-active');});
document.querySelectorAll('#main-nav a, .contact-email').forEach(link=>{
  const label=link.textContent.trim(); link.setAttribute('aria-label',label);
  const rolling=document.createElement('span');rolling.className='rolling-text';rolling.setAttribute('aria-hidden','true');
  [...label.toUpperCase()].forEach((c,i)=>{const ch=document.createElement('span');ch.className='rolling-char';ch.style.setProperty('--i',i);for(let j=0;j<2;j++){const layer=document.createElement('span');layer.textContent=c===' '?'\u00a0':c;ch.append(layer);}rolling.append(ch);});
  link.replaceChildren(rolling);
});

// Studio and Services share a document; keep navigation state in sync with deep links.
if(document.body.dataset.page==='studio'){
 const syncStudioNav=()=>{const service=location.hash==='#services'||location.hash.startsWith('#service-');
 for(const a of navigation.querySelectorAll('a')){if(a.getAttribute('href')==='studio.html#services'||a.getAttribute('href')==='studio.html'){const active=service===(a.getAttribute('href')==='studio.html#services');if(active)a.setAttribute('aria-current',service?'location':'page');else a.removeAttribute('aria-current');}}
 if(location.hash.startsWith('#service-')){const detail=document.getElementById(location.hash.slice(1));if(detail?.tagName==='DETAILS'){detail.open=true;detail.scrollIntoView({block:'start'});}}};
 window.addEventListener('hashchange',syncStudioNav);syncStudioNav();
}
