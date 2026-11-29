(() => {
  "use strict";
  const headline = "This Domain Takeover by Junior Yasin";
  const typed = document.getElementById("typed-title");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;

  // Type the headline once, then leave it visible with a blinking cursor.
  function typeHeadline() {
    if (reducedMotion) {
      typed.textContent = headline;
      return;
    }
    typed.textContent = headline.slice(0, index);
    if (index < headline.length) {
      index += 1;
      window.setTimeout(typeHeadline, index < 7 ? 105 : 58);
    }
  }
  typeHeadline();

  const toast = document.getElementById("toast");
  const copyButton = document.getElementById("copy-email");
  const email = "supportbot@duck.com";
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
  }

  copyButton.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement("textarea");
        helper.value = email;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        const copied = document.execCommand("copy");
        helper.remove();
        if (!copied) throw new Error("Clipboard unavailable");
      }
      showToast("EMAIL ADDRESS COPIED");
    } catch {
      showToast("COPY UNAVAILABLE — " + email);
    }
  });
})();
