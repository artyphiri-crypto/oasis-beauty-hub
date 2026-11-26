const WHATSAPP_NUMBER = "265995840200"; // Oasis Beauty Hub: 0995 840 200

const SERVICES = [
  {
    name: "Makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    description:
      "Flawless everyday looks, soft glam, party beats, and special occasion makeup tailored to your skin tone and style."
  },
  {
    name: "Nails",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    description:
      "Clean nail shaping, cuticle care, gel polish, extensions, and elegant finishes for a polished look."
  },
  {
    name: "Pedicure",
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80",
    description:
      "Relaxing foot soak, exfoliation, heel care, massage, and neat polish to leave your feet refreshed and soft."
  },
  {
    name: "Waxing",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    description:
      "Smooth, hygienic hair removal treatments designed for comfortable, long-lasting results."
  },
  {
    name: "Body Scrubbing",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    description:
      "Rejuvenating full-body exfoliation to buff away dull skin and restore softness, glow, and relaxation."
  },
  {
    name: "Wig Revamping",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80",
    description:
      "Deep cleansing, conditioning, detangling, styling, and reviving tired wigs so they look fresh and salon-finished."
  }
];

const servicesGrid = document.getElementById("servicesGrid");
const bookingForm = document.getElementById("bookingForm");
const requestTypeInput = document.getElementById("requestType");
const segButtons = document.querySelectorAll(".seg-btn");
const serviceSelect = document.getElementById("serviceSelect");
const serviceModeSelect = document.getElementById("serviceMode");
const serviceOptionGroup = document.getElementById("serviceOptionGroup");
const homeServiceFields = document.getElementById("homeServiceFields");
const generalScheduleFields = document.getElementById("generalScheduleFields");
const homeLocationInput = document.getElementById("homeLocation");
const googleMapsLinkInput = document.getElementById("googleMapsLink");
const useCurrentLocationBtn = document.getElementById("useCurrentLocationBtn");
const mapStatusText = document.getElementById("mapStatusText");
const previewMapLink = document.getElementById("previewMapLink");
const homeDateInput = document.getElementById("homeDate");
const homeTimeInput = document.getElementById("homeTime");
const preferredDateInput = document.getElementById("preferredDate");
const preferredTimeInput = document.getElementById("preferredTime");
const notesInput = document.getElementById("notes");
const formError = document.getElementById("formError");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function renderServices() {
  if (!servicesGrid) return;

  servicesGrid.innerHTML = SERVICES.map(
    (service) => `
      <article class="service-card">
        <div class="service-media">
          <img
            src="${service.image}"
            alt="${escapeAttr(service.name)} at Oasis Beauty Hub"
            loading="lazy"
            onerror="this.style.display='none'"
          />
        </div>
        <div class="service-body">
          <div>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
          </div>
          <div class="service-actions">
            <button
              type="button"
              class="btn-chip"
              onclick="preselectBooking('${escapeAttr(service.name)}', 'Salon Visit (Chitawira)')"
            >
              Book Service
            </button>
            <button
              type="button"
              class="btn-chip secondary"
              onclick="preselectPriceInquiry('${escapeAttr(service.name)}')"
            >
              Inquire Price
            </button>
          </div>
        </div>
      </article>
    `
  ).join("");
}

function escapeAttr(str) {
  return str.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
}

function setRequestType(type) {
  requestTypeInput.value = type;
  segButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.requestType === type);
  });

  const isPriceInquiry = type === "Price Charge Enquiry";
  serviceOptionGroup.style.display = isPriceInquiry ? "none" : "block";

  if (isPriceInquiry) {
    homeServiceFields.hidden = true;
    generalScheduleFields.style.display = "none";
  } else {
    updateScheduleVisibility();
  }
}

function updateScheduleVisibility() {
  if (requestTypeInput.value === "Price Charge Enquiry") {
    homeServiceFields.hidden = true;
    generalScheduleFields.style.display = "none";
    return;
  }

  const isHomeService = serviceModeSelect.value === "Home Service";
  homeServiceFields.hidden = !isHomeService;
  generalScheduleFields.style.display = isHomeService ? "none" : "grid";
}

function syncMapPreview() {
  const val = googleMapsLinkInput.value.trim();
  const addressVal = homeLocationInput.value.trim();

  if (val) {
    previewMapLink.href = val;
    previewMapLink.textContent = "Preview Attached Map Link \u2197";
    mapStatusText.textContent = "Google Maps link ready to send.";
  } else if (addressVal) {
    previewMapLink.href = `https://maps.google.com/?q=${encodeURIComponent(addressVal + ", Blantyre, Malawi")}`;
    previewMapLink.textContent = "Search Address on Google Maps \u2197";
    mapStatusText.textContent = "Tip: Paste a pin link or tap 'Use Current Pin'.";
  } else {
    previewMapLink.href = "https://maps.google.com/?q=Chitawira,+Blantyre,+Malawi";
    previewMapLink.textContent = "Open Google Maps \u2197";
    mapStatusText.textContent = "No map link attached yet.";
  }
}

