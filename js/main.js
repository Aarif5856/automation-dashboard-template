document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;

  // =========================================================
  // 1) THEME LOADING (GLOBAL)
  // =========================================================
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    root.classList.remove("theme-dark");
    root.classList.add("theme-light");
  } else {
    root.classList.remove("theme-light");
    root.classList.add("theme-dark");
  }

  // =========================================================
  // 2) THEME TOGGLE (GLOBAL)
  // =========================================================
  const toggleBtn = document.querySelector("#theme-toggle");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isLight = root.classList.contains("theme-light");

      if (isLight) {
        root.classList.remove("theme-light");
        root.classList.add("theme-dark");
        localStorage.setItem("theme", "dark");
      } else {
        root.classList.remove("theme-dark");
        root.classList.add("theme-light");
        localStorage.setItem("theme", "light");
      }
    });
  }

  // =========================================================
  // 3) PAGE REDIRECT HELPER (smooth fade-out)
  // =========================================================
  function redirect(url, delay = 300) {
    document.body.classList.add("page-fade-out");
    setTimeout(() => {
      window.location.href = url;
    }, delay);
  }

  // =========================================================
  // 4) LOGIN DEMO
  // =========================================================
  const loginForm = document.querySelector(".login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      redirect("/source/index.html");
    });
  }

  // =========================================================
  // 5) REGISTER DEMO
  // =========================================================
  const registerForm = document.querySelector(".register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      redirect("/source/pages/email-verification.html");
    });
  }

  // =========================================================
  // 6) FORGOT PASSWORD DEMO
  // =========================================================
  const forgotForm = document.querySelector(".forgot-form");
  if (forgotForm) {
    forgotForm.addEventListener("submit", (e) => {
      e.preventDefault();
      redirect("/source/pages/email-verification.html");
    });
  }

  // =========================================================
  // 7) EMAIL VERIFICATION DEMO
  // =========================================================
  const resendBtn = document.querySelector(".btn-resend");
  if (resendBtn) {
    resendBtn.addEventListener("click", (e) => {
      e.preventDefault();
      redirect("/source/pages/email-verified.html");
    });
  }

  // =========================================================
  // 8) VERIFIED SUCCESS → LOGIN PAGE
  // =========================================================
  const verifiedBtn = document.querySelector(".btn-go-login");
  if (verifiedBtn) {
    verifiedBtn.addEventListener("click", (e) => {
      e.preventDefault();
      redirect("/source/pages/login.html");
    });
  }
});

const dots = document.querySelectorAll(".chart-dot");
const tooltip = document.getElementById("chartTooltip");

dots.forEach(dot => {
  dot.addEventListener("mousemove", e => {
    tooltip.style.opacity = 1;
    tooltip.style.left = `${e.pageX}px`;
    tooltip.style.top = `${e.pageY - 30}px`;
    tooltip.innerText = dot.dataset.value;
  });

  dot.addEventListener("mouseleave", () => {
    tooltip.style.opacity = 0;
  });
});
