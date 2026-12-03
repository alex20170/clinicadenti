const treatments = [
  {image:"assets/entrada.jpg",width:861,height:680,alt:"Entrada de la Clínica Dental Dra. María Ángeles Lazcano",label:"ARMONÍA Y NATURALIDAD",description:"Mejoramos la apariencia de la sonrisa con opciones conservadoras y personalizadas, siempre tras valorar la salud de dientes y encías.",features:["Valoración previa","Opciones conservadoras","Seguimiento"]},
  {image:"assets/fachada.jpg",width:471,height:625,alt:"Fachada de la clínica en la Av. de Europa",label:"FUNCIÓN Y CONFIANZA",description:"Reponemos piezas dentales perdidas cuando la valoración clínica lo indica, con planificación y seguimiento durante todo el proceso.",features:["Estudio individual","Implantes dentales","Revisión"]},
  {image:"assets/pasillo.jpg",width:577,height:705,alt:"Pasillo de gabinetes de la clínica",label:"ALINEACIÓN PRECISA",description:"Alineamos los dientes en distintas etapas de la vida, con un plan adaptado a cada caso y revisiones periódicas.",features:["Adultos y niños","Plan personalizado","Revisiones"]},
  {image:"assets/entrada-hero.jpg",width:598,height:680,alt:"Detalle de la entrada de la clínica",label:"CUIDADO CONSERVADOR",description:"Tratamos la infección del interior del diente para conservar la pieza cuando es posible, siempre previa valoración profesional.",features:["Diagnóstico","Conservación","Alivio de molestias"]},
  {image:"assets/sala-espera.jpg",width:883,height:666,alt:"Sala de espera de la clínica",label:"SALUD DE LAS ENCÍAS",description:"Cuidamos las encías y los tejidos que sostienen los dientes, con prevención y un tratamiento adaptado a cada situación.",features:["Salud de las encías","Prevención","Higiene profesional"]},
  {image:"assets/fachada.jpg",width:471,height:625,alt:"Fachada de la clínica dental",label:"PLANIFICACIÓN Y CUIDADO",description:"Realizamos procedimientos quirúrgicos con planificación y acompañamiento, cuando el caso lo requiere y tras explicarte todas las opciones.",features:["Cirugía oral","Extracciones","Seguimiento"]},
  {image:"assets/sala-espera.jpg",width:883,height:666,alt:"Sala de espera de la clínica",label:"PEQUEÑAS GRANDES SONRISAS",description:"Acompañamos a los más pequeños con prevención y un trato adaptado, para que ir al dentista sea una experiencia positiva.",features:["Prevención","Trato adaptado","Hábitos saludables"]}
];

const tabs = [...document.querySelectorAll(".treatment-tab")];
const treatmentImage = document.querySelector(".treatment-image");
const image = document.querySelector("#treatment-img");
let treatmentTimer;

function selectTreatment(index, focus = false) {
  const item = treatments[index];
  if (!item) return;
  tabs.forEach((tab, i) => {
    const selected = i === index;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  treatmentImage.classList.add("changing");
  clearTimeout(treatmentTimer);
  treatmentTimer = setTimeout(() => {
    image.src = item.image;
    image.alt = item.alt;
    image.width = item.width;
    image.height = item.height;
    document.querySelector("#treatment-label").textContent = item.label;
    document.querySelector("#treatment-description").textContent = item.description;
    document.querySelector("#treatment-features").innerHTML = item.features.map(feature => `<li>${feature}</li>`).join("");
    treatmentImage.classList.remove("changing");
  }, 180);
  if (focus) tabs[index].focus();
}

tabs.forEach((tab, index) => {
  tab.tabIndex = index === 0 ? 0 : -1;
  tab.addEventListener("click", () => selectTreatment(index));
  tab.addEventListener("keydown", event => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (["ArrowDown", "ArrowRight"].includes(event.key)) next = (index + 1) % tabs.length;
    if (["ArrowUp", "ArrowLeft"].includes(event.key)) next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    selectTreatment(next, true);
  });
});

const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".main-nav > a")];
let scrollQueued = false;

function onScroll() {
  header.classList.toggle("scrolled", scrollY > 15);
  const total = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${total > 0 ? Math.min(100, scrollY / total * 100) : 0}%`;
  let current = "";
  sections.forEach(section => {
    if (section.getBoundingClientRect().top < innerHeight * 0.4) current = section.id;
  });
  navLinks.forEach(link => {
    const active = link.hash === `#${current}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollQueued = false;
}

addEventListener("scroll", () => {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(onScroll);
  }
}, {passive:true});
onScroll();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.12, rootMargin:"0px 0px -35px"});
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
document.documentElement.classList.add("js-ready");

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
let lastFocused = null;

function openMenu() {
  lastFocused = document.activeElement;
  document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Cerrar menú");
  navigation.classList.add("open");
  document.body.classList.add("menu-open");
  const firstLink = navigation.querySelector("a");
  if (firstLink) firstLink.focus();
}

function closeMenu(returnFocus = false) {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menú");
  navigation.classList.remove("open");
  document.body.classList.remove("menu-open");
  if (returnFocus && lastFocused instanceof HTMLElement) lastFocused.focus();
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  if (isOpen) closeMenu(true);
  else openMenu();
});

navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => closeMenu(false)));
addEventListener("resize", () => {if (innerWidth > 960) closeMenu(false);});

document.addEventListener("keydown", event => {
  if (!navigation.classList.contains("open")) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu(true);
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = [...navigation.querySelectorAll("a, button")];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

document.querySelectorAll(".accordion details").forEach(detail => detail.addEventListener("toggle", () => {
  if (detail.open) document.querySelectorAll(".accordion details").forEach(other => {
    if (other !== detail) other.open = false;
  });
}));

const lightbox = document.querySelector("#lightbox");
function syncDialogState() {
  document.body.classList.toggle("dialog-open", Boolean(document.querySelector("dialog[open]")));
}
document.querySelectorAll(".gallery-item").forEach(item => item.addEventListener("click", () => {
  const lightboxImage = lightbox.querySelector("img");
  lightboxImage.src = item.dataset.image;
  lightboxImage.alt = item.dataset.caption;
  lightbox.querySelector("figcaption").textContent = item.dataset.caption;
  lightbox.showModal();
  syncDialogState();
}));
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("close", syncDialogState);
lightbox.addEventListener("click", event => {
  const rect = lightbox.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
});

document.querySelector("#year").textContent = new Date().getFullYear();
