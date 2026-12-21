/* ==========================================================================
   Supabase Contact Form — Direct Message Drawer
   Uses modern publishable key with strict write-only RLS (INSERT only, no SELECT).
   Zero external dependencies · Works identically on Vercel & GitHub Pages.
   ========================================================================== */

const SUPABASE_CONFIG = {
  url: "https://ffwdhbkmueocbspsisgu.supabase.co",
  publishableKey: "sb_publishable_xH_1yrn6Kn4V5vpeMqhX9g_-uYsZtuG",
  table: "contact_messages"
};

(() => {
  const openBtn = document.getElementById("openContactBtn");
  const backdrop = document.getElementById("contactBackdrop");
  const closeBtn = document.getElementById("contactClose");
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("cfSubmit");
  const statusEl = document.getElementById("cfStatus");

  if (!openBtn || !backdrop || !form) return;

  const setStatus = (msg, kind = "") => {
    statusEl.textContent = msg;
    statusEl.className = "cf-status" + (kind ? " " + kind : "");
    statusEl.hidden = !msg;
  };

  const openDrawer = () => {
    backdrop.hidden = false;
    setStatus("");
    setTimeout(() => document.getElementById("cfName")?.focus(), 20);
  };

  const closeDrawer = () => {
    backdrop.hidden = true;
    openBtn.focus({ preventScroll: true });
  };

  openBtn.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeDrawer();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) closeDrawer();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatus("");

    // Bot honeypot — silently pretend success
    if (document.getElementById("cfWebsite")?.value.trim()) {
      form.reset();
      setStatus("Message sent. Thanks for reaching out!", "ok");
      return;
    }

    const name = document.getElementById("cfName").value.trim();
    const email = document.getElementById("cfEmail").value.trim();
    const message = document.getElementById("cfMessage").value.trim();

    if (name.length < 2) {
      setStatus("Please enter your name (at least 2 characters).", "err");
      document.getElementById("cfName").focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus("Please enter a valid email address.", "err");
      document.getElementById("cfEmail").focus();
      return;
    }
    if (message.length < 5) {
      setStatus("Please write a short message (at least 5 characters).", "err");
      document.getElementById("cfMessage").focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    try {
      const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.table}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_CONFIG.publishableKey,
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({
          name,
          email,
          message,
          source: location.hostname || "local"
        })
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      form.reset();
      setStatus("Message saved! Thanks for reaching out — I’ll reply soon.", "ok");
      const toastEl = document.getElementById("toast");
      if (toastEl) {
        toastEl.textContent = "Message sent to Anuraj";
        toastEl.hidden = false;
        setTimeout(() => { toastEl.hidden = true; }, 2600);
      }
    } catch (err) {
      setStatus(
        "Couldn’t send right now. Please email anurajsatav06@gmail.com directly instead.",
        "err"
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send message →";
    }
  });
})();
