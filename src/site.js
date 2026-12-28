(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const menuButton = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-site-nav]");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
      }
    });
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    revealItems.forEach((item) => item.classList.add("will-reveal"));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }

  const loadButton = document.querySelector("[data-load-model]");
  const stage = document.querySelector("[data-model-stage]");
  const status = document.querySelector("[data-model-status]");
  if (loadButton && stage && status) {
    let loaded = false;
    loadButton.addEventListener("click", async () => {
      if (loaded) {
        const viewer = stage.querySelector("model-viewer");
        if (viewer) {
          const paused = viewer.hasAttribute("auto-rotate");
          if (paused) viewer.removeAttribute("auto-rotate");
          else viewer.setAttribute("auto-rotate", "");
          loadButton.firstChild.textContent = paused ? "Resume rotation " : "Pause rotation ";
        }
        return;
      }
      loadButton.disabled = true;
      status.textContent = document.documentElement.lang === "fa" ? "در حال بارگذاری نمایشگر سه‌بعدی…" : "Loading the 3D viewer…";
      try {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "/mahdi-taromi/assets/model-viewer.min.js";
          script.onload = resolve;
          script.onerror = () => reject(new Error("Could not load the local 3D viewer."));
          document.head.appendChild(script);
        });
        const viewer = document.createElement("model-viewer");
        viewer.setAttribute("src", "/mahdi-taromi/assets/aston-martin-dbr1.glb");
        viewer.setAttribute("alt", document.documentElement.lang === "fa" ? "مدل سه‌بعدی خودروی Aston Martin DBR1 مدل ۱۹۵۸" : "Interactive 3D model of the 1958 Aston Martin DBR1");
        viewer.setAttribute("camera-controls", "");
        viewer.setAttribute("touch-action", "pan-y");
        viewer.setAttribute("loading", "eager");
        viewer.setAttribute("reveal", "auto");
        viewer.setAttribute("camera-orbit", "25deg 72deg 6.4m");
        viewer.setAttribute("min-camera-orbit", "auto 42deg 4.6m");
        viewer.setAttribute("max-camera-orbit", "auto 88deg 9m");
        viewer.setAttribute("environment-image", "neutral");
        viewer.setAttribute("shadow-intensity", "0.8");
        if (!reduceMotion) viewer.setAttribute("auto-rotate", "");
        viewer.addEventListener("error", () => { status.textContent = document.documentElement.lang === "fa" ? "بارگذاری فایل مدل ناموفق بود." : "The 3D model file could not be loaded."; });
        stage.appendChild(viewer);
        stage.classList.add("is-loaded");
        loadButton.disabled = false;
        loadButton.firstChild.textContent = document.documentElement.lang === "fa" ? "توقف / ادامه چرخش " : "Pause / resume rotation ";
        status.textContent = document.documentElement.lang === "fa" ? "برای چرخاندن مدل از لمس یا ماوس استفاده کنید." : "Drag or touch the model to inspect it.";
        loaded = true;
      } catch (error) {
        loadButton.disabled = false;
        status.textContent = document.documentElement.lang === "fa" ? "بارگذاری مدل ناموفق بود؛ دوباره تلاش کنید." : "The model could not be loaded. Please try again.";
      }
    });
  }
})();
