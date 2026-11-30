// estilos e imágenes (Vite las procesa y les pone hash)
import "./styles/main.scss";
import salaArchivo from "./assets/sala-archivo.png";
import salaCyberpunk from "./assets/sala-cyberpunk.png";
import salaAlquimista from "./assets/sala-alquimista.png";

// menú móvil
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// datos de las salas, la clave coincide con ?sala= de la URL
const ROOMS = {
  archivo: {
    title: "El Secreto del Archivo de Indias",
    difficulty: "Dificultad Alta",
    duration: "◷ 60 min · 2-6 Escapistas",
    price: 22,
    image: salaArchivo,
  },
  cyberpunk: {
    title: "Cyberpunk 2088: Fuga",
    difficulty: "Dificultad Experto",
    duration: "◷ 75 min · 3-6 Escapistas",
    price: 25,
    image: salaCyberpunk,
  },
  alquimista: {
    title: "El Laboratorio del Alquimista Oscuro",
    difficulty: "Dificultad Media",
    duration: "◷ 60 min · 2-5 Escapistas",
    price: 20,
    image: salaAlquimista,
  },
};

const roomTitleEl = document.getElementById("room-title");

// solo corre en reserva.html, en index no existe #room-title
if (roomTitleEl) {
  // parámetros de la URL, con valores por defecto
  const params = new URLSearchParams(window.location.search);
  const salaKey = params.get("sala") || "archivo";
  const players = Number(params.get("jugadores")) || 4;
  const room = ROOMS[salaKey] || ROOMS.archivo;

  document.getElementById("room-thumb").src = room.image;
  document.getElementById("room-thumb").alt = room.title;
  document.getElementById("room-difficulty").textContent = room.difficulty;
  roomTitleEl.textContent = room.title;
  document.getElementById("room-duration").textContent = room.duration;
  document.getElementById("summary-room").textContent = room.title;

  // precio: se resta 5 € de descuento fijo, sin bajar de 0
  const subtotal = room.price * players;
  const total = Math.max(subtotal - 5, 0);

  document.getElementById("summary-players").textContent = `${players} Escapistas`;
  document.getElementById("summary-tickets-label").textContent =
    `${players}x Entrada General (${room.price.toFixed(2).replace(".", ",")} €)`;
  document.getElementById("summary-subtotal").textContent =
    `${subtotal.toFixed(2).replace(".", ",")} €`;
  document.getElementById("summary-total").textContent =
    `${total.toFixed(2).replace(".", ",")} €`;
  document.getElementById("payment-full-amount").textContent =
    `${total.toFixed(2).replace(".", ",")} € ahora`;

  // selección de día
  const dayBtns = document.querySelectorAll("#calendar-days .day-btn:not([disabled])");
  const dayBadge = document.getElementById("selected-day-badge");
  const summaryDate = document.getElementById("summary-date");

  dayBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      dayBtns.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      const day = btn.dataset.day;
      dayBadge.textContent = `${day} Oct`;
      summaryDate.textContent = `${day} Octubre 2026`;
    });
  });

  // selección de hora
  const slotBtns = document.querySelectorAll("#slots-list .slot-btn");
  const summaryTime = document.getElementById("summary-time");

  slotBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      slotBtns.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      summaryTime.textContent = btn.dataset.time;
    });
  });

  // modo de pago (señal por defecto)
  const paymentOptions = document.querySelectorAll(".payment-option");
  let selectedMode = "senal";

  paymentOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      paymentOptions.forEach((o) => o.classList.remove("is-selected"));
      opt.classList.add("is-selected");
      selectedMode = opt.dataset.mode;
    });
  });

  // confirmar y mostrar el aviso 4,5 s
  const confirmBtn = document.getElementById("confirm-booking");
  const toast = document.getElementById("booking-toast");
  const toastMsg = document.getElementById("toast-message");

  confirmBtn?.addEventListener("click", () => {
    const modoTexto = selectedMode === "senal" ? "señal de 20,00 €" : `pago total (${total.toFixed(2).replace(".", ",")} €)`;
    toastMsg.textContent = `${room.title} el ${summaryDate.textContent} a las ${summaryTime.textContent} (${modoTexto}).`;
    toast.classList.add("is-visible");
    setTimeout(() => toast.classList.remove("is-visible"), 4500);
  });
}
