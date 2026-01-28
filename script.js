
(() => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("contact-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    const to = "info@humanintelligence.it";
    const fullSubject = subject ? `[Website] ${subject}` : "[Website] Contatto";
    const body =
`Nome: ${name}
Email: ${email}

${message}`;

    const href = `mailto:${to}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;

    if (status) status.textContent = "Ho aperto la tua app email per inviare il messaggio.";
    form.reset();
  });
})();

(() => {

  const banner = document.getElementById("cookie-banner");
  const modal = document.getElementById("cookie-modal");
  const acceptBtn = document.getElementById("cookie-accept");
  const rejectBtn = document.getElementById("cookie-reject");
  const manageBtn = document.getElementById("cookie-manage");
  const modalClose = document.getElementById("cookie-modal-close");
  const modalSave = document.getElementById("cookie-modal-save");

  const COOKIE_CONSENT_KEY = "cookieConsent";
  const COOKIE_PREFERENCES_KEY = "cookiePreferences";

  function checkConsent() {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (consent) {
      banner.style.display = "none";
    } else {
      banner.style.display = "flex";
    }
  }

  function saveConsent(preferences) {
    localStorage.setItem(COOKIE_CONSENT_KEY, "true");
    localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(preferences));
    banner.style.display = "none";
    modal.style.display = "none";
  }

  acceptBtn.addEventListener("click", () => {
    const preferences = {
      essential: true,
      analytics: true,
      marketing: true
    };
    saveConsent(preferences);
  });

  rejectBtn.addEventListener("click", () => {
    const preferences = {
      essential: true,
      analytics: false,
      marketing: false
    };
    saveConsent(preferences);
  });


  manageBtn.addEventListener("click", () => {
    modal.style.display = "flex";
    const preferences = JSON.parse(localStorage.getItem(COOKIE_PREFERENCES_KEY)) || {
      essential: true,
      analytics: false,
      marketing: false
    };
    document.getElementById("cookie-analytics").checked = preferences.analytics;
    document.getElementById("cookie-marketing").checked = preferences.marketing;
  });

  modalClose.addEventListener("click", () => {
    modal.style.display = "none";
  });

  modalSave.addEventListener("click", () => {
    const preferences = {
      essential: true,
      analytics: document.getElementById("cookie-analytics").checked,
      marketing: document.getElementById("cookie-marketing").checked
    };
    saveConsent(preferences);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  checkConsent();
})();
