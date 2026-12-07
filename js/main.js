/* EnerViento — interacciones del sitio */
(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.remove("no-js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header: estado al hacer scroll ---------- */
  const header = document.querySelector(".site-header");
  const toTop = document.querySelector(".to-top");

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 24);
    toTop?.classList.toggle("is-visible", y > 700);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- Menú mobile ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");

  const setMenu = (open) => {
    root.classList.toggle("nav-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  toggle?.addEventListener("click", () => {
    setMenu(!root.classList.contains("nav-open"));
  });
  links?.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("nav-open")) {
      setMenu(false);
      toggle?.focus();
    }
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });

  /* ---------- Animaciones al entrar en pantalla ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Video del hero: se carga solo cuando conviene ---------- */
  const heroVideo = document.querySelector(".hero__media");
  if (heroVideo) {
    const conn = navigator.connection || {};
    const slow = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || "");
    const wide = window.matchMedia("(min-width: 768px)").matches;

    if (!reduceMotion && !slow && wide) {
      const source = document.createElement("source");
      source.src = heroVideo.dataset.src;
      source.type = "video/mp4";
      heroVideo.appendChild(source);
      heroVideo.load();
      heroVideo.play().catch(() => {});
    } else {
      heroVideo.remove();
    }
  }

  /* ---------- Carrusel horizontal ---------- */
  document.querySelectorAll("[data-rail]").forEach((wrap) => {
    const rail = wrap.querySelector(".rail");
    const step = () => (rail.firstElementChild?.getBoundingClientRect().width || 300) + 20;
    wrap.querySelector("[data-rail-prev]")?.addEventListener("click", () => {
      rail.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" });
    });
    wrap.querySelector("[data-rail-next]")?.addEventListener("click", () => {
      rail.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  /* ---------- YouTube liviano: el iframe se crea al hacer clic ---------- */
  document.querySelectorAll("[data-youtube]").forEach((wrap) => {
    const id = wrap.dataset.youtube;
    const button = wrap.querySelector("button");
    button.style.backgroundImage = `url("https://i.ytimg.com/vi/${id}/hqdefault.jpg")`;
    button.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      iframe.title = wrap.dataset.title || "Video de YouTube";
      iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      wrap.replaceChildren(iframe);
    });
  });

  /* ---------- Formulario de contacto (Netlify Forms) ---------- */
  const form = document.querySelector("form[data-netlify]");
  if (form) {
    const status = form.querySelector(".form-status");
    const submit = form.querySelector("[type=submit]");

    const setStatus = (msg, type) => {
      status.textContent = msg;
      status.className = `form-status ${type ? `is-${type}` : ""}`;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      submit.disabled = true;
      setStatus("Enviando…");

      try {
        const body = new URLSearchParams(new FormData(form)).toString();
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });
        if (!res.ok) throw new Error(res.statusText);
        form.reset();
        setStatus("¡Gracias! Recibimos tu mensaje y te responderemos pronto.", "success");
      } catch {
        setStatus("No pudimos enviar el mensaje. Probá de nuevo en unos minutos.", "error");
      } finally {
        submit.disabled = false;
      }
    });
  }
})();
