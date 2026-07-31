/* ==========================
   DOM ELEMENTS
========================== */

const landing = document.getElementById("landing");
const theme = document.getElementById("theme");
const creator = document.getElementById("creator");

const landingCassette = document.querySelector(".cassette");
const creatorCassette = document.getElementById("creatorCassette");

const cards = document.querySelectorAll(".theme-card");
const nextBtn = document.getElementById("themeNext");
const grid = document.querySelector(".theme-grid");

const publishModal = document.getElementById("publishModal");
const shareLink = document.getElementById("shareLink");
const copyBtn = document.getElementById("copyBtn");
const openTapeBtn = document.getElementById("openTapeBtn");
const newTapeBtn = document.getElementById("newTapeBtn");


/* ==========================
   VARIABLES
========================== */

let selectedTheme = null;


/* ==========================
   LANDING ANIMATION
========================== */

landingCassette.addEventListener("click", () => {

    const tl = gsap.timeline();

    tl.to("#title", {
        y: -30,
        opacity: 0,
        duration: 0.4
    })

    .to("#subtitle", {
        y: -20,
        opacity: 0,
        duration: 0.35
    }, "-=0.2")

    .to(".click-text", {
        y: 20,
        opacity: 0,
        duration: 0.35
    }, "-=0.25")

    .to(".cassette", {
        y: -20,
        duration: 0.2
    })

    .to(".cassette", {
        scale: 8,
        duration: 1.1,
        ease: "power4.in"
    })

    .to("#landing", {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {

            landing.classList.add("hidden");
            theme.classList.remove("hidden");

        }

    })

    .from("#theme", {
        opacity: 0,
        duration: 0.7
    });

});


/* ==========================
   THEME SELECTION
========================== */

cards.forEach(card => {

    card.addEventListener("click", () => {

        cards.forEach(c => {

            c.classList.remove("selected");
            c.removeAttribute("id");

        });

        card.classList.add("selected");
        card.id = "activeCassette";

        grid.classList.add("has-selection");

        selectedTheme = card.dataset.theme;

        nextBtn.classList.add("show");
        nextBtn.disabled = false;

    });

});


/* ==========================
   TRANSITION TO CREATOR
========================== */

nextBtn.addEventListener("click", () => {

    if (!selectedTheme) return;

    creatorCassette.src =
        creatorCassette.dataset.base + selectedTheme + ".png";

    const tl = gsap.timeline();

    // Fade away other cassettes

    tl.to(".theme-card:not(.selected)", {

        opacity: 0,
        scale: 0.8,
        duration: 0.4,
        stagger: 0.05

    });

    // Hide heading, subtitle & button

    tl.to([

        "h2",
        "#theme p",
        "#themeNext"

    ], {

        opacity: 0,
        y: -20,
        duration: 0.35

    }, "-=0.25");

    // Lift selected cassette

    tl.to("#activeCassette", {

        y: -60,
        rotation: 0,
        scale: 1.15,
        duration: 0.45,
        ease: "power2.out"

    });

    // Zoom selected cassette

    tl.to("#activeCassette", {

        scale: 2,
        duration: 0.6,
        ease: "power2.inOut"

    });

    // Fade theme

    tl.to("#theme", {

        opacity: 0,
        duration: 0.35

    });

    // Switch scenes

    tl.add(() => {

        theme.classList.add("hidden");
        creator.classList.remove("hidden");

    });

    // Fade creator in

    tl.fromTo("#creator",

        {
            opacity: 0
        },

        {
            opacity: 1,
            duration: 0.45
        }

    );

    // Cassette lands

    tl.fromTo("#creatorCassette",

        {

            scale: 1.8,
            rotation: 0,
            opacity: 0

        },

        {

            scale: 1,
            rotation: -3,
            opacity: 1,
            duration: 1,
            ease: "power3.out"

        },

        "-=0.2"

    );

});


/* ==========================
   CREATOR INTERACTIONS
========================== */

// Parallax
// Letter drawer
// Sticker drawer
// Song manager
// Live preview


/* ==========================
   PREVIEW
========================== */

// Coming soon

/* ==========================
   PUBLISH
========================== */

const publishBtn = document.getElementById("publishBtn");

publishBtn.addEventListener("click", async () => {

    const title = document.getElementById("mixtapeTitle").value.trim();

    const letter = document.getElementById("letter").value.trim();

    const songs = Array.from(
        document.querySelectorAll(".spotify-input")
    ).map(input => input.value.trim());

    const response = await fetch("/publish", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            theme: selectedTheme,
            title: title,
            letter: letter,
            songs: songs

        })

    });

    const data = await response.json();

    if (!response.ok) {

        alert(data.message);

        return;

    }

    const url = `${window.location.origin}/tape/${data.uuid}`;

shareLink.value = url;

publishModal.classList.remove("hidden");

copyBtn.onclick = async () => {

    await navigator.clipboard.writeText(url);

    copyBtn.textContent = "✓ Copied!";

    setTimeout(() => {

        copyBtn.textContent = "Copy Link 📋";

    },2000);

};

openTapeBtn.onclick = () => {

    window.location.href = url;

};

newTapeBtn.onclick = () => {

    window.location.reload();

};

});