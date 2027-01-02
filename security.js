(function () {
  var PASSWORD = "akilan-1-2-3";
  var LOCK_ID = "catholicismus-gate-overlay";
  var STYLE_ID = "catholicismus-gate-style";
  var MAX_ATTEMPTS = 5;
  var attempts = 0;
  var prevHtmlOverflow = "";
  var prevBodyOverflow = "";

  function hideDocumentContent(hide) {
    var body = document.body;
    if (!body) return;
    Array.prototype.forEach.call(body.children, function (el) {
      if (el.id === LOCK_ID) return;
      if (hide) {
        if (el.dataset.prevDisplay === undefined) {
          el.dataset.prevDisplay = el.style.display || "";
        }
        el.style.display = "none";
      } else if (el.dataset.prevDisplay !== undefined) {
        el.style.display = el.dataset.prevDisplay;
        delete el.dataset.prevDisplay;
      }
    });
  }

  function mountGate() {
    if (document.getElementById(LOCK_ID)) return;

    prevHtmlOverflow = document.documentElement.style.overflow;
    prevBodyOverflow = document.body ? document.body.style.overflow : "";
    document.documentElement.style.overflow = "hidden";
    if (document.body) {
      document.body.style.overflow = "hidden";
    }
    hideDocumentContent(true);

    if (!document.getElementById(STYLE_ID)) {
      var style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = [
        "#" + LOCK_ID + " {",
        "  position: fixed;",
        "  inset: 0;",
        "  z-index: 2147483647;",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: center;",
        "  padding: 24px;",
        "  background: radial-gradient(circle at top, #2a1213 0%, #171310 65%, #110e0c 100%);",
        "  font-family: Georgia, 'Times New Roman', serif;",
        "  color: #2b2118;",
        "}",
        "#" + LOCK_ID + " .cg-panel {",
        "  width: 100%;",
        "  max-width: 430px;",
        "  background: #f4f1ea;",
        "  border: 2px solid #d4af37;",
        "  border-top: 7px solid #630e10;",
        "  border-radius: 12px;",
        "  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);",
        "  overflow: hidden;",
        "}",
        "#" + LOCK_ID + " .cg-head {",
        "  background: #630e10;",
        "  color: #f4f1ea;",
        "  padding: 20px 24px 18px;",
        "  border-bottom: 3px solid #d4af37;",
        "  text-align: center;",
        "}",
        "#" + LOCK_ID + " .cg-eyebrow {",
        "  font-family: ui-sans-serif, system-ui, sans-serif;",
        "  font-size: 11px;",
        "  letter-spacing: 0.16em;",
        "  text-transform: uppercase;",
        "  color: #d4af37;",
        "  margin: 0 0 6px;",
        "}",
        "#" + LOCK_ID + " .cg-title {",
        "  margin: 0;",
        "  font-size: 22px;",
        "  font-weight: 700;",
        "  color: #fff;",
        "}",
        "#" + LOCK_ID + " .cg-body {",
        "  padding: 24px;",
        "}",
        "#" + LOCK_ID + " .cg-copy {",
        "  margin: 0 0 18px;",
        "  font-family: ui-sans-serif, system-ui, sans-serif;",
        "  font-size: 13.5px;",
        "  line-height: 1.55;",
        "  color: #524336;",
        "  text-align: center;",
        "}",
        "#" + LOCK_ID + " .cg-label {",
        "  display: block;",
        "  margin-bottom: 6px;",
        "  font-family: ui-sans-serif, system-ui, sans-serif;",
        "  font-size: 12px;",
        "  font-weight: 700;",
        "  letter-spacing: 0.04em;",
        "  text-transform: uppercase;",
        "  color: #630e10;",
        "}",
        "#" + LOCK_ID + " .cg-input-wrap {",
        "  position: relative;",
        "  display: flex;",
        "  align-items: center;",
        "  margin-bottom: 14px;",
        "}",
        "#" + LOCK_ID + " .cg-input {",
        "  width: 100%;",
        "  box-sizing: border-box;",
        "  padding: 12px 74px 12px 14px;",
        "  font-family: ui-sans-serif, system-ui, sans-serif;",
        "  font-size: 15px;",
        "  color: #1e1b18;",
        "  background: #fff;",
        "  border: 1.5px solid #cfc5b4;",
        "  border-radius: 8px;",
        "  outline: none;",
        "  transition: border-color 0.15s ease, box-shadow 0.15s ease;",
        "}",
        "#" + LOCK_ID + " .cg-input:focus {",
        "  border-color: #d4af37;",
        "  box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.25);",
        "}",
        "#" + LOCK_ID + " .cg-toggle {",
        "  position: absolute;",
        "  right: 8px;",
        "  padding: 5px 9px;",
        "  font-family: ui-sans-serif, system-ui, sans-serif;",
        "  font-size: 11.5px;",
        "  font-weight: 600;",
        "  color: #630e10;",
        "  background: #f4f1ea;",
        "  border: 1px solid #d6cbb8;",
        "  border-radius: 6px;",
        "  cursor: pointer;",
        "}",
        "#" + LOCK_ID + " .cg-toggle:hover {",
        "  background: #ebe3d3;",
        "}",
        "#" + LOCK_ID + " .cg-submit {",
        "  width: 100%;",
        "  padding: 12px 16px;",
        "  font-family: Georgia, 'Times New Roman', serif;",
        "  font-size: 15px;",
        "  font-weight: 700;",
        "  color: #d4af37;",
        "  background: #630e10;",
        "  border: 2px solid #d4af37;",
        "  border-radius: 8px;",
        "  cursor: pointer;",
        "  transition: background-color 0.15s ease, transform 0.15s ease;",
        "}",
        "#" + LOCK_ID + " .cg-submit:hover {",
        "  background: #7c1417;",
        "}",
        "#" + LOCK_ID + " .cg-submit:disabled {",
        "  opacity: 0.6;",
        "  cursor: not-allowed;",
        "}",
        "#" + LOCK_ID + " .cg-denied {",
        "  display: none;",
        "  margin-top: 16px;",
        "  padding: 12px 14px;",
        "  border-radius: 8px;",
        "  background: #fdf2f2;",
        "  border: 1px solid #e2b4b4;",
        "  border-left: 4px solid #a31a1a;",
        "  font-family: ui-sans-serif, system-ui, sans-serif;",
        "}",
        "#" + LOCK_ID + " .cg-denied.is-visible {",
        "  display: block;",
        "}",
        "#" + LOCK_ID + " .cg-denied-title {",
        "  margin: 0 0 3px;",
        "  font-size: 12.5px;",
        "  font-weight: 700;",
        "  letter-spacing: 0.06em;",
        "  text-transform: uppercase;",
        "  color: #a31a1a;",
        "}",
        "#" + LOCK_ID + " .cg-denied-msg {",
        "  margin: 0;",
        "  font-size: 12.5px;",
        "  line-height: 1.45;",
        "  color: #5c2222;",
        "}",
        "#" + LOCK_ID + " .cg-foot {",
        "  padding: 12px 24px;",
        "  background: #ebe5d8;",
        "  border-top: 1px solid #d6cbb8;",
        "  font-family: ui-sans-serif, system-ui, sans-serif;",
        "  font-size: 11.5px;",
        "  color: #6b5b4b;",
        "  text-align: center;",
        "}"
      ].join("\n");
      document.head.appendChild(style);
    }

    var overlay = document.createElement("div");
    overlay.id = LOCK_ID;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "cgTitle");

    overlay.innerHTML = [
      '<div class="cg-panel">',
      '  <div class="cg-head">',
      '    <p class="cg-eyebrow">Catholicismus Developer Portal</p>',
      '    <h1 id="cgTitle" class="cg-title">Restricted Access</h1>',
      '  </div>',
      '  <div class="cg-body">',
      '    <p class="cg-copy">Enter the developer passkey to unlock the Eucharistic Miracle HTML Generator.</p>',
      '    <form id="cgForm" autocomplete="off" novalidate>',
      '      <label class="cg-label" for="cgInput">Passkey</label>',
      '      <div class="cg-input-wrap">',
      '        <input id="cgInput" class="cg-input" type="password" placeholder="Enter passkey" required />',
      '        <button id="cgToggle" class="cg-toggle" type="button" aria-pressed="false">Show</button>',
      '      </div>',
      '      <button id="cgSubmit" class="cg-submit" type="submit">Unlock Workspace</button>',
      '    </form>',
      '    <div id="cgDenied" class="cg-denied" role="alert" aria-live="assertive">',
      '      <p class="cg-denied-title">Access Denied</p>',
      '      <p id="cgDeniedMsg" class="cg-denied-msg">Invalid passkey. Please verify your credentials and try again.</p>',
      '    </div>',
      '  </div>',
      '  <div class="cg-foot">catholicismus.github.io &bull; Prompted on every session</div>',
      '</div>'
    ].join("");

    document.body.appendChild(overlay);

    var form = document.getElementById("cgForm");
    var input = document.getElementById("cgInput");
    var toggle = document.getElementById("cgToggle");
    var submitBtn = document.getElementById("cgSubmit");
    var deniedBox = document.getElementById("cgDenied");
    var deniedMsg = document.getElementById("cgDeniedMsg");

    setTimeout(function () {
      if (input) input.focus();
    }, 20);

    toggle.addEventListener("click", function () {
      var showing = input.type === "text";
      input.type = showing ? "password" : "text";
      toggle.textContent = showing ? "Show" : "Hide";
      toggle.setAttribute("aria-pressed", showing ? "false" : "true");
      input.focus();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (attempts >= MAX_ATTEMPTS) return;

      if (input.value === PASSWORD) {
        hideDocumentContent(false);
        document.documentElement.style.overflow = prevHtmlOverflow;
        if (document.body) {
          document.body.style.overflow = prevBodyOverflow;
        }
        overlay.remove();
        var styleEl = document.getElementById(STYLE_ID);
        if (styleEl) styleEl.remove();
      } else {
        attempts += 1;
        var remaining = MAX_ATTEMPTS - attempts;
        deniedBox.classList.add("is-visible");
        if (remaining > 0) {
          deniedMsg.textContent =
            "Invalid passkey. " +
            remaining +
            (remaining === 1 ? " attempt" : " attempts") +
            " remaining before temporary lock.";
        } else {
          deniedMsg.textContent =
            "Maximum attempts reached. Reload the page to request access again.";
          input.disabled = true;
          toggle.disabled = true;
          submitBtn.disabled = true;
        }
        input.value = "";
        input.focus();
      }
    });
  }

  if (document.body) {
    mountGate();
  } else {
    document.addEventListener("DOMContentLoaded", mountGate, { once: true });
  }
})();