useCurrentLocationBtn?.addEventListener("click", () => {
  if (!navigator.geolocation) {
    mapStatusText.textContent = "Geolocation is not supported on this browser. Paste a Google Maps link instead.";
    return;
  }

  useCurrentLocationBtn.disabled = true;
  useCurrentLocationBtn.textContent = "Locating...";
  mapStatusText.textContent = "Fetching your current coordinates...";

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      const mapUrl = `https://www.google.com/maps?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`;
      googleMapsLinkInput.value = mapUrl;
      mapStatusText.textContent = `Pin captured (${latitude.toFixed(4)}, ${longitude.toFixed(4)}).`;
      previewMapLink.href = mapUrl;
      previewMapLink.textContent = "View Your Pin on Google Maps \u2197";
      useCurrentLocationBtn.disabled = false;
      useCurrentLocationBtn.textContent = "Use Current Pin";
    },
    () => {
      mapStatusText.textContent = "Could not access GPS pin. Please allow location or paste a Google Maps link.";
      useCurrentLocationBtn.disabled = false;
      useCurrentLocationBtn.textContent = "Use Current Pin";
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});

googleMapsLinkInput?.addEventListener("input", syncMapPreview);
homeLocationInput?.addEventListener("input", syncMapPreview);

function scrollToBooking() {
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
}

window.preselectBooking = function (serviceName, mode = "Salon Visit (Chitawira)") {
  setRequestType("Appointment Booking");
  if ([...serviceSelect.options].some((opt) => opt.value === serviceName)) {
    serviceSelect.value = serviceName;
  }
  serviceModeSelect.value = mode;
  updateScheduleVisibility();
  scrollToBooking();
};

window.preselectPriceInquiry = function (serviceName) {
  setRequestType("Price Charge Enquiry");
  if ([...serviceSelect.options].some((opt) => opt.value === serviceName)) {
    serviceSelect.value = serviceName;
  }
  notesInput.placeholder = `Ask about price charges for ${serviceName} (salon, walk-in, or home service)...`;
  scrollToBooking();
};

segButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setRequestType(btn.dataset.requestType);
  });
});

serviceModeSelect.addEventListener("change", updateScheduleVisibility);

document.querySelectorAll(".select-mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    setRequestType("Appointment Booking");
    serviceModeSelect.value = btn.dataset.mode;
    updateScheduleVisibility();
    scrollToBooking();
  });
});

document.querySelectorAll(".select-inquiry-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    setRequestType("Price Charge Enquiry");
    scrollToBooking();
  });
});

navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  navLinks.classList.toggle("open");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

bookingForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.hidden = true;

  const requestType = requestTypeInput.value;
  const clientName = document.getElementById("clientName").value.trim();
  const clientPhone = document.getElementById("clientPhone").value.trim();
  const service = serviceSelect.value;
  const mode = serviceModeSelect.value;
  const homeLocation = homeLocationInput.value.trim();
  const googleMapsLink = googleMapsLinkInput.value.trim();
  const homeDate = homeDateInput.value;
  const homeTime = homeTimeInput.value;
  const preferredDate = preferredDateInput.value;
  const preferredTime = preferredTimeInput.value;
  const notes = notesInput.value.trim();

  if (!clientName) {
    showError("Please enter your full name.");
    return;
  }
  if (!clientPhone) {
    showError("Please enter your phone or WhatsApp number.");
    return;
  }
  if (!service) {
    showError("Please select a service.");
    return;
  }

  if (requestType === "Appointment Booking" && mode === "Home Service") {
    if (!homeLocation) {
      showError("Please enter your home or event address for the Home Service appointment.");
      homeLocationInput.focus();
      return;
    }
    if (!homeDate) {
      showError("Please choose a date for your Home Service appointment.");
      homeDateInput.focus();
      return;
    }
    if (!homeTime) {
      showError("Please choose a time for your Home Service appointment.");
      homeTimeInput.focus();
      return;
    }
  }

  const lines = [
    `*OASIS BEAUTY HUB (Chitawira, Blantyre)*`,
    `*Request:* ${requestType}`,
    `*Client Name:* ${clientName}`,
    `*Client Phone:* ${clientPhone}`,
    `*Service:* ${service}`
  ];

  if (requestType === "Appointment Booking") {
    lines.push(`*Option:* ${mode}`);
    if (mode === "Home Service") {
      lines.push(`*Home Service Location:* ${homeLocation}`);
      if (googleMapsLink) {
        lines.push(`*Google Maps Link:* ${googleMapsLink}`);
      }
      lines.push(`*Preferred Date:* ${homeDate}`);
      lines.push(`*Preferred Time:* ${homeTime}`);
    } else {
      if (preferredDate) lines.push(`*Preferred Date:* ${preferredDate}`);
      if (preferredTime) lines.push(`*Preferred Time:* ${preferredTime}`);
    }
  }

  if (notes) {
    lines.push(`*Notes / Price Questions:* ${notes}`);
  }

  const message = encodeURIComponent(lines.join("\n"));
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

function showError(msg) {
  formError.textContent = msg;
  formError.hidden = false;
  formError.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

renderServices();
updateScheduleVisibility();
syncMapPreview();