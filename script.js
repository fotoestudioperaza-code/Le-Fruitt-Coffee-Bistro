import * as THREE from "./assets/vendor/three.module.min.js";

const gallery = [
  {
    src: "assets/gallery/cvcvg4g.jpg",
    title: "Salon principal con tonos verdes y luz calida",
    category: "place",
    alt: "Salon principal de Le Fruitt Coffee & Bistro",
  },
  {
    src: "assets/gallery/22.jpg",
    title: "Lamparas tejidas y rotulo de Le Fruitt",
    category: "place",
    alt: "Decoracion interior con lamparas tejidas",
  },
  {
    src: "assets/gallery/gfg44.jpg",
    title: "Muro de marca Coffee Bistro",
    category: "place",
    alt: "Muro con rotulo Coffee Bistro",
  },
  {
    src: "assets/gallery/ffff.jpg",
    title: "Ambiente social dentro del restaurante",
    category: "place",
    alt: "Clientes dentro del restaurante",
  },
  {
    src: "assets/gallery/jyjyjyj.jpg",
    title: "Barra, mesas y ambiente del local",
    category: "place",
    alt: "Interior del restaurante con clientes",
  },
  {
    src: "assets/gallery/jyjyk56.jpg",
    title: "Entrada y celebracion en Le Fruitt",
    category: "place",
    alt: "Personas entrando al restaurante",
  },
  {
    src: "assets/gallery/ccx.jpg",
    title: "Cafe latte con pastel",
    category: "coffee",
    alt: "Cafe latte y pastel en plato rosado",
  },
  {
    src: "assets/gallery/fefeff.jpg",
    title: "Pastel rojo con cafe",
    category: "coffee",
    alt: "Rebanada de pastel rojo con cafe",
  },
  {
    src: "assets/gallery/ff3f.jpg",
    title: "Pastel de frutos rojos y latte",
    category: "coffee",
    alt: "Pastel de frutos rojos con latte",
  },
  {
    src: "assets/gallery/ggfgrg.jpg",
    title: "Postre cremoso con cafe",
    category: "coffee",
    alt: "Postre en plato rosado con taza de cafe",
  },
  {
    src: "assets/gallery/wwww.jpg",
    title: "Cafe para llevar con identidad de marca",
    category: "coffee",
    alt: "Vasos de cafe para llevar de Le Fruitt",
  },
  {
    src: "assets/gallery/jhjhj6j.jpg",
    title: "Bebida fria estilo frappe",
    category: "coffee",
    alt: "Bebida fria sostenida en la mano",
  },
  {
    src: "assets/gallery/ccxcee.jpg",
    title: "Bowl fresco con frutas y vegetales",
    category: "food",
    alt: "Bowl con fruta y vegetales",
  },
  {
    src: "assets/gallery/erererr.jpg",
    title: "Waffle con frutos rojos y helado",
    category: "food",
    alt: "Waffle con frutos rojos y bolas de helado",
  },
  {
    src: "assets/gallery/ffbfb.jpg",
    title: "Plato fresco con cafe",
    category: "food",
    alt: "Plato fresco servido con cafe",
  },
  {
    src: "assets/gallery/gfggfg.jpg",
    title: "Waffle dulce con cafe",
    category: "food",
    alt: "Waffle con topping dulce y taza de cafe",
  },
  {
    src: "assets/gallery/gg4g4.jpg",
    title: "Bocado dulce servido en mesa",
    category: "food",
    alt: "Plato pequeno con bocado dulce",
  },
  {
    src: "assets/gallery/jyj6j6.jpg",
    title: "Desayuno ligero con cafe",
    category: "food",
    alt: "Desayuno con huevos y cafe",
  },
  {
    src: "assets/gallery/jykykyk.jpg",
    title: "Plato salado abundante",
    category: "food",
    alt: "Plato salado con huevos y acompanamientos",
  },
  {
    src: "assets/gallery/kukukuk.jpg",
    title: "Mesa con platos dulces",
    category: "food",
    alt: "Mesa con platos dulces servidos",
  },
  {
    src: "assets/gallery/unnamed.jpg",
    title: "Bowl dulce con cafe",
    category: "food",
    alt: "Bowl dulce acompanado de cafe",
  },
];

