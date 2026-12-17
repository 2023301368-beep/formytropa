
document.addEventListener("DOMContentLoaded", () => {

    console.log("❤️ Mika Ella Website initializing...");


    /* =====================================
       CURSOR GLOW
    ===================================== */

    const glow = document.getElementById("cursorGlow");

    if (glow) {
        document.addEventListener("mousemove", (e) => {
            glow.style.left = e.clientX + "px";
            glow.style.top = e.clientY + "px";
        });
    }


    /* =====================================
       CHERRY BLOSSOM GENERATOR
    ===================================== */

    const blossomContainer = document.getElementById("blossoms");

    function createBlossom() {

        if (!blossomContainer) return;

        const blossom = document.createElement("div");

        blossom.className = "blossom";

        const size = Math.random() * 20 + 10;

        blossom.style.width = size + "px";
        blossom.style.height = size + "px";

        blossom.style.left = Math.random() * 100 + "vw";

        blossom.style.animationDuration =
            (Math.random() * 5 + 5) + "s";

        blossom.style.opacity = Math.random();

        blossomContainer.appendChild(blossom);

        setTimeout(() => {
            blossom.remove();
        }, 11000);
    }

    if (blossomContainer) {
        setInterval(createBlossom, 500);
    }


    /* =====================================
       SCROLL REVEAL
    ===================================== */

    const sections = document.querySelectorAll(
        "#gallery, #promise, #ending"
    );

    function reveal() {

        sections.forEach((section) => {

            const position = section.getBoundingClientRect().top;

            if (position < window.innerHeight - 150) {
                section.classList.add("show");
            }

        });

    }

    window.addEventListener("scroll", reveal);

    reveal();


    /* =====================================
       LOVE LETTER OPENING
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

                    musicButton.innerHTML = "⏸️ Playing";
                    musicButton.classList.add("playing");

                } else {

                    music.pause();

                    musicButton.innerHTML = "🎵 A Song for You";
                    musicButton.classList.remove("playing");

                }

            } catch (error) {

                console.error("Music playback error:", error);

                musicButton.innerHTML = "⚠️ Music unavailable";

            }

        });

        music.addEventListener("ended", () => {

            musicButton.innerHTML = "🎵 A Song for You";
            musicButton.classList.remove("playing");

        });

    }


    /* =====================================
       HERO TYPEWRITER
    ===================================== */

    const title = document.querySelector(".hero h1");

    if (title) {

        const originalText = title.textContent.trim();

        title.textContent = "";

        let index = 0;

        function typeWriter() {

            if (index < originalText.length) {

                title.textContent += originalText.charAt(index);

                index++;

                setTimeout(typeWriter, 120);

            }

        }

        typeWriter();

    }


    /* =====================================
       IMAGE VIEWER
    ===================================== */

    const images = document.querySelectorAll(".gallery img");

    images.forEach((image) => {

        image.addEventListener("click", () => {

            const viewer = document.createElement("div");

            viewer.className = "imageViewer";

            const bigImage = document.createElement("img");

            bigImage.src = image.src;
            bigImage.alt = image.alt || "Memory photo";

            viewer.appendChild(bigImage);

            document.body.appendChild(viewer);

            viewer.addEventListener("click", () => {
                viewer.remove();
            });

        });

    });


    /* =====================================
       SPARKLE EFFECT
    ===================================== */

    document.addEventListener("click", (e) => {

        const sparkle = document.createElement("div");

        sparkle.className = "sparkle";

        sparkle.style.left = e.clientX + "px";
        sparkle.style.top = e.clientY + "px";

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1000);

    });


    /* =====================================
       HEART CLICK EFFECT
    ===================================== */

    document.addEventListener("click", (e) => {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤️";

        heart.style.left = e.clientX + "px";
        heart.style.top = e.clientY + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2000);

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

    if (loader) {

        window.addEventListener("load", () => {

            setTimeout(() => {

                loader.classList.add("hide");

            }, 2500);

        });

    }


    console.log("❤️Website loaded successfully!");

});

