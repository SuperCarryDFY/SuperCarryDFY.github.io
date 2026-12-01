(function () {
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(textarea);
      }
    });
  }

  document.addEventListener("click", function (event) {
    var toggleBtn = event.target.closest(".pub-link--bibtex");
    if (toggleBtn) {
      var targetId = toggleBtn.getAttribute("aria-controls");
      var panel = targetId && document.getElementById(targetId);
      if (!panel) return;
      var willOpen = panel.hasAttribute("hidden");
      if (willOpen) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
      toggleBtn.setAttribute("aria-expanded", String(willOpen));
      toggleBtn.classList.toggle("is-active", willOpen);
      return;
    }

    var copyBtn = event.target.closest(".publication__bibtex-copy");
    if (copyBtn) {
      var container = copyBtn.closest(".publication__bibtex");
      var code = container && container.querySelector("code");
      if (!code) return;
      copyText(code.textContent).then(function () {
        var label = copyBtn.querySelector("span");
        if (label) label.textContent = "Copied";
        copyBtn.classList.add("is-copied");
        window.setTimeout(function () {
          if (label) label.textContent = "Copy";
          copyBtn.classList.remove("is-copied");
        }, 1800);
      });
    }
  });
})();
