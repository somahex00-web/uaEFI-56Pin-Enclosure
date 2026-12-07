(function () {
  "use strict";

  const config = window.PROJECT_CONFIG || {};
  const placeholderRepository = !config.githubRepositoryUrl ||
    /OWNER\/REPOSITORY/i.test(config.githubRepositoryUrl);
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      nav.classList.toggle("is-open", !isExpanded);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        navToggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }

  document.querySelectorAll("[data-payhip-link]").forEach(function (link) {
    link.href = config.payhipProductUrl || "";
    link.hidden = !config.payhipProductUrl ||
      config.payhipProductUrl.indexOf("REPLACE_WITH_PRODUCT_ID") !== -1;
  });

  document.querySelectorAll('[data-project-link="repository"]').forEach(function (link) {
    if (!placeholderRepository) {
      link.href = config.githubRepositoryUrl;
      link.hidden = false;
      document.querySelectorAll('[data-config-note="repository"]').forEach(function (note) {
        note.hidden = true;
      });
    }
  });

  document.querySelectorAll('[data-project-link="discussions"]').forEach(function (link) {
    if (!placeholderRepository && config.githubDiscussionsUrl) {
      link.href = config.githubDiscussionsUrl;
      link.hidden = false;
      document.querySelectorAll('[data-config-note="discussions"]').forEach(function (note) {
        note.hidden = true;
      });
    }
  });

  document.querySelectorAll('[data-project-link="issues"]').forEach(function (link) {
    if (!placeholderRepository) {
      link.href = config.githubRepositoryUrl.replace(/\/+$/, "") + "/issues/new/choose";
      link.hidden = false;
      document.querySelectorAll('[data-config-note="issues"]').forEach(function (note) {
        note.hidden = true;
      });
    }
  });

  const contactForm = document.querySelector("[data-contact-form]");
  const formEndpoint = config.formspreeEndpoint || "";
  if (contactForm && /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(formEndpoint)) {
    contactForm.hidden = false;
    document.querySelectorAll(".form-setup-note, [data-config-note='formspree']").forEach(function (note) {
      note.hidden = true;
    });

    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      const status = contactForm.querySelector(".form-status");
      if (!contactForm.reportValidity()) {
        status.textContent = "Please check the required fields and try again.";
        return;
      }

      const submitButton = contactForm.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      status.textContent = "Sending…";
      try {
        const response = await fetch(formEndpoint, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) {
          status.textContent = "The message could not be sent. Please try again later.";
          return;
        }
        contactForm.reset();
        status.textContent = "Your message was sent.";
      } catch (error) {
        status.textContent = "The message could not be sent. Check your connection and try again.";
      } finally {
        submitButton.disabled = false;
      }
    });
  }

  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const lightboxImage = lightbox.querySelector("img");
    const lightboxCaption = lightbox.querySelector("p");
    const closeButton = lightbox.querySelector(".lightbox-close");

    document.querySelectorAll(".gallery-item").forEach(function (item) {
      item.addEventListener("click", function () {
        const image = item.querySelector("img");
        lightboxImage.src = item.dataset.full;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = item.querySelector(".gallery-caption").textContent.trim();
        lightbox.showModal();
      });
    });

    closeButton.addEventListener("click", function () {
      lightbox.close();
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }
}());
