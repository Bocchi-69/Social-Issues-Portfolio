gsap.registerPlugin(ScrollTrigger);
gsap.to("#section2", {
    scrollTrigger: {
        trigger: "#section2",
        start: "top 85%",
        end: "bottom 60%",
        toggleActions: "play reverse play reverse",
    },
    opacity: 1,
    y: 0,
    duration: 0.3,
    ease: "power1.inOut",
})

gsap.to("#section3", {
     scrollTrigger: {
        trigger: "#section3",
        start: "top 85%",
        end: "bottom 60%",
        toggleActions: "play reverse play reverse",
    },
    opacity: 1,
    y: 0,
    duration: 0.3,
    ease: "power1.inOut",
})

gsap.to("#section4", {
     scrollTrigger: {
        trigger: "#section4",
        start: "top 85%",
        end: "bottom 60%",
        toggleActions: "play reverse play reverse",
    },
    opacity: 1,
    y: 0,
    duration: 0.3,
    ease: "power1.inOut",
})

gsap.to(".note-container", {
     scrollTrigger: {
        trigger: ".note-container",
        start: "top 85%",
        toggleActions: "play reverse play reverse",
    },
    opacity: 1,
    y: 0,
    duration: 0.3,
    ease: "power1.inOut",
})