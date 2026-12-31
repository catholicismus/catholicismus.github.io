(function() {
    const iconLinks = [
        { rel: 'icon', href: 'https://catholicismus.github.io/favicon.ico', sizes: 'any' },
        { rel: 'icon', type: 'image/png', href: 'https://catholicismus.github.io/favicon.png', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: 'https://catholicismus.github.io/favicon.png' }
    ];

    iconLinks.forEach(attrs => {
        const link = document.createElement('link');
        Object.keys(attrs).forEach(key => link.setAttribute(key, attrs[key]));
        document.head.appendChild(link);
    });
})();

// Catholicismus First-Load Screen & Background Prefetcher
(function () {
    const injectLoader = () => {
        if (!document.body) return;

        const style = document.createElement("style");
        style.innerHTML = `
            #catholicismus-loader {
                position: fixed;
                inset: 0;
                background: radial-gradient(circle at center, #fdfbf7 0%, #f3ead8 100%);
                color: #5c1a1b;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                z-index: 2000000;
                font-family: Georgia, "Times New Roman", serif;
                transition: opacity 0.45s ease, visibility 0.45s ease;
            }

            #catholicismus-loader.fade-out {
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
            }

            .loader-cross {
                font-size: 2.6rem;
                color: #b8860b;
                margin-bottom: 12px;
                animation: gentlePulse 1.8s infinite ease-in-out;
            }

            .loader-title {
                font-size: 1.5rem;
                letter-spacing: 0.14em;
                text-transform: uppercase;
                font-weight: bold;
                color: #5c1a1b;
                margin-bottom: 6px;
            }

            .loader-subtitle {
                font-size: 0.9rem;
                font-style: italic;
                color: #7a5c3c;
                margin-bottom: 20px;
            }

            .loader-bar-wrap {
                width: 220px;
                height: 4px;
                background: rgba(184, 134, 11, 0.22);
                border-radius: 4px;
                overflow: hidden;
            }

            .loader-bar-fill {
                height: 100%;
                width: 0%;
                background: linear-gradient(90deg, #8b1e1e, #d4af37);
                transition: width 0.25s ease;
            }

            @keyframes gentlePulse {
                0%, 100% { transform: scale(1); opacity: 0.85; }
                50% { transform: scale(1.08); opacity: 1; }
            }
        `;
        document.head.appendChild(style);

        const loader = document.createElement("div");
        loader.id = "catholicismus-loader";
        loader.setAttribute("aria-live", "polite");
        loader.innerHTML = `
            <div class="loader-cross" aria-hidden="true">&#10013;</div>
            <div class="loader-title">Catholicismus</div>
            <div class="loader-subtitle">Eucharistic Miracles, Saints &amp; Sacred Tradition</div>
            <div class="loader-bar-wrap">
                <div class="loader-bar-fill" id="catholicismus-bar"></div>
            </div>
        `;
        document.body.prepend(loader);

        const bar = document.getElementById("catholicismus-bar");
        let progress = 15;
        if (bar) bar.style.width = progress + "%";

        const tick = setInterval(() => {
            if (progress < 85) {
                progress += Math.random() * 15;
                if (bar) bar.style.width = Math.min(progress, 85) + "%";
            }
        }, 180);

        const finishLoader = () => {
            clearInterval(tick);
            if (bar) bar.style.width = "100%";
            setTimeout(() => {
                if (loader) {
                    loader.classList.add("fade-out");
                    setTimeout(() => loader.remove(), 500);
                }
            }, 250);
        };

        if (document.readyState === "complete") {
            finishLoader();
        } else {
            window.addEventListener("load", finishLoader, { once: true });
            setTimeout(finishLoader, 4000);
        }
    };

    if (document.body) {
        injectLoader();
    } else {
        document.addEventListener("DOMContentLoaded", injectLoader, { once: true });
    }

    window.addEventListener("load", () => {
        const preloadInBackground = () => {
            // Replace these paths with the exact image filenames in your GitHub repository
            const extraAssets = [
                "images/eucharistic-miracles.jpg",
                "images/saints.jpg",
                "images/bible-verses.jpg",
                "images/mother-mary.jpg"
            ];

            extraAssets.forEach((src) => {
                const img = new Image();
                img.decoding = "async";
                img.src = src;
            });

            const seen = new Set();
            document.querySelectorAll("a[href]").forEach((anchor) => {
                const url = anchor.href;
                if (
                    url.startsWith(window.location.origin) &&
                    !url.includes("#") &&
                    url !== window.location.href &&
                    !seen.has(url)
                ) {
                    seen.add(url);
                    const link = document.createElement("link");
                    link.rel = "prefetch";
                    link.href = url;
                    document.head.appendChild(link);
                }
            });
        };

        if ("requestIdleCallback" in window) {
            requestIdleCallback(preloadInBackground, { timeout: 2000 });
        } else {
            setTimeout(preloadInBackground, 400);
        }
    });
})();

