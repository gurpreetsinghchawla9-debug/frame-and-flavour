
document.addEventListener("DOMContentLoaded", () => {
  const phone = document.querySelector(".phone");
  const gimbal = document.querySelector(".gimbal");
  const recording = document.querySelector(".recording");
  const equipment = document.querySelector(".equipment");

  if (!phone || !gimbal || !recording || !equipment) return;

  // Stop the phone's CSS floating animation
  phone.style.animation = "none";

  // Initial positions
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    gsap.set(phone, {
      y: -160,
      rotation: -14,
      scale: 1
    });

    gsap.set(gimbal, {
      opacity: 0,
      y: 100
    });

    gsap.set(recording, {
      opacity: 0
    });

    const animation = gsap.timeline({
      scrollTrigger: {
        trigger: equipment,
        start: "top top",
        end: "bottom bottom",
        scrub: 1
      }
    });

    // Phone drops into position
    animation.to(phone, {
      y: 0,
      rotation: 0,
      duration: 3
    });

    // Gimbal appears
    animation.to(gimbal, {
      opacity: 1,
      y: 0,
      duration: 2
    });

    // Phone attaches to the gimbal
    animation.to(phone, {
      y: 45,
      scale: 0.92,
      duration: 2
    });

    // Recording starts
    animation.to(recording, {
      opacity: 1,
      duration: 1
    });
  }
});