const galleryGrid = document.querySelector("#gallery-grid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const filterButtons = document.querySelectorAll(".filter-button");
let activeFilter = "all";
let activeOriginalIndex = 0;
let visibleIndexes = gallery.map((_, index) => index);

function createGallery() {
  const fragment = document.createDocumentFragment();

  gallery.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-card reveal";
    button.dataset.category = item.category;
    button.dataset.index = String(index);
    button.setAttribute("aria-label", item.title);

    const image = document.createElement("img");
    image.src = item.src;
    image.alt = item.alt;
    image.loading = index < 6 ? "eager" : "lazy";

    const caption = document.createElement("span");
    caption.textContent = item.title;

    button.append(image, caption);
    button.addEventListener("click", () => openLightbox(index));
    fragment.append(button);
  });

  galleryGrid.append(fragment);
}

function applyFilter(filter) {
  activeFilter = filter;
  visibleIndexes = [];

  document.querySelectorAll(".gallery-card").forEach((card) => {
    const index = Number(card.dataset.index);
    const isVisible = filter === "all" || card.dataset.category === filter;
    card.hidden = !isVisible;
    if (isVisible) visibleIndexes.push(index);
  });

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function openLightbox(originalIndex) {
  activeOriginalIndex = originalIndex;
  renderLightbox();
  lightbox.hidden = false;
  document.body.classList.add("no-scroll");
  document.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("no-scroll");
  const activeCard = document.querySelector(`.gallery-card[data-index="${activeOriginalIndex}"]`);
  activeCard?.focus();
}

function moveLightbox(direction) {
  const list = visibleIndexes.length ? visibleIndexes : gallery.map((_, index) => index);
  const currentPosition = Math.max(0, list.indexOf(activeOriginalIndex));
  const nextPosition = (currentPosition + direction + list.length) % list.length;
  activeOriginalIndex = list[nextPosition];
  renderLightbox();
}

function renderLightbox() {
  const item = gallery[activeOriginalIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxCaption.textContent = item.title;
}

function setupGalleryControls() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });

  document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  document.querySelector(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
  document.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  window.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") moveLightbox(-1);
    if (event.key === "ArrowRight") moveLightbox(1);
  });
}

function setupReveal() {
  const elements = document.querySelectorAll(
    ".reveal, .info-card, .visit-card, .menu-list article, .signature-strip article, .menu-feature, .mood-copy, .location-copy, .map-frame"
  );

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  elements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

function setupIcons() {
  window.lucide?.createIcons({
    attrs: {
      "aria-hidden": "true",
    },
  });
}

function createSteamCurve(offset) {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(offset, 0.78, 0),
    new THREE.Vector3(offset + 0.14, 1.18, -0.05),
    new THREE.Vector3(offset - 0.12, 1.56, 0.06),
    new THREE.Vector3(offset + 0.08, 1.96, 0),
  ]);
}

