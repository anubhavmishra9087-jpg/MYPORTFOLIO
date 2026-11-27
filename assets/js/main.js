<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     1. PAGE LOADER
  ===================================== */

  window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
      setTimeout(() => {
        loader.classList.add("hide");
      }, 500);
    }
  });


  /* =====================================
     2. PROFILE IMAGE FALLBACK
  ===================================== */

  const profileImages = document.querySelectorAll(".profile-img, #profileImg");

  profileImages.forEach((img) => {
    const handleImage = () => {
      if (img.id === "profileImg") {
        const fallback = document.querySelector(".profile-fallback");

        if (fallback) {
          fallback.style.display = "none";
        }
      }
    };

    img.addEventListener("load", handleImage);

    img.addEventListener("error", () => {
      img.style.display = "none";

      if (img.id === "profileImg") {
        const fallback = document.querySelector(".profile-fallback");

        if (fallback) {
          fallback.style.display = "flex";
        }
      }
    });

    if (img.complete && img.naturalWidth > 0) {
      handleImage();
    }
  });


  /* =====================================
     3. FIVE THEME SWITCHER
  ===================================== */

  const root = document.documentElement;

  const themes = [
    "dark",
    "light",
    "ocean",
    "violet",
    "sunset"
  ];

  let savedTheme = "dark";

  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  } catch (error) {
    console.warn("Theme preference could not be loaded.");
  }

  if (!themes.includes(savedTheme)) {
    savedTheme = "dark";
  }

  root.setAttribute("data-theme", savedTheme);

  const themeDock = document.createElement("div");

  themeDock.className = "theme-dock";
  themeDock.setAttribute("aria-label", "Choose website theme");

  const themeNames = {
    dark: "Dark theme",
    light: "Light theme",
    ocean: "Ocean theme",
    violet: "Violet theme",
    sunset: "Sunset theme"
  };

  themes.forEach((theme) => {

    const button = document.createElement("button");

    button.type = "button";
    button.dataset.pick = theme;
    button.title = themeNames[theme];
    button.setAttribute("aria-label", themeNames[theme]);

    button.setAttribute(
      "aria-pressed",
      theme === savedTheme ? "true" : "false"
    );

    button.addEventListener("click", () => {

      root.setAttribute("data-theme", theme);

      try {
        localStorage.setItem("portfolio-theme", theme);
      } catch (error) {
        console.warn("Theme preference could not be saved.");
      }

      themeDock.querySelectorAll("button").forEach((item) => {
        item.setAttribute(
          "aria-pressed",
          item.dataset.pick === theme ? "true" : "false"
        );
      });

    });

    themeDock.appendChild(button);
  });

  document.body.appendChild(themeDock);


  /* =====================================
     4. MOBILE NAVIGATION
  ===================================== */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".links");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      navLinks.classList.toggle("open");

      const isOpen = navLinks.classList.contains("open");

      menuToggle.setAttribute("aria-expanded", isOpen);

      menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

      });

    });
  }


  /* =====================================
     5. ACTIVE NAVIGATION ON SCROLL
  ===================================== */

  const sections = document.querySelectorAll("main section[id]");
  const navigationLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window) {

    const navObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            navigationLinks.forEach((link) => {
              link.classList.remove("active");
            });

            const activeLink = document.querySelector(
              `.nav-link[href="#${entry.target.id}"]`
            );

            if (activeLink) {
              activeLink.classList.add("active");
            }

          }

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach((section) => {
      navObserver.observe(section);
    });

  }


  /* =====================================
     6. SCROLL REVEAL ANIMATION
  ===================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("in");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach((element) => {
      element.classList.add("in");
    });

  }


  /* =====================================
     7. CONTACT FORM - FORMSPREE
  ===================================== */

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {

    contactForm.addEventListener("submit", async (event) => {

      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const submitButton = contactForm.querySelector(
        'button[type="submit"]'
      );

      const originalText = submitButton
        ? submitButton.textContent
        : "Send Message ↗";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      if (formStatus) {
        formStatus.textContent = "Please wait. Sending your message...";
      }

      const formData = new FormData(contactForm);

      try {

        const response = await fetch(
          "https://formspree.io/f/xppayaap",
          {
            method: "POST",
            body: formData,
            headers: {
              Accept: "application/json"
            }
          }
        );

        if (response.ok) {

          if (formStatus) {
            formStatus.textContent =
              "Message sent successfully!";
          }

          contactForm.reset();

        } else {

          if (formStatus) {
            formStatus.textContent =
              "Unable to send message. Please try again.";
          }

        }

      } catch (error) {

        console.error("Contact form error:", error);

        if (formStatus) {
          formStatus.textContent =
            "Network error. Please try again later.";
        }

      } finally {

        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalText;
        }

      }

    });

  }

});
/* =========================================
   PREMIUM THEME SWITCHER
========================================= */

(() => {
  const themeButtons = document.querySelectorAll(".theme-dock [data-pick]");

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);

    themeButtons.forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.pick === theme)
      );
    });
  }

  applyTheme(savedTheme);

  themeButtons.forEach(button => {
    button.addEventListener("click", () => {
      applyTheme(button.dataset.pick);
    });
  });
})();


/* =========================================
   ANIMATED PARTICLE BACKGROUND
========================================= */

