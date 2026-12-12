(function () {
  "use strict";

  const WAITLIST_ENDPOINT = "https://iiasaqvsindxswbhhfej.supabase.co/functions/v1/uoonlix-waitlist";

  const COPY = {
    en: {
      dir: "ltr",
      title: "UoonLiX | Early Access",
      eyebrow: "Early access",
      heroTitle: "Find the exact point where users get stuck.",
      heroSubHtml:
        'Most product friction hides in plain sight. <span dir="ltr" class="brand-inline">UoonLiX</span> turns a complex user journey into one clear answer: what matters, why it happens, and what is actually worth changing.',
      emailLabel: "Work or personal email",
      emailPlaceholder: "name@company.com",
      submitBtn: "Get early access",
      submitLoading: "Saving...",
      flowLabel: "Optional: what product or flow would you test first?",
      flowPlaceholder: "Optional: what product or flow would you test first?",
      microNote: "No spam. No launch-date promises. Just early access when your spot opens.",
      privacyNoteHtml: 'Privacy: Your email is used only for <span dir="ltr">UoonLiX</span> early access updates and is never shared or sold. Request removal anytime at <a href="mailto:hello@uoonlix.com" dir="ltr">hello@uoonlix.com</a>.',
      errorEmpty: "Please enter your email address.",
      errorInvalid: "Please enter a valid email address (for example, name@company.com).",
      errorNetwork: "Could not save right now. Please try again in a moment, or email hello@uoonlix.com.",
      confirmTitle: "You are on the early access list.",
      confirmTitleExisting: "You are already on the early access list.",
      confirmDetail: function (email, note, status) {
        if (status === "already_registered") {
          return note
            ? "Updated your note for " + email + ". We will reach out when early access opens."
            : "We already have " + email + " saved. We will reach out when early access opens.";
        }
        return note
          ? "Saved " + email + " with your note. We will reach out when early access opens."
          : "Saved " + email + ". We will reach out when early access opens.";
      },
      confirmReset: "Use another email",
      cards: [
        {
          title: "Clarity over noise",
          body: "Pinpoint the real point of friction instead of guessing through endless dashboards and opinions."
        },
        {
          title: "One focused move",
          body: "Know the single change worth testing first, instead of rebuilding everything at once."
        },
        {
          title: "Know when not to intervene",
          body: "Get an honest answer when no change is needed, or when more signal should come first."
        }
      ],
      footerContactLabel: "Questions?"
    },
    he: {
      dir: "rtl",
      title: "UoonLiX | גישה מוקדמת",
      eyebrow: "גישה מוקדמת",
      heroTitle: "לזהות בדיוק איפה המשתמשים נעצרים.",
      heroSubHtml:
        'החיכוך האמיתי במוצר מסתתר לרוב ממש מול העיניים. <span dir="ltr" class="brand-inline">UoonLiX</span> הופכת תהליך מורכב לתשובה אחת ברורה: מה באמת קורה, למה זה נעצר, ומה שווה לשנות.',
      emailLabel: "כתובת אימייל",
      emailPlaceholder: "name@company.com",
      submitBtn: "הרשמה לגישה מוקדמת",
      submitLoading: "שומר...",
      flowLabel: "אופציונלי: איזה מוצר או תהליך מעניין אותך לבדוק?",
      flowPlaceholder: "אופציונלי: איזה מוצר או תהליך מעניין אותך לבדוק?",
      microNote: "בלי ספאם ובלי הבטחות לתאריך השקה. נעדכן ברגע שתיפתח הגישה.",
      privacyNoteHtml: 'פרטיות: כתובת המייל משמשת אך ורק לעדכוני גישה מוקדמת ל-<span dir="ltr">UoonLiX</span>, ואינה נמכרת או מועברת לצד שלישי. ניתן לבקש הסרה בכל עת בכתובת <a href="mailto:hello@uoonlix.com" dir="ltr">hello@uoonlix.com</a>.',
      errorEmpty: "נא להזין כתובת אימייל.",
      errorInvalid: "נא להזין כתובת אימייל תקינה (לדוגמה, name@company.com).",
      errorNetwork: "לא הצלחנו לשמור כרגע. אפשר לנסות שוב בעוד רגע, או לכתוב ל-hello@uoonlix.com.",
      confirmTitle: "נרשמת בהצלחה לגישה מוקדמת.",
      confirmTitleExisting: "הכתובת הזו כבר ברשימה.",
      confirmDetail: function (email, note, status) {
        if (status === "already_registered") {
          return note
            ? "עדכנו את ההערה עבור " + email + ". נעדכן ברגע שתיפתח הגישה."
            : "הכתובת " + email + " כבר שמורה אצלנו. נעדכן ברגע שתיפתח הגישה.";
        }
        return note
          ? "הכתובת " + email + " נשמרה יחד עם ההערה שלך. נעדכן ברגע שתיפתח הגישה."
          : "הכתובת " + email + " נשמרה. נעדכן ברגע שתיפתח הגישה.";
      },
      confirmReset: "הרשמה עם כתובת אחרת",
      cards: [
        {
          title: "בהירות במקום רעש",
          body: "למקד את המבט בנקודת החיכוך האמיתית, במקום לנחש מתוך דאשבורדים ודעות."
        },
        {
          title: "צעד אחד מדויק",
          body: "לדעת מהו השינוי האחד ששווה לבדוק קודם, במקום להפוך את כל המוצר."
        },
        {
          title: "לדעת מתי לא להתערב",
          body: "לקבל תשובה כנה גם כשעדיף לא לשנות כלום, או כשעדיין חסר מידע לפני שזזים."
        }
      ],
      footerContactLabel: "לפניות:"
    }
  };

  let currentLang = "en";
  let lastErrorKey = null;
  let lastSubmission = null;
  let isSubmitting = false;

  const htmlEl = document.documentElement;
  const langButtons = Array.from(document.querySelectorAll("[data-lang-btn]"));
  const form = document.getElementById("early-access-form");
  const emailInput = document.getElementById("email-input");
  const flowInput = document.getElementById("flow-input");
  const hpInput = document.getElementById("website-hp");
  const submitBtn = document.getElementById("submit-btn");
  const feedbackEl = document.getElementById("form-feedback");
  const confirmEl = document.getElementById("form-confirmation");
  const confirmTitleEl = document.getElementById("confirm-title");
  const confirmDetailEl = document.getElementById("confirm-detail");
  const confirmResetBtn = document.getElementById("confirm-reset-btn");

  const els = {
    eyebrow: document.getElementById("eyebrow-text"),
    heroTitle: document.getElementById("hero-title"),
    heroSub: document.getElementById("hero-sub"),
    emailLabel: document.getElementById("email-label"),
    submitBtnText: document.getElementById("submit-btn-text"),
    flowLabel: document.getElementById("flow-label"),
    microNote: document.getElementById("form-micro-note"),
    privacyNote: document.getElementById("form-privacy-note"),
    footerContactLabel: document.getElementById("footer-contact-label"),
    cardTitles: [
      document.getElementById("card-1-title"),
      document.getElementById("card-2-title"),
      document.getElementById("card-3-title")
    ],
    cardBodies: [
      document.getElementById("card-1-body"),
      document.getElementById("card-2-body"),
      document.getElementById("card-3-body")
    ]
  };

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function renderConfirmation() {
    if (!lastSubmission) return;
    const t = COPY[currentLang];
    confirmTitleEl.textContent =
      lastSubmission.status === "already_registered"
        ? t.confirmTitleExisting
        : t.confirmTitle;
    confirmDetailEl.textContent = t.confirmDetail(
      lastSubmission.email,
      lastSubmission.note,
      lastSubmission.status
    );
    confirmResetBtn.textContent = t.confirmReset;
  }

  function applyLanguage(lang) {
    if (!COPY[lang]) return;
    currentLang = lang;
    const t = COPY[lang];

    htmlEl.lang = lang;
    htmlEl.dir = t.dir;
    document.title = t.title;

    langButtons.forEach(function (btn) {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    els.eyebrow.textContent = t.eyebrow;
    els.heroTitle.textContent = t.heroTitle;
    els.heroSub.innerHTML = t.heroSubHtml;
    els.emailLabel.textContent = t.emailLabel;
    emailInput.placeholder = t.emailPlaceholder;
    els.submitBtnText.textContent = isSubmitting ? t.submitLoading : t.submitBtn;
    els.flowLabel.textContent = t.flowLabel;
    flowInput.placeholder = t.flowPlaceholder;
    els.microNote.textContent = t.microNote;
    if (els.privacyNote) els.privacyNote.innerHTML = t.privacyNoteHtml;
    els.footerContactLabel.textContent = t.footerContactLabel;

    t.cards.forEach(function (card, idx) {
      if (els.cardTitles[idx]) els.cardTitles[idx].textContent = card.title;
      if (els.cardBodies[idx]) els.cardBodies[idx].textContent = card.body;
    });

    if (lastErrorKey && !feedbackEl.hidden) {
      feedbackEl.textContent = t[lastErrorKey] || "";
    }

    if (lastSubmission && !confirmEl.hidden) {
      renderConfirmation();
    }
  }

  function showError(key) {
    lastErrorKey = key;
    feedbackEl.textContent = COPY[currentLang][key] || "";
    feedbackEl.hidden = false;
    emailInput.setAttribute("aria-invalid", "true");
    emailInput.focus();
  }

  function clearError() {
    lastErrorKey = null;
    feedbackEl.textContent = "";
    feedbackEl.hidden = true;
    emailInput.removeAttribute("aria-invalid");
  }

  function setLoading(loading) {
    isSubmitting = loading;
    submitBtn.disabled = loading;
    emailInput.disabled = loading;
    flowInput.disabled = loading;
    els.submitBtnText.textContent = loading
      ? COPY[currentLang].submitLoading
      : COPY[currentLang].submitBtn;
  }

  async function submitEarlyAccess(email, note) {
    setLoading(true);
    try {
      const resp = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          note: note,
          lang: currentLang,
          source: window.location.origin || "preview",
          website: hpInput ? hpInput.value : ""
        })
      });

      const data = await resp.json().catch(function () {
        return { ok: false };
      });

      if (!resp.ok || !data.ok) {
        showError(data.error === "invalid_email" ? "errorInvalid" : "errorNetwork");
        return;
      }

      lastSubmission = {
        email: email,
        note: note,
        status: data.status || "registered"
      };
      renderConfirmation();
      form.hidden = true;
      confirmEl.hidden = false;
    } catch (_err) {
      showError("errorNetwork");
    } finally {
      setLoading(false);
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  emailInput.addEventListener("input", function () {
    if (!feedbackEl.hidden) {
      clearError();
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (isSubmitting) return;
    const email = emailInput.value.trim();
    const note = flowInput.value.trim();

    if (!email) {
      showError("errorEmpty");
      return;
    }

    if (!isValidEmail(email)) {
      showError("errorInvalid");
      return;
    }

    clearError();
    submitEarlyAccess(email, note);
  });

  confirmResetBtn.addEventListener("click", function () {
    lastSubmission = null;
    form.reset();
    clearError();
    confirmEl.hidden = true;
    form.hidden = false;
    emailInput.focus();
  });

  applyLanguage("en");
})();
