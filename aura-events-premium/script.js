const WHATSAPP_NUMBER = "918722485230";

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.querySelectorAll(".package-select").forEach(button => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan;
    const price = Number(button.dataset.price).toLocaleString("en-IN");
    document.getElementById("selectedPlan").value = `${plan} — ₹${price}`;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("customerName").focus({ preventScroll: true }), 550);
  });
});

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const occasion = document.getElementById("eventType").value;
  const plan = document.getElementById("selectedPlan").value;

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  const message = [
    "Hello Aura Events! I'd like to enquire about an event decoration booking.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Occasion: ${occasion}`,
    `Selected package: ${plan}`,
    "",
    "Please contact me to discuss the event details. Thank you!"
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
