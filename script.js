
(() => {
  const phone = document.querySelector(".phone");
  const gimbal = document.querySelector(".gimbal");
  const recording = document.querySelector(".recording");
  const equipment = document.querySelector(".equipment");

  if (!phone || !gimbal || !recording || !equipment) {
    return;
  }

  let ticking = false;

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function updateAnimation() {
    const rect = equipment.getBoundingClientRect();

    const totalScroll = rect.height - window.innerHeight;

    const travelled = clamp(
      -rect.top,
      0,
      Math.max(totalScroll, 1)
    );

    const progress = travelled / Math.max(totalScroll, 1);

    // Phone drops into the scene
    const phoneProgress = clamp(progress / 0.38, 0, 1);

    const phoneY = -window.innerHeight * (1 - phoneProgress);

    const rotation = -16 * (1 - phoneProgress);

    phone.style.setProperty("--phone-y", `${phoneY}px`);
    phone.style.setProperty("--phone-rotation", `${rotation}deg`);

    // Gimbal appears
    const gimbalProgress = clamp(
      (progress - 0.25) / 0.30,
      0,
      1
    );

    const gimbalY = 100 * (1 - gimbalProgress);

    gimbal.style.setProperty("--gimbal-y", `${gimbalY}px`);
    gimbal.style.setProperty(
      "--gimbal-opacity",
      gimbalProgress
    );

    // Recording starts
    const recordProgress = clamp(
      (progress - 0.65) / 0.18,
      0,
      1
    );

    recording.style.setProperty(
      "--record-opacity",
      recordProgress
    );

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updateAnimation);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestUpdate, {
    passive: true
  });

  window.addEventListener("resize", requestUpdate);

  updateAnimation();
})();