(function() {
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
    document.head.appendChild(script);

    // கூகுள் டிரான்ஸ்லேட் ஸ்கிரிப்ட்
    const transScript = document.createElement('script');
    transScript.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.head.appendChild(transScript);

    window.googleTranslateElementInit = () => {
        new google.translate.TranslateElement({pageLanguage: 'en'}, 'google_translate_element');
    };

    script.onload = () => {
        const style = document.createElement('style');
        style.innerHTML = `
            .menu-container { position: fixed; bottom: 30px; right: 30px; z-index: 99999; display: flex; flex-direction: column; gap: 12px; align-items: center; }
            .main-btn { width: 60px; height: 60px; border-radius: 50%; background: #d4af37; color: #630e10; border: 3px solid white; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.3); transition: transform 0.2s; }
            .main-btn:active { transform: scale(0.9); }
            .sub-menu { display: none; flex-direction: column; gap: 10px; margin-bottom: 5px; }
            .sub-btn { width: 50px; height: 50px; border-radius: 50%; border: none; background: #fff; color: #8b0000; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 5px rgba(0,0,0,0.2); transition: transform 0.2s; }
            .sub-btn:active { transform: scale(0.9); }
            
            /* Pop-up Box */
            .overlay { position: fixed; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.6); display:none; justify-content:center; align-items:center; z-index: 100000; }
            .popup { background: white; padding: 20px; border-radius: 10px; text-align: center; color: #333; }
            .popup-btns { margin-top: 15px; display: flex; gap: 20px; justify-content: center; }
            .p-btn { padding: 8px 20px; cursor: pointer; border: none; border-radius: 5px; font-weight: bold; }
            
            /* Translate Box */
            #google_translate_element { margin-top: 15px; }
        `;
        document.head.appendChild(style);

        const container = document.createElement('div');
        container.className = 'menu-container';
        container.innerHTML = `
            <div id="subMenu" class="sub-menu">
                <button class="sub-btn" onclick="playSound(this)" title="Audio"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg></button>
                <button class="sub-btn" onclick="confirmDownload()" title="Download"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"/></svg></button>
                <button class="sub-btn" onclick="sharePage()" title="Share"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg></button>
                <button class="sub-btn" onclick="showTranslate()" title="Translate"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04z"/></svg></button>
            </div>
            <button class="main-btn" onclick="toggleMenu()"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.63l-1.92-3.33c-.12-.22-.38-.31-.61-.22l-2.38.96c-.5-.38-1.03-.7-1.6-.96l-.36-2.52c-.04-.24-.25-.42-.5-.42h-3.84c-.26 0-.47.18-.5.42l-.36 2.52c-.57.26-1.1.59-1.6.96l-2.38-.96c-.24-.1-.5-.01-.61.22l-1.92 3.33c-.11.22-.06.49.12.63l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.63l1.92 3.33c.12.22.38.31.61.22l2.38-.96c.5.38 1.03.7 1.6.96l.36 2.52c.04.24.25.42.5.42h3.84c.26 0 .47-.18.5-.42l.36-2.52c.57-.26 1.1-.59 1.6-.96l2.38.96c.24.1.5.01.61-.22l1.92-3.33c.11-.22.06-.49-.12-.63l-2.03-1.58zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/></svg></button>
        `;
        document.body.appendChild(container);

        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.innerHTML = `
            <div class="popup" id="mainPopup">
                <p>Do you want to download this page as a picture?</p>
                <div class="popup-btns">
                    <button class="p-btn" style="background:#d4af37; color:white;" onclick="downloadPage()">Yes</button>
                    <button class="p-btn" style="background:#8b0000; color:white;" onclick="closePopup()">No</button>
                </div>
            </div>
            <div class="popup" id="translatePopup" style="display:none;">
                <p>Select Language</p>
                <div id="google_translate_element"></div>
                <div class="popup-btns">
                    <button class="p-btn" style="background:#8b0000; color:white;" onclick="closePopup()">Close</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        window.toggleMenu = () => {
            const menu = document.getElementById('subMenu');
            menu.style.display = (menu.style.display === 'flex') ? 'none' : 'flex';
        };

        window.showTranslate = () => {
            document.getElementById('mainPopup').style.display = 'none';
            document.getElementById('translatePopup').style.display = 'block';
            overlay.style.display = 'flex';
        };

        let currentAudio = null;
        let isPlaying = false;

        window.playSound = (btn) => {
            if (isPlaying) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
                if (btn) {
                    btn.style.backgroundColor = "#fff";
                    btn.style.color = "#8b0000";
                }
                isPlaying = false;
            } else {
                if (!currentAudio) {
                    currentAudio = new Audio('sound.mp3');
                    currentAudio.loop = true;
                }
                currentAudio.play();
                if (btn) {
                    btn.style.backgroundColor = "#d4af37";
                    btn.style.color = "#fff";
                }
                isPlaying = true;
            }
        };

        window.confirmDownload = () => {
            document.getElementById('mainPopup').style.display = 'block';
            document.getElementById('translatePopup').style.display = 'none';
            overlay.style.display = 'flex';
        };
        
        window.closePopup = () => overlay.style.display = 'none';

        window.downloadPage = async () => {
            closePopup();
            const menu = document.querySelector('.menu-container');
            menu.style.display = 'none';
            const canvas = await html2canvas(document.body);
            menu.style.display = 'flex';
            const link = document.createElement('a');
            link.download = 'catholicism.jpg';
            link.href = canvas.toDataURL("image/jpeg");
            link.click();
        };

        window.sharePage = async () => {
            const menu = document.querySelector('.menu-container');
            menu.style.display = 'none';
            const canvas = await html2canvas(document.body);
            menu.style.display = 'flex';
            canvas.toBlob(async (blob) => {
                const file = new File([blob], "page.jpg", { type: "image/jpeg" });
                if (navigator.canShare) await navigator.share({ files: [file] });
            });
        };
    };
})();

document.addEventListener("DOMContentLoaded", function() {
    let target = document.querySelector("footer");
    if (!target) { target = document.body; }

    const disclaimer = document.createElement("p");
    disclaimer.style.fontSize = "0.75rem";
    disclaimer.style.color = "#666";
    disclaimer.style.textAlign = "center";
    disclaimer.style.marginTop = "40px";
    disclaimer.style.padding = "20px";
    disclaimer.style.borderTop = "1px solid #ddd"; 
    disclaimer.innerHTML = `
        Image Disclaimer: This website is a non-profit, educational project. 
        Images are used for informational purposes. If you are the owner of an image 
        and would like it removed or credited differently, please 
        <a href="mailto:arulsheela360@gmail.com" style="color: #666; text-decoration: underline;">contact me</a>.
    `;
    target.appendChild(disclaimer);

    const style = document.createElement('style');
    style.innerHTML = `:focus { outline: 4px solid #d4af37 !important; border-radius: 5px; }`;
    document.head.appendChild(style);

    document.querySelectorAll('a, button').forEach(el => {
        if (!el.getAttribute('aria-label')) {
            el.setAttribute('aria-label', el.innerText.trim() || el.title || 'Interactive element');
        }
    });
});
// Happy New Year Confetti Effect (Google-style)
(function () {
    const startNewYearEffect = () => {
        if (!document.body) return;

        // 1. Add the banner styling
        const style = document.createElement("style");
        style.innerHTML = `
            #ny-canvas {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 999999;
            }
            #ny-banner {
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: #630e10;
                color: #d4af37;
                border: 2px solid #d4af37;
                padding: 12px 24px;
                border-radius: 30px;
                font-family: Georgia, serif;
                font-size: 1.1rem;
                font-weight: bold;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.35);
                z-index: 1000000;
                display: flex;
                align-items: center;
                gap: 12px;
                animation: nySlideDown 0.6s ease;
            }
            #ny-close {
                background: transparent;
                border: none;
                color: #ffffff;
                font-size: 1.2rem;
                cursor: pointer;
                padding: 0 4px;
            }
            @keyframes nySlideDown {
                from { top: -60px; opacity: 0; }
                to { top: 20px; opacity: 1; }
            }
        `;
        document.head.appendChild(style);

        // 2. Create the floating banner
        const banner = document.createElement("div");
        banner.id = "ny-banner";
        banner.innerHTML = `
            <span>✨ Happy New Year 2027! ✨</span>
            <button id="ny-close" aria-label="Close greeting">&times;</button>
        `;
        document.body.appendChild(banner);

        document.getElementById("ny-close").onclick = () => {
            banner.remove();
            canvas.remove();
        };

        // 3. Create the confetti canvas
        const canvas = document.createElement("canvas");
        canvas.id = "ny-canvas";
        document.body.appendChild(canvas);
        const ctx = canvas.getContext("2d");

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const colors = ["#d4af37", "#ffd700", "#ffffff", "#a31a1a", "#ff4d4d", "#4da6ff"];
        const pieces = [];
        const totalPieces = 120;

        for (let i = 0; i < totalPieces; i++) {
            pieces.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                w: Math.random() * 10 + 5,
                h: Math.random() * 6 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                speedY: Math.random() * 3 + 2,
                speedX: Math.random() * 2 - 1,
                angle: Math.random() * 360,
                spin: Math.random() * 6 - 3
            });
        }

        let startTime = Date.now();
        const duration = 8000; // Runs for 8 seconds

        const animate = () => {
            const elapsed = Date.now() - startTime;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            pieces.forEach((p) => {
                p.y += p.speedY;
                p.x += p.speedX;
                p.angle += p.spin;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.angle * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = elapsed > duration - 2000 ? Math.max(0, (duration - elapsed) / 2000) : 1;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });

            if (elapsed < duration) {
                requestAnimationFrame(animate);
            } else {
                canvas.remove();
            }
        };
        animate();

        // Auto-hide the banner after 10 seconds
        setTimeout(() => {
            if (banner) banner.remove();
        }, 10000);
    };

    if (document.body) {
        startNewYearEffect();
    } else {
        document.addEventListener("DOMContentLoaded", startNewYearEffect, { once: true });
    }
})();
