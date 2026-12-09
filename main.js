const toggle = document.getElementById("nav-toggle");
const nav = document.getElementById("site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealEls = [...document.querySelectorAll(".reveal")].filter(
  (el) => !el.closest("#experience")
);
if (revealEls.length) {
  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el, i) => {
      el.style.setProperty("--reveal-delay", `${Math.min(i % 3, 2) * 80}ms`);
      io.observe(el);
    });
  }
}

const aboutScreen = document.getElementById("about");
if (aboutScreen) {
  const revealAbout = () => aboutScreen.classList.add("is-inview");

  if (reduceMotion || location.hash === "#about") {
    revealAbout();
  } else {
    const aboutIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealAbout();
          aboutIo.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
    );
    aboutIo.observe(aboutScreen);
  }

  window.addEventListener("hashchange", () => {
    if (location.hash === "#about") {
      window.setTimeout(revealAbout, reduceMotion ? 0 : 180);
    }
  });

  if (!reduceMotion) {
    let aboutFrame = 0;
    let aboutTargetX = 50;
    let aboutTargetY = 50;
    let aboutCurrentX = 50;
    let aboutCurrentY = 50;
    let aboutTracking = false;

    const renderAboutPointer = () => {
      aboutCurrentX += (aboutTargetX - aboutCurrentX) * 0.12;
      aboutCurrentY += (aboutTargetY - aboutCurrentY) * 0.12;
      aboutScreen.style.setProperty("--ax", `${aboutCurrentX.toFixed(2)}%`);
      aboutScreen.style.setProperty("--ay", `${aboutCurrentY.toFixed(2)}%`);

      const settled =
        !aboutTracking &&
        Math.abs(aboutCurrentX - aboutTargetX) < 0.08 &&
        Math.abs(aboutCurrentY - aboutTargetY) < 0.08;

      if (settled) {
        aboutFrame = 0;
        return;
      }
      aboutFrame = window.requestAnimationFrame(renderAboutPointer);
    };

    const startAboutPointer = () => {
      if (!aboutFrame) aboutFrame = window.requestAnimationFrame(renderAboutPointer);
    };

    aboutScreen.addEventListener("pointerenter", () => {
      aboutTracking = true;
      aboutScreen.classList.add("is-active");
      startAboutPointer();
    });

    aboutScreen.addEventListener(
      "pointermove",
      (event) => {
        const rect = aboutScreen.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        aboutTargetX = Math.min(
          100,
          Math.max(0, ((event.clientX - rect.left) / rect.width) * 100)
        );
        aboutTargetY = Math.min(
          100,
          Math.max(0, ((event.clientY - rect.top) / rect.height) * 100)
        );
        startAboutPointer();
      },
      { passive: true }
    );

    aboutScreen.addEventListener("pointerleave", () => {
      aboutTracking = false;
      aboutScreen.classList.remove("is-active");
      aboutTargetX = 50;
      aboutTargetY = 50;
      startAboutPointer();
    });
  }
}

