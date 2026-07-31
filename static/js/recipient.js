window.addEventListener("load", () => {

    const tl = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    // Glass card appears
    tl.from(".glass-card", {
        opacity: 0,
        scale: 0.96,
        duration: 0.7
    });

    // Cassette drops in
    tl.to(".cassette", {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8
    }, "-=0.15");

    // Title
    tl.to(".mixtape-title", {
        opacity: 1,
        y: -20,
        duration: 0.45
    }, "-=0.3");

    // Letter
    tl.to(".letter-card", {
        opacity: 1,
        y: -35,
        duration: 0.6
    }, "-=0.15");

    // Spotify players one by one
    tl.to(".songs iframe", {
        opacity: 1,
        y: -20,
        duration: 0.35,
        stagger: 0.18
    });

    // Signature
    tl.to(".signature", {
        opacity: 1,
        y: -15,
        duration: 0.4
    });

    // Floating cassette forever
    gsap.to(".cassette", {

        y: "+=8",

        duration: 3,

        repeat: -1,

        yoyo: true,

        ease: "sine.inOut"

    });

});