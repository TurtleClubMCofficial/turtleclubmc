
// TURTLE CLUB MC
// Main website JavaScript

const SERVER_IP = "[IP ADDRESS HERE]";

// Add your Tebex URL when you create your store.
const TEBEX_STORE_URL = "";

// Toast notifications
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// Copy server IP
document.getElementById("copyIp").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SERVER_IP);
    showToast("Server IP copied!");
  } catch {
    showToast("Server IP: " + SERVER_IP);
  }
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");

  menuToggle.textContent =
    nav.classList.contains("open") ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// Store category filters
const storeTabs = document.querySelectorAll(".store-tabs button");
const products = document.querySelectorAll(".product");

storeTabs.forEach(tab => {
  tab.addEventListener("click", () => {

    storeTabs.forEach(button => {
      button.classList.remove("active");
    });

    tab.classList.add("active");

    const category = tab.dataset.category;

    products.forEach(product => {
      if (
        category === "all" ||
        product.dataset.category === category
      ) {
        product.style.display = "";
      } else {
        product.style.display = "none";
      }
    });

  });
});

// Guide search
const guideSearch = document.getElementById("guideSearch");
const guideCards = document.querySelectorAll(".guide-card");

guideSearch.addEventListener("input", () => {
  const search = guideSearch.value.toLowerCase();

  guideCards.forEach(card => {
    const content = (
      card.textContent + " " + card.dataset.search
    ).toLowerCase();

    card.style.display = content.includes(search)
      ? ""
      : "none";
  });
});

// Rules agreement
const agreeRules = document.getElementById("agreeRules");
const agreeButton = document.getElementById("agreeButton");
const agreeMessage = document.getElementById("agreeMessage");

agreeRules.addEventListener("change", () => {
  agreeButton.disabled = !agreeRules.checked;
  agreeMessage.textContent = "";
});

agreeButton.addEventListener("click", () => {
  if (!agreeRules.checked) return;

  agreeMessage.textContent =
    "Thanks for agreeing. Have fun on Turtle Club MC!";
});

// Tebex store integration placeholder
document.querySelectorAll(".product-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    if (TEBEX_STORE_URL) {
      window.open(
        TEBEX_STORE_URL,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      showToast(
        "Our Tebex store is coming soon!"
      );
    }
  });
});

// Navigation active section
const navLinks = document.querySelectorAll("#nav a");

const sections = [...navLinks]
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {
      if (entry.isIntersecting) {

        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });

      }
    });

  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => {
    observer.observe(section);
  });
}