const experienceSection = document.getElementById("experience");
if (experienceSection) {
  const experienceCards = [
    ...experienceSection.querySelectorAll(".exp-card.reveal"),
  ];

  const revealExperienceHead = () => {
    experienceSection.classList.add("is-inview");
  };

  const revealAllExperienceCards = () => {
    revealExperienceHead();
    experienceCards.forEach((card) => card.classList.add("is-visible"));
  };

  if (reduceMotion || location.hash === "#experience") {
    revealAllExperienceCards();
  } else {
    const headIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealExperienceHead();
          headIo.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    headIo.observe(experienceSection);

    const cardIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          cardIo.unobserve(entry.target);
        });
      },
      { threshold: 0.22, rootMargin: "0px 0px -10% 0px" }
    );
    experienceCards.forEach((card, index) => {
      card.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 70}ms`);
      cardIo.observe(card);
    });
  }

  window.addEventListener("hashchange", () => {
    if (location.hash === "#experience") {
      window.setTimeout(
        revealAllExperienceCards,
        reduceMotion ? 0 : 180
      );
    }
  });
}

const expCards = document.querySelectorAll(".exp-card");
if (expCards.length && !reduceMotion) {
  expCards.forEach((card) => {
    let frame = 0;
    let targetX = 50;
    let targetY = 50;
    let currentX = 50;
    let currentY = 50;
    let tracking = false;

    const render = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      card.style.setProperty("--ex", `${currentX.toFixed(2)}%`);
      card.style.setProperty("--ey", `${currentY.toFixed(2)}%`);

      const settled =
        !tracking &&
        Math.abs(currentX - targetX) < 0.08 &&
        Math.abs(currentY - targetY) < 0.08;

      if (settled) {
        frame = 0;
        return;
      }
      frame = window.requestAnimationFrame(render);
    };

    const start = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    card.addEventListener("pointerenter", () => {
      tracking = true;
      start();
    });

    card.addEventListener(
      "pointermove",
      (event) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetX = Math.min(
          100,
          Math.max(0, ((event.clientX - rect.left) / rect.width) * 100)
        );
        targetY = Math.min(
          100,
          Math.max(0, ((event.clientY - rect.top) / rect.height) * 100)
        );
        start();
      },
      { passive: true }
    );

    card.addEventListener("pointerleave", () => {
      tracking = false;
      targetX = 50;
      targetY = 50;
      start();
    });
  });
}

const connectScreen = document.getElementById("connect");
if (connectScreen) {
  const revealConnect = () => connectScreen.classList.add("is-inview");
  if (reduceMotion || location.hash === "#connect") {
    revealConnect();
  } else {
    const connectIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealConnect();
          connectIo.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
    );
    connectIo.observe(connectScreen);
  }

  window.addEventListener("hashchange", () => {
    if (location.hash === "#connect") {
      window.setTimeout(revealConnect, reduceMotion ? 0 : 220);
    }
  });
}

document.querySelectorAll("[data-hscroll]").forEach((scroller) => {
  const track = scroller.querySelector(".h-track");
  if (!track) return;

  if (reduceMotion) return;

  const originals = Array.from(track.children);
  if (originals.length < 2) return;

  originals.forEach((child) => {
    const clone = child.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("a, button, [tabindex]").forEach((el) => {
      el.setAttribute("tabindex", "-1");
      if (el.hasAttribute("href")) el.removeAttribute("href");
    });
    track.appendChild(clone);
  });

  let paused = false;
  let inView = false;
  let resumeTimer = 0;
  let loopWidth = 0;
  let offset = 0;
  const speed = 0.85;

  const measure = () => {
    const styles = getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
    loopWidth = originals.reduce((sum, child, index) => {
      return sum + child.getBoundingClientRect().width + (index < originals.length - 1 ? gap : 0);
    }, 0);
    loopWidth += gap;
    if (loopWidth > 0) {
      offset = ((offset % loopWidth) + loopWidth) % loopWidth;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    }
  };

  const wrapOffset = () => {
    if (loopWidth <= 0) return;
    offset = ((offset % loopWidth) + loopWidth) % loopWidth;
  };

  const pause = () => {
    paused = true;
    window.clearTimeout(resumeTimer);
  };

  const scheduleResume = () => {
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(() => {
      paused = false;
    }, 1200);
  };

  ["pointerenter", "focusin", "touchstart"].forEach((type) => {
    scroller.addEventListener(type, pause, { passive: true });
  });
  ["pointerleave", "focusout"].forEach((type) => {
    scroller.addEventListener(type, scheduleResume, { passive: true });
  });
  scroller.addEventListener(
    "pointerdown",
    () => {
      pause();
    },
    { passive: true }
  );
  window.addEventListener(
    "pointerup",
    () => {
      if (scroller.matches(":hover") || scroller.contains(document.activeElement)) return;
      scheduleResume();
    },
    { passive: true }
  );

  scroller.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (loopWidth <= 0) return;
      event.preventDefault();
      pause();
      offset += event.deltaY;
      wrapOffset();
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      scheduleResume();
    },
    { passive: false }
  );

  const tick = () => {
    if (inView && !paused && loopWidth > 0) {
      scroller.classList.add("is-autoplaying");
      offset += speed;
      wrapOffset();
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    } else {
      scroller.classList.remove("is-autoplaying");
    }
    window.requestAnimationFrame(tick);
  };

  const viewIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        inView = entry.isIntersecting;
      });
    },
    { threshold: 0.12 }
  );
  viewIo.observe(scroller);

  // Wait a frame so reveal/layout widths are real before measuring.
  window.requestAnimationFrame(() => {
    measure();
    window.requestAnimationFrame(tick);
  });
  window.addEventListener("resize", measure, { passive: true });
});

const sectionIds = ["top", "about", "experience", "highlights", "projects", "connect"];
const sectionLabels = {
  top: "Intro",
  about: "About me",
  experience: "Experience",
  highlights: "Highlights",
  projects: "Projects",
  connect: "Connect",
};
const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);
const prevBtn = document.getElementById("section-prev");
const nextBtn = document.getElementById("section-next");
const sectionLabel = document.getElementById("section-nav-label");
let activeSection = 0;

const getSectionIndex = () => {
  const marker = window.scrollY + window.innerHeight * 0.35;
  let index = 0;
  sections.forEach((section, i) => {
    if (section.offsetTop <= marker) index = i;
  });
  return index;
};

const updateSectionNav = () => {
  activeSection = getSectionIndex();
  const nextIndex = Math.min(activeSection + 1, sections.length - 1);
  const atEnd = activeSection >= sections.length - 1;
  const kicker = document.querySelector(".section-nav-kicker");
  const nextLabel = atEnd
    ? "Intro"
    : sectionLabels[sections[nextIndex].id] || "Next";
  const nextKicker = atEnd ? "Back" : "Next";

  if (sectionLabel && sectionLabel.textContent !== nextLabel) {
    if (reduceMotion) {
      sectionLabel.textContent = nextLabel;
    } else {
      sectionLabel.classList.add("is-swapping");
      window.setTimeout(() => {
        sectionLabel.textContent = nextLabel;
        sectionLabel.classList.remove("is-swapping");
      }, 160);
    }
  } else if (sectionLabel) {
    sectionLabel.textContent = nextLabel;
  }

  if (kicker) kicker.textContent = nextKicker;
  if (prevBtn) prevBtn.disabled = activeSection <= 0;
  if (nextBtn) {
    nextBtn.disabled = false;
    nextBtn.setAttribute(
      "aria-label",
      atEnd ? "Back to top" : "Next section"
    );
  }
};

const goToSection = (index) => {
  const target = sections[index];
  if (!target) return;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
};

if (prevBtn && nextBtn && sections.length) {
  prevBtn.addEventListener("click", () => {
    goToSection(Math.max(getSectionIndex() - 1, 0));
  });
  nextBtn.addEventListener("click", () => {
    const current = getSectionIndex();
    if (current >= sections.length - 1) {
      goToSection(0);
      return;
    }
    goToSection(current + 1);
  });
  updateSectionNav();
  window.addEventListener("scroll", updateSectionNav, { passive: true });
  window.addEventListener("resize", updateSectionNav, { passive: true });
}

const contactCard = document.getElementById("contact-card");
const contactForm = document.getElementById("contact-form");
const contactSuccess = document.getElementById("contact-success");
const contactAgain = document.getElementById("contact-again");

if (contactCard && contactForm && contactSuccess) {
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const submitLabel = submitBtn && submitBtn.querySelector(".contact-send-label");

  const setSubmitLabel = (text) => {
    if (submitLabel) submitLabel.textContent = text;
    else if (submitBtn) submitBtn.textContent = text;
  };

  const syncFilledState = (field) => {
    const control = field.querySelector("input, textarea");
    if (!control) return;
    field.classList.toggle("is-filled", Boolean(control.value.trim()));
  };

  contactForm.querySelectorAll(".contact-field").forEach((field) => {
    const control = field.querySelector("input, textarea");
    if (!control) return;
    syncFilledState(field);
    control.addEventListener("input", () => syncFilledState(field));
    control.addEventListener("blur", () => syncFilledState(field));
  });

  const showFields = () => {
    contactCard.classList.remove("is-sent");
    contactSuccess.hidden = true;
    contactForm.reset();
    contactForm.querySelectorAll(".contact-field").forEach((field) => {
      field.classList.remove("is-filled");
    });
    if (submitBtn) {
      submitBtn.disabled = false;
      setSubmitLabel("Send");
    }
    const firstField = contactForm.querySelector("input, textarea");
    if (firstField) firstField.focus();
  };

  const showSuccess = () => {
    contactCard.classList.add("is-sent");
    contactSuccess.hidden = false;
    contactForm.reset();
    contactForm.querySelectorAll(".contact-field").forEach((field) => {
      field.classList.remove("is-filled");
    });
    if (submitBtn) {
      submitBtn.disabled = false;
      setSubmitLabel("Send");
    }
  };

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (submitBtn) {
      submitBtn.disabled = true;
      setSubmitLabel("Sending…");
    }

    const body = new FormData(contactForm);
    fetch(contactForm.action, {
      method: "POST",
      body,
      mode: "no-cors",
    }).finally(showSuccess);
  });

  if (contactAgain) {
    contactAgain.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      showFields();
    });
  }
}

if (connectScreen && !reduceMotion) {
  let frame = 0;
  let targetX = 50;
  let targetY = 40;
  let currentX = 50;
  let currentY = 40;
  let tiltX = 0;
  let tiltY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;

  const renderPointer = () => {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    tiltX += (targetTiltX - tiltX) * 0.14;
    tiltY += (targetTiltY - tiltY) * 0.14;
    connectScreen.style.setProperty("--mx", `${currentX.toFixed(2)}%`);
    connectScreen.style.setProperty("--my", `${currentY.toFixed(2)}%`);
    connectScreen.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    connectScreen.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    frame = window.requestAnimationFrame(renderPointer);
  };

  const onPointerMove = (event) => {
    const rect = connectScreen.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    targetX = Math.min(100, Math.max(0, px));
    targetY = Math.min(100, Math.max(0, py));

    if (contactCard) {
      const cardRect = contactCard.getBoundingClientRect();
      const cx = (event.clientX - (cardRect.left + cardRect.width / 2)) / cardRect.width;
      const cy = (event.clientY - (cardRect.top + cardRect.height / 2)) / cardRect.height;
      targetTiltY = Math.max(-6, Math.min(6, cx * 7));
      targetTiltX = Math.max(-5, Math.min(5, -cy * 6));
    }
  };

  const resetPointer = () => {
    targetX = 50;
    targetY = 40;
    targetTiltX = 0;
    targetTiltY = 0;
    connectScreen.classList.remove("is-active");
  };

  connectScreen.addEventListener("pointerenter", () => {
    connectScreen.classList.add("is-active");
    if (!frame) frame = window.requestAnimationFrame(renderPointer);
  });
  connectScreen.addEventListener("pointermove", onPointerMove, { passive: true });
  connectScreen.addEventListener("pointerleave", resetPointer);

  const connectViewIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!frame) frame = window.requestAnimationFrame(renderPointer);
        } else {
          window.cancelAnimationFrame(frame);
          frame = 0;
          resetPointer();
        }
      });
    },
    { threshold: 0.12 }
  );
  connectViewIo.observe(connectScreen);
}
