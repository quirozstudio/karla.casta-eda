// ==== HELPERS ====
const $id = (id) => document.getElementById(id);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const setHref = (id, url) => {
  const el = $id(id);
  if (el) el.href = url;
};
const setText = (id, text) => {
  const el = $id(id);
  if (el) el.textContent = text;
};

// ==== CONFIG ====
const PHONE_E164 = "34611431885"; // +34 611 431 885 (sin + ni espacios)
const IG_URL = "https://instagram.com/karla.masajesybelleza";
const WA_TEXT = encodeURIComponent(
  "Hola Karla, me gustaría reservar una cita. ¿Qué disponibilidad tienes esta semana?"
);

const waLink = `https://wa.me/${PHONE_E164}?text=${WA_TEXT}`;

// Botones principales
setHref("btnWhats", waLink);
setHref("btnWhats2", waLink);
setHref("btnIg", IG_URL);

// WhatsApp por categoría
const waMasajes = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
  "Hola Karla, quiero reservar un masaje o consultar los bonos personalizados. ¿Qué opciones tienes?"
)}`;
const waMadero = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
  "Hola Karla, quiero información sobre la sesión individual de maderoterapia por 50 €, el bono de 5 sesiones y los bonos personalizados. ¿Qué me recomiendas?"
)}`;
const waDrenajeFacial = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
  "Hola Karla, quiero información sobre el drenaje facial y el precio de lanzamiento para las primeras clientas."
)}`;
const waHolistico = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
  "Hola Karla, quiero reservar un ritual holístico. ¿Qué disponibilidad tienes?"
)}`;
const waBelleza = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
  "Hola Karla, quiero reservar un servicio de belleza (semipermanente / lifting). ¿Disponibilidad?"
)}`;

setHref("waMasajes", waMasajes);
setHref("waHolistico", waHolistico);
const maderoPromo = $id("maderoPromo");
const maderoWelcome = $id("maderoWelcome");
const maderoOfferButton = $id("maderoOfferButton");
const promoActive = () => Boolean(maderoPromo && Date.now() < Date.parse(maderoPromo.dataset.until));
const showMaderoWelcome = (manual = false) => {
  if (!promoActive() || typeof maderoWelcome?.showModal !== "function" || maderoWelcome.open) return;
  const key = "kc-madero-offer-dec-2026";
  if (!manual) {
    if (location.hash && location.hash !== "#inicio") return;
    try { if (sessionStorage.getItem(key)) return; } catch {}
  }
  maderoWelcome.showModal();
  document.body.classList.add("offerOpen");
  try { sessionStorage.setItem(key, "shown"); } catch {}
};
maderoOfferButton?.addEventListener("click", () => showMaderoWelcome(true));
maderoWelcome?.addEventListener("close", () => document.body.classList.remove("offerOpen"));
maderoWelcome?.addEventListener("click", (event) => {
  if (event.target === maderoWelcome) maderoWelcome.close();
});
$id("maderoWelcomeClose")?.addEventListener("click", () => maderoWelcome.close());
const refreshMaderoPromo = () => {
  const active = promoActive();
  if (maderoPromo) maderoPromo.hidden = !active;
  if (maderoOfferButton) maderoOfferButton.hidden = !active || typeof maderoWelcome?.showModal !== "function";
  const promoDraft = "Hola Karla, quiero consultar la oferta de diciembre de 5 sesiones de maderoterapia por 180 €. ¿Qué disponibilidad tienes?";
  const promoUrl = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(promoDraft)}`;
  setHref("waMadero", active ? promoUrl : waMadero);
  if (active) setHref("waMaderoWelcome", promoUrl);
  else if (maderoWelcome?.open) maderoWelcome.close();
};
refreshMaderoPromo();
if (maderoPromo) {
  window.addEventListener("pageshow", refreshMaderoPromo);
  window.setInterval(refreshMaderoPromo, 60_000);
}
setHref("waDrenajeFacial", waDrenajeFacial);
setHref("waBelleza", waBelleza);

// Año en footer
setText("year", new Date().getFullYear());

// Maps
const MAPS_URL =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("C/ Bidemokarte 1, Huarte, Peluquería Ilea");
setHref("btnMaps", MAPS_URL);

// ==== Tarjetas regalo ====
const giftText = encodeURIComponent(
  "Hola Karla, quiero preparar una tarjeta regalo. Me gustaría elegir un servicio o un importe. ¿Me ayudas?"
);
setHref("waGiftSection", `https://wa.me/${PHONE_E164}?text=${giftText}`);

const booking = $id("blackFridayBooking");
if (booking) {
  const end = Date.parse(booking.dataset.bookingEnd);
  const refresh = () => { booking.hidden = Date.now() >= end; };
  refresh();
  window.setInterval(refresh, 60_000);
  window.addEventListener("pageshow", refresh);
}

// ==== Intro ====
const intro = $id("brandIntro");
const introSkip = $id("introSkip");
const finishIntro = () => {
  if (!intro || intro.classList.contains("isLeaving")) return;
  intro.classList.add("isLeaving");
  document.body.classList.remove("introActive");
  window.setTimeout(() => { intro.hidden = true; showMaderoWelcome(); }, 850);
};
if (intro) {
  document.body.classList.add("introActive");
  window.setTimeout(finishIntro, prefersReducedMotion ? 700 : 3900);
  introSkip?.addEventListener("click", finishIntro);
} else {
  window.setTimeout(showMaderoWelcome, 450);
}

// ==== Reveal ====
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("on");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  // Fallback: si el navegador no soporta IO, muéstralo todo
  reveals.forEach((el) => el.classList.add("on"));
}

