;(function () {
  'use strict'
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
  const toggle = document.querySelector('.nav-toggle')
  const links = document.querySelector('.nav-links')
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = !links.classList.contains('open')
      links.classList.toggle('open', open)
      toggle.classList.toggle('open', open)
      toggle.setAttribute('aria-expanded', open)
    })

    document.querySelectorAll('.dropdown-trigger').forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        if (!window.matchMedia('(max-width: 992px)').matches) return

        event.preventDefault()
        const parent = trigger.closest('.nav-dropdown')
        if (!parent) return

        document.querySelectorAll('.nav-dropdown').forEach((item) => {
          if (item !== parent) {
            item.classList.remove('active')
            const itemTrigger = item.querySelector('.dropdown-trigger')
            if (itemTrigger) itemTrigger.setAttribute('aria-expanded', 'false')
          }
        })

        const open = !parent.classList.contains('active')
        parent.classList.toggle('active', open)
        trigger.setAttribute('aria-expanded', open)
      })
    })

    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !links.contains(e.target)) {
        links.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false')
        document.querySelectorAll('.nav-dropdown.active').forEach((item) => {
          item.classList.remove('active')
          const itemTrigger = item.querySelector('.dropdown-trigger')
          if (itemTrigger) itemTrigger.setAttribute('aria-expanded', 'false')
        })
      }
    })
  }
  const page = location.pathname.split('/').pop() || 'index.html'
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === page)
  })
  const yearEl = document.querySelector('[data-year]')
  if (yearEl) yearEl.textContent = new Date().getFullYear()
  const btt = document.querySelector('.back-to-top')
  if (btt) {
    window.addEventListener('scroll', () => btt.classList.toggle('show', window.scrollY > 400), { passive: true })
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')
      if (id === '#') return
      const t = document.querySelector(id)
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }) }
    })
  })
  const heroImgs = document.querySelectorAll('.hero-bg img')
  if (heroImgs.length > 1) {
    let i = 0
    setInterval(() => {
      heroImgs[i].classList.remove('active')
      i = (i + 1) % heroImgs.length
      heroImgs[i].classList.add('active')
    }, 6000)
  }
  const form = document.querySelector('[data-form]')
  if (form) {
    const ok = form.querySelector('.form-ok')
    const err = form.querySelector('.form-err')
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      let valid = true
      form.querySelectorAll('[required]').forEach((el) => { if (!el.value.trim()) valid = false })
      if (ok) ok.classList.remove('show')
      if (err) err.classList.remove('show')
      if (valid) {
        if (ok) ok.classList.add('show')
        form.reset()
      } else {
        if (err) err.classList.add('show')
      }
    })
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'))
  }
})()


// Contact
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");

  if (!form) return;

  const submitBtn = document.getElementById("contactSubmit");
  const submitText = document.getElementById("submitText");

  const successMsg = document.getElementById("formSuccess");
  const errorMsg = document.getElementById("formError");

  form.addEventListener("submit", async function (e) {

    e.preventDefault();

    successMsg.classList.remove("show");
    errorMsg.classList.remove("show");

    // Validate form
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    submitBtn.disabled = true;
    submitText.textContent = "Sending Message...";

    try {

      const formData = new FormData(form);

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            Accept: "application/json"
          },
          body: formData
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {

        successMsg.textContent =
          "Thank you! Your message has been sent successfully.";

        successMsg.classList.add("show");

        form.reset();

      } else {

        errorMsg.textContent =
          result.message || "Unable to send your message. Please try again.";

        errorMsg.classList.add("show");

      }

    } catch (error) {

      errorMsg.textContent =
        "Network error! Please check your internet connection.";

      errorMsg.classList.add("show");

    } finally {

      submitBtn.disabled = false;
      submitText.textContent = "Send Message →";

    }

  });

});

// Quote
document.addEventListener("DOMContentLoaded", function () {
  const projectForm = document.getElementById("projectForm");
  if (!projectForm) return;

  const submitBtn = document.getElementById("submitBtn");
  const btnText = document.getElementById("btnText");
  const formResult = document.getElementById("formResult");

  if (!submitBtn || !btnText || !formResult) return;

  projectForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!projectForm.checkValidity()) {
      projectForm.reportValidity();
      return;
    }

    submitBtn.disabled = true;
    btnText.textContent = "Sending your inquiry...";

    formResult.className = "form-result";
    formResult.style.display = "none";

    try {
    const formData = new FormData(projectForm);
    formData.set("replyto", projectForm.elements.email.value);

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            Accept: "application/json"
          },
          body: formData
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {

        formResult.textContent =
          "✓ Thank you! Your project inquiry has been submitted successfully. Our team will contact you soon.";

        formResult.className = "form-result success";

        projectForm.reset();

      } else {
        throw new Error(
          result.message || result.error || "Submission failed."
        );
      }

    } catch (error) {

      formResult.textContent =
        "Something went wrong. Please try again or contact our team directly.";

      formResult.className = "form-result error";

      console.error("Web3Forms Error:", error);

    } finally {

      submitBtn.disabled = false;
      btnText.textContent = "Submit Project Inquiry";

    }
  });
});


// Client


const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});
