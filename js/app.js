// js/app.js – Global functionality: Navbar, authentication state, utilities

// Navbar scroll effect
function initNavbar() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });

  // Hamburger menu
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }

  // User dropdown
  document.querySelectorAll(".btn-user-dropdown").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      btn.closest(".dropdown").classList.toggle("active");
    });
  });
  document.addEventListener("click", () => {
    document
      .querySelectorAll(".dropdown.active")
      .forEach((d) => d.classList.remove("active"));
  });
}

// Auth state observer – update UI based on login status
function observeAuthState() {
  auth.onAuthStateChanged((user) => {
    const authBtns = document.querySelectorAll('[id^="navAuthBtns"]');
    const userMenus = document.querySelectorAll('[id^="navUserMenu"]');
    const avatarImgs = document.querySelectorAll('[id^="navAvatar"]');

    if (user) {
      // User is signed in
      authBtns.forEach((el) => (el.style.display = "none"));
      userMenus.forEach((el) => (el.style.display = "block"));
      const photoURL =
        user.photoURL ||
        `https://ui-avatars.com/api/?name=${user.displayName || user.email}&background=ff6b35&color=fff&size=40`;
      avatarImgs.forEach((img) => (img.src = photoURL));
      // Update feed avatar if present
      const feedAvatar = document.getElementById("feedUserAvatar");
      if (feedAvatar) feedAvatar.src = photoURL;
    } else {
      // Signed out
      authBtns.forEach((el) => (el.style.display = "flex"));
      userMenus.forEach((el) => (el.style.display = "none"));
    }
  });
}

// Logout functionality
function setupLogout() {
  document
    .querySelectorAll('[id^="logoutBtn"], .logout-link')
    .forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        auth.signOut().then(() => {
          window.location.href = "index.html";
        });
      });
    });
}

// Initialize global features
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  observeAuthState();
  setupLogout();
});