// ==== Smooth scroll ====
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (ev) => {
    const hash = a.getAttribute("href");
    if (!hash || hash === "#") return;

    const target = document.querySelector(hash);
    if (!target) return;

    ev.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ==== Tabs ====
const data = {
  bienestar: {
    title: "Bienestar",
    img: "img/bienestar-karla.jpeg",
    alt: "Cabina de masajes y bienestar de Karla Castañeda en Huarte",
    items: [
      "Masaje relajante con aceites esenciales",
      "Masaje facial japonés KOBIDO",
      "Masaje cráneo-facial",
      "Masaje descontracturante",
      "Masaje para piernas cansadas",
      "Masaje con piedras calientes",
      "Masaje de pies",
    ],
    note: "Perfecto si buscas soltar tensión, desconectar y recuperar energía.",
  },
  reductores: {
    title: "Reductores",
    img: "img/reductores.jpg",
    alt: "Tratamientos reductores y maderoterapia",
    items: [
      "Drenaje facial",
      "Maderoterapia moldeadora",
    ],
    note: "Enfoque en circulación, textura y definición. Ideal con plan de sesiones.",
  },
  belleza: {
    title: "Belleza",
    img: "img/belleza.jpg",
    alt: "Tratamientos de belleza",
    items: [
      "Lifting y tinte de pestañas",
      "Diseño de cejas con henna",
      "Manicura",
      "Esmaltado semipermanente",
      "Uñas de gel / polygel",
    ],
    note: "Acabados finos y naturales, cuidando siempre la salud de pestañas y uñas.",
  },
  depilacion: {
    title: "Depilación",
    img: "img/depilacion.jpg",
    alt: "Depilación facial y corporal",
    items: [
      "Depilación facial con cera caliente (labio y mentón)",
      "Depilación corporal con cera templada",
    ],
    note: "Piel más suave y limpia. Te indico cuidados post-tratamiento para evitar irritación.",
  },
};

const tabs = document.querySelectorAll(".tab");
const content = $id("tabContent");
const tabImage = $id("tabImage");

function renderTab(key) {
  const d = data[key];
  if (!d || !content || !tabImage) return;

  content.innerHTML = `
    <h3>${d.title}</h3>
    <ul class="bullets">
      ${d.items.map((i) => `<li>${i}</li>`).join("")}
    </ul>
    <div class="hint">
      <b>Recomendación:</b> ${d.note}
    </div>
    <div class="heroCTA" style="margin-top:14px;">
      <a class="btn btn-primary" href="${waLink}">Reservar por WhatsApp →</a>
      <a class="btn" href="#mi-trabajo">Conocer más ↑</a>
    </div>
  `;

  tabImage.src = d.img;
  tabImage.alt = d.alt;
  content.setAttribute("aria-labelledby", `tab-${key}`);
}

tabs.forEach((t) => {
  t.id = `tab-${t.dataset.tab}`;
  t.addEventListener("click", () => {
    tabs.forEach((x) => {
      x.classList.remove("active");
      x.setAttribute("aria-selected", "false");
    });
    t.classList.add("active");
    t.setAttribute("aria-selected", "true");
    renderTab(t.dataset.tab);
  });

  t.addEventListener("keydown", (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const tabList = [...tabs];
    const currentIndex = tabList.indexOf(t);
    const nextIndex = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? tabList.length - 1
        : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + tabList.length) % tabList.length;
    tabList[nextIndex].focus();
    tabList[nextIndex].click();
  });
});

// Inicial
renderTab("bienestar");

// Profundidad 3D sutil en dispositivos con puntero preciso.
const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches
  && !prefersReducedMotion;

if (canTilt) {
  document.querySelectorAll(".tilt3d").forEach((element) => {
    const strength = Number(element.dataset.tilt || 5);

    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - .5) * strength * 2;
      const rotateX = (.5 - y) * strength * 2;

      element.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      element.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      element.style.setProperty("--light-x", `${(x * 100).toFixed(1)}%`);
      element.style.setProperty("--light-y", `${(y * 100).toFixed(1)}%`);
    });

    element.addEventListener("pointerleave", () => {
      element.style.setProperty("--tilt-x", "0deg");
      element.style.setProperty("--tilt-y", "0deg");
      element.style.setProperty("--light-x", "50%");
      element.style.setProperty("--light-y", "50%");
    });
  });
}

// En móvil, la profundidad responde al scroll en lugar de depender del cursor.
if (!canTilt && !prefersReducedMotion) {
  const mobileTiltElements = [...document.querySelectorAll(".tilt3d")];
  let tiltFrame = null;

  const updateMobileDepth = () => {
    const viewportCenter = window.innerHeight / 2;

    mobileTiltElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const distance = Math.max(-1, Math.min(1, (elementCenter - viewportCenter) / viewportCenter));

      element.style.setProperty("--tilt-x", `${(-distance * 7).toFixed(2)}deg`);
      element.style.setProperty("--tilt-y", `${(distance * 2.4).toFixed(2)}deg`);
      element.style.setProperty("--mobile-lift", `${(Math.abs(distance) * -7).toFixed(1)}px`);
      element.style.setProperty("--light-x", `${(50 + distance * 18).toFixed(1)}%`);
      element.style.setProperty("--light-y", `${(50 - distance * 22).toFixed(1)}%`);
    });

    tiltFrame = null;
  };

  const requestMobileDepth = () => {
    if (!tiltFrame) tiltFrame = requestAnimationFrame(updateMobileDepth);
  };

  window.addEventListener("scroll", requestMobileDepth, { passive: true });
  window.addEventListener("resize", requestMobileDepth);
  updateMobileDepth();
}