(() => {
  const hero = document.querySelector(".hero");

  if (!hero) return;

  const canvas = document.createElement("canvas");
  canvas.id = "particleCanvas";

  Object.assign(canvas.style, {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    zIndex: "1",
    pointerEvents: "none",
    opacity: ".55"
  });

  hero.prepend(canvas);

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  let particles = [];
  let width = 0;
  let height = 0;
  let animationId;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function resizeCanvas() {
    const rect = hero.getBoundingClientRect();

    width = rect.width;
    height = rect.height;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(
      Math.floor(width / 13),
      75
    );

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + .5,
      speedX: (Math.random() - .5) * .35,
      speedY: (Math.random() - .5) * .35
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, width, height);

    const accent = getComputedStyle(
      document.documentElement
    ).getPropertyValue("--teal").trim() || "#42e8df";

    particles.forEach((p, i) => {
      if (!reducedMotion) {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0 || p.x > width) p.speedX *= -1;
        if (p.y < 0 || p.y > height) p.speedY *= -1;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.globalAlpha = .65;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const other = particles[j];
        const dx = p.x - other.x;
        const dy = p.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - distance / 115) * .18;
          ctx.lineWidth = .7;
          ctx.stroke();
        }
      }
    });

    ctx.globalAlpha = 1;

    if (!reducedMotion) {
      animationId = requestAnimationFrame(drawParticles);
    }
  }

  resizeCanvas();
  drawParticles();

  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationId);
    resizeCanvas();
    drawParticles();
  });
})();


/* =========================================
   PROFILE IMAGE LOAD FALLBACK
========================================= */

(() => {
  const image = document.getElementById("profileImg");
  const fallback = document.querySelector(".profile-fallback");

  if (!image || !fallback) return;

  function checkImage() {
    fallback.style.display =
      image.complete && image.naturalWidth > 0 ? "none" : "flex";
  }

  image.addEventListener("load", checkImage);
  image.addEventListener("error", checkImage);

  checkImage();
})();

/* =====================================
   3D MOUSE TILT EFFECT
===================================== */

const heroVisual = document.querySelector(".hero-visual");
const profileFrame = document.querySelector(".profile-frame");

if (
    heroVisual &&
    profileFrame &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    heroVisual.addEventListener("mousemove", (event) => {
        const rect = heroVisual.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 24;
        const rotateX = (0.5 - y) * 24;

        profileFrame.style.setProperty("--tilt-x", `${rotateX}deg`);
        profileFrame.style.setProperty("--tilt-y", `${rotateY}deg`);
    });

    heroVisual.addEventListener("mouseleave", () => {
        profileFrame.style.setProperty("--tilt-x", "0deg");
        profileFrame.style.setProperty("--tilt-y", "0deg");
    });
=======
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hide');
    }
  }, 500);
});


/* =========================
   PROFILE IMAGE
========================= */

const profileImg = document.getElementById('profileImg');

if (profileImg) {
  profileImg.addEventListener('error', () => {
    profileImg.style.display = 'none';
  });

  profileImg.addEventListener('load', () => {
    const fb = document.querySelector('.profile-fallback');

    if (fb) {
      fb.style.display = 'none';
    }
  });
}


/* =========================
   THEME TOGGLE
========================= */

const themeBtn = document.getElementById('themeToggle');
const root = document.documentElement;

if (themeBtn) {
  themeBtn.addEventListener('click', () => {

    const cur = root.getAttribute('data-theme');

    root.setAttribute(
      'data-theme',
      cur === 'light' ? 'dark' : 'light'
    );

    themeBtn.textContent =
      cur === 'light' ? '◐' : '◑';

  });
}


/* =========================
   NAVIGATION ACTIVE SECTION
========================= */

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const navObs = new IntersectionObserver(
  (entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        navLinks.forEach(link => {
          link.classList.remove('active');
        });

        const active = document.querySelector(
          `.nav-link[href="#${entry.target.id}"]`
        );

        if (active) {
          active.classList.add('active');
        }

      }

    });

  },
  {
    rootMargin: '-40% 0px -50% 0px'
  }
);

sections.forEach(section => {
  navObs.observe(section);
});


/* =========================
   REVEAL ANIMATION
========================= */

const revealEls = document.querySelectorAll('.reveal');

const io = new IntersectionObserver(
  (entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('in');

        io.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.15
  }
);

revealEls.forEach(el => {
  io.observe(el);
});


/* =========================
   SKILL METERS
========================= */

const meters = document.querySelectorAll('.meter');

const mio = new IntersectionObserver(
  (entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        const pct =
          entry.target.getAttribute('data-pct');

        const meterBar =
          entry.target.querySelector('i');

        if (meterBar) {
          meterBar.style.width = pct + '%';
        }

        mio.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.4
  }
);

meters.forEach(el => {
  mio.observe(el);
});


/* =========================
   FORMSPREE CONTACT FORM
========================= */

const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

if (form) {

  form.addEventListener('submit', async (e) => {

    e.preventDefault();

    if (status) {
      status.textContent = 'Sending...';
    }

    const formData = new FormData(form);

    try {

      const response = await fetch(
        'https://formspree.io/f/xppayaap',
        {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        }
      );

      if (response.ok) {

        if (status) {
          status.textContent = 'Message sent successfully! ✓';
        }

        form.reset();

      } else {

        if (status) {
          status.textContent =
            'Something went wrong. Please try again.';
        }

      }

    } catch (error) {

      console.error('Formspree Error:', error);

      if (status) {
        status.textContent =
          'Unable to send message. Please try again.';
      }

    }

  });

>>>>>>> a94cb106a9529da61fa221585178b7d27956a804
}