function initThreeStage() {
  const canvas = document.querySelector("#three-stage");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (new URLSearchParams(window.location.search).has("no3d")) {
    canvas.remove();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  } catch (error) {
    canvas.remove();
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.1, 6.2);

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));

  const warmLight = new THREE.PointLight(0xffddb0, 2.2, 15);
  warmLight.position.set(-2.5, 3, 4);
  scene.add(warmLight);

  const greenLight = new THREE.PointLight(0x3fc493, 1.2, 12);
  greenLight.position.set(3, -0.2, 3);
  scene.add(greenLight);

  const ambient = new THREE.AmbientLight(0xfff3dd, 1.05);
  scene.add(ambient);

  const group = new THREE.Group();
  scene.add(group);

  const cupMaterial = new THREE.MeshStandardMaterial({
    color: 0xfff2df,
    roughness: 0.52,
    metalness: 0.06,
  });
  const coffeeMaterial = new THREE.MeshStandardMaterial({
    color: 0x4a2417,
    roughness: 0.44,
    metalness: 0.02,
  });
  const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xd9b45f,
    roughness: 0.34,
    metalness: 0.28,
  });
  const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x2d765c,
    roughness: 0.55,
    metalness: 0.04,
  });
  const coralMaterial = new THREE.MeshStandardMaterial({
    color: 0xd96f50,
    roughness: 0.44,
    metalness: 0.05,
  });
  const creamMaterial = new THREE.MeshStandardMaterial({
    color: 0xfff8ea,
    roughness: 0.66,
    metalness: 0.02,
  });

  const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.8, 0.12, 72), cupMaterial);
  plate.position.y = -0.78;
  group.add(plate);

  const plateRim = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.045, 12, 72), goldMaterial);
  plateRim.rotation.x = Math.PI / 2;
  plateRim.position.y = -0.7;
  group.add(plateRim);

  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.66, 1.3, 72, 1, true), cupMaterial);
  cup.position.y = -0.03;
  group.add(cup);

  const cupRim = new THREE.Mesh(new THREE.TorusGeometry(0.87, 0.055, 16, 72), cupMaterial);
  cupRim.rotation.x = Math.PI / 2;
  cupRim.position.y = 0.63;
  group.add(cupRim);

  const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.78, 72), coffeeMaterial);
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.y = 0.65;
  group.add(coffee);

  const latteHeart = new THREE.Group();
  const heartLeft = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 16), creamMaterial);
  const heartRight = heartLeft.clone();
  heartLeft.position.set(-0.08, 0.67, 0.02);
  heartRight.position.set(0.08, 0.67, 0.02);
  heartLeft.scale.set(1, 0.2, 0.75);
  heartRight.scale.set(1, 0.2, 0.75);
  const heartTip = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.22, 28), creamMaterial);
  heartTip.rotation.x = Math.PI / 2;
  heartTip.position.set(0, 0.67, -0.12);
  latteHeart.add(heartLeft, heartRight, heartTip);
  group.add(latteHeart);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 16, 72), cupMaterial);
  handle.position.set(0.82, -0.02, 0);
  handle.scale.set(0.78, 1.1, 0.35);
  handle.rotation.y = Math.PI / 2;
  group.add(handle);

  const orange = new THREE.Mesh(new THREE.SphereGeometry(0.32, 36, 24), coralMaterial);
  orange.position.set(-1.28, -0.48, 0.38);
  group.add(orange);

  const citrus = new THREE.Mesh(new THREE.SphereGeometry(0.26, 36, 24), goldMaterial);
  citrus.position.set(-1.05, -0.42, -0.26);
  group.add(citrus);

  const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.38, 24), leafMaterial);
  leaf.position.set(-1.18, -0.07, 0.43);
  leaf.rotation.set(0.6, 0.2, -0.74);
  group.add(leaf);

  for (let i = 0; i < 7; i += 1) {
    const bean = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 16), coffeeMaterial);
    const angle = (i / 7) * Math.PI * 2;
    bean.position.set(Math.cos(angle) * 1.35, -0.64 + Math.sin(i) * 0.04, Math.sin(angle) * 0.58);
    bean.scale.set(1, 0.28, 0.62);
    bean.rotation.set(0.4, angle, 0.2);
    group.add(bean);
  }

  const steamMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.45,
    roughness: 0.2,
    metalness: 0,
  });
  const steam = [];
  [-0.28, 0, 0.28].forEach((offset) => {
    const tube = new THREE.Mesh(new THREE.TubeGeometry(createSteamCurve(offset), 60, 0.018, 8, false), steamMaterial);
    tube.position.z = 0.05;
    steam.push(tube);
    group.add(tube);
  });

  const sparkMaterial = new THREE.MeshStandardMaterial({
    color: 0xf0c673,
    roughness: 0.28,
    metalness: 0.18,
    emissive: 0x332000,
  });
  const sparks = new THREE.Group();
  for (let i = 0; i < 18; i += 1) {
    const spark = new THREE.Mesh(new THREE.IcosahedronGeometry(0.035 + (i % 4) * 0.01, 0), sparkMaterial);
    const angle = i * 0.72;
    spark.position.set(Math.cos(angle) * (1.7 + (i % 3) * 0.18), -0.1 + (i % 6) * 0.38, Math.sin(angle) * 0.85);
    sparks.add(spark);
  }
  group.add(sparks);

  const pointer = { x: 0, y: 0 };
  window.addEventListener("pointermove", (event) => {
    pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
  });

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const small = width < 760;
    const scale = small ? 0.72 : 1;
    group.scale.setScalar(scale);
    group.position.set(small ? 1.05 : 2.25, small ? 0.28 : -0.08, 0);
    camera.position.z = small ? 6.8 : 6.2;
  }

  window.addEventListener("resize", resize);
  resize();

  const clock = new THREE.Clock();
  function animate() {
    const elapsed = clock.getElapsedTime();
    group.rotation.y = -0.44 + Math.sin(elapsed * 0.42) * 0.12 + pointer.x * 0.08;
    group.rotation.x = 0.08 + Math.sin(elapsed * 0.32) * 0.04 - pointer.y * 0.04;
    group.position.y += Math.sin(elapsed * 1.1) * 0.0008;
    steam.forEach((tube, index) => {
      tube.rotation.y = Math.sin(elapsed * 0.8 + index) * 0.16;
      tube.position.y = Math.sin(elapsed * 1.25 + index) * 0.04;
      tube.material.opacity = 0.32 + Math.sin(elapsed * 1.1 + index) * 0.1;
    });
    sparks.rotation.y = elapsed * 0.12;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate();
}

createGallery();
setupGalleryControls();
applyFilter("all");
setupReveal();
setupIcons();
initThreeStage();
