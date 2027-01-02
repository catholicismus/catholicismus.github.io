document.getElementById("securityPasswordInput");
        const errorEl = document.getElementById("securityLockError");

        setTimeout(() => input && input.focus(), 30);

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            if (input.value === PASSWORD) {
                overlay.remove();
                style.remove();
                document.documentElement.style.overflow = prevOverflow;
            } else {
                errorEl.textContent = "Incorrect password. Please try again.";
                input.value = "";
                input.focus();
            }
        });
    }

    function init() {
        if (document.body) {
            mountLockScreen();
        } else {
            document.addEventListener("DOMContentLoaded", mountLockScreen, { once: true });
        }
    }

    init();
})();