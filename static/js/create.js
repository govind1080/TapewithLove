/* ==========================
   ELEMENTS
========================== */

const cassette = document.getElementById("cassettePreview");


/* ==========================
   PARALLAX
========================== */

document.addEventListener("mousemove", (e) => {

    const x = (e.clientX - window.innerWidth / 2) / 60;
    const y = (e.clientY - window.innerHeight / 2) / 60;

    gsap.to(cassette, {

        rotation: -3 + x / 5,

        x: x,

        y: y,

        duration: 0.6,

        ease: "power2.out"

    });

});


/* ==========================
   PRESS ANIMATION
========================== */

cassette.addEventListener("mousedown", () => {

    gsap.to(cassette, {

        scale: 0.97,

        duration: 0.12,

        ease: "power1.out"

    });

});

document.addEventListener("mouseup", () => {

    gsap.to(cassette, {

        scale: 1,

        duration: 0.2,

        ease: "back.out(2)"

    });

});


/* ==========================
   FUTURE MODULES
========================== */

// Letter Editor

// Song Manager

// Sticker Drawer

// Theme Customizer

// Live Preview

// Save Mixtape