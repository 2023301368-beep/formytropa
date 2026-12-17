
document.addEventListener("DOMContentLoaded", () => {
    console.log("💛 Mika Ella Website initializing...");

    /* =====================================
       CURSOR GLOW
    ===================================== */

    const glow = document.getElementById("cursorGlow");

    if (glow) {
        document.addEventListener("mousemove", (event) => {
            glow.style.left = `${event.clientX}px`;
            glow.style.top = `${event.clientY}px`;
        });
    }

    /* =====================================
       FALLING RUBBER DUCKS
    ===================================== */

    const duckContainer = document.getElementById("blossoms");
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function createDuck() {
        if (!duckContainer || prefersReducedMotion) return;

        const duck = document.createElement("div");
        duck.className = "duck";
        duck.textContent = "🦆";
        duck.setAttribute("aria-hidden", "true");

        const size = Math.random() * 18 + 22;
        const duration = Math.random() * 5 + 7;

        duck.style.left = `${Math.random() * 100}vw`;
        duck.style.fontSize = `${size}px`;
        duck.style.animationDuration = `${duration}s`;
        duck.style.opacity = `${Math.random() * 0.4 + 0.6}`;

        duckContainer.appendChild(duck);

        window.setTimeout(() => duck.remove(), duration * 1000 + 500);
    }

    if (duckContainer && !prefersReducedMotion) {
        createDuck();
        window.setInterval(createDuck, 900);
    }

    /* =====================================
       SCROLL REVEAL
    ===================================== */

    const sections = document.querySelectorAll(
        "#gallery, #promise, #ending"
    );

    function revealSections() {
        sections.forEach((section) => {
            const position = section.getBoundingClientRect().top;

            if (position < window.innerHeight - 100) {
                section.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", revealSections, { passive: true });
    revealSections();

    /* =====================================
       LOVE LETTER
    ===================================== */

    const letterBox = document.querySelector(".letter-box");

    if (letterBox) {
        letterBox.addEventListener("click", () => {
            letterBox.classList.toggle("open");
        });
    }

    /* =====================================
       MUSIC PLAYER
    ===================================== */

    const music = document.getElementById("music");
    const musicButton = document.getElementById("musicButton");

    if (music && musicButton) {
        musicButton.addEventListener("click", async () => {
            try {
                if (music.paused) {
                    await music.play();

                    musicButton.textContent = "⏸️ Playing";
                    musicButton.classList.add("playing");
                } else {
                    music.pause();

                    musicButton.textContent = "🎵 A Song for You";
                    musicButton.classList.remove("playing");
                }
            } catch (error) {
                console.error("Music playback error:", error);
                musicButton.textContent = "⚠️ Music unavailable";
            }
        });

        music.addEventListener("ended", () => {
            musicButton.textContent = "🎵 A Song for You";
            musicButton.classList.remove("playing");
        });

        music.addEventListener("pause", () => {
            if (musicButton.textContent === "⏸️ Playing") {
                musicButton.textContent = "🎵 A Song for You";
                musicButton.classList.remove("playing");
            }
        });
    }

    /* =====================================
       HERO TYPEWRITER
    ===================================== */

    const title = document.querySelector(".hero h1");

    if (title && !prefersReducedMotion) {
        const originalText = title.textContent.trim();

        title.textContent = "";
        let index = 0;

        function typeWriter() {
            if (index < originalText.length) {
                title.textContent += originalText.charAt(index);
                index++;
                window.setTimeout(typeWriter, 100);
            }
        }

        typeWriter();
    }

    /* =====================================
       IMAGE VIEWER
    ===================================== */

    const galleryImages = document.querySelectorAll(".gallery img");

    galleryImages.forEach((image) => {
        image.style.cursor = "pointer";

        image.addEventListener("click", () => {
            // Close an existing viewer before opening another.
            document.querySelector(".imageViewer")?.remove();

            const viewer = document.createElement("div");
            viewer.className = "imageViewer";

            const bigImage = document.createElement("img");
            bigImage.src = image.src;
            bigImage.alt = image.alt || "Memory photo";

            viewer.appendChild(bigImage);
            document.body.appendChild(viewer);

            viewer.addEventListener("click", () => viewer.remove());

            // Allow Escape to close the image viewer.
            function closeOnEscape(event) {
                if (event.key === "Escape") {
                    viewer.remove();
                    document.removeEventListener("keydown", closeOnEscape);
                }
            }

            document.addEventListener("keydown", closeOnEscape);

            viewer.addEventListener("click", () => {
                document.removeEventListener("keydown", closeOnEscape);
            }, { once: true });
        });
    });

    /* =====================================
       SPARKLE AND HEART CLICK EFFECTS
    ===================================== */

    document.addEventListener("click", (event) => {
        // Don't create effects when clicking the image viewer background.
        if (event.target.closest(".imageViewer")) return;

        const sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.style.left = `${event.clientX}px`;
        sparkle.style.top = `${event.clientY}px`;

        document.body.appendChild(sparkle);
        window.setTimeout(() => sparkle.remove(), 1000);

        const heart = document.createElement("div");
        heart.className = "heart";
        heart.textContent = "🐤";
        heart.style.left = `${event.clientX}px`;
        heart.style.top = `${event.clientY}px`;

        document.body.appendChild(heart);
        window.setTimeout(() => heart.remove(), 2000);
    });

    /* =====================================
       SECRET MESSAGE
    ===================================== */

    const secretButton = document.getElementById("secretButton");
    const secretMessage = document.getElementById("secretMessage");

    if (secretButton && secretMessage) {
        secretButton.addEventListener("click", () => {
            secretMessage.classList.toggle("show");
        });
    }

    /* =====================================
       OPENING LOADER
    ===================================== */

    const loader = document.querySelector(".loader");

    function hideLoader() {
        if (!loader) return;

        window.setTimeout(() => {
            loader.classList.add("hide");
        }, 1500);
    }

    if (loader) {
        if (document.readyState === "complete") {
            hideLoader();
        } else {
            window.addEventListener("load", hideLoader, { once: true });
        }
    }

    console.log("💛 Website loaded successfully!");
});
