// JavaScript interaktif untuk navigasi dan dropdown

document.addEventListener("DOMContentLoaded", () => {
  // Tombol "Lebih Lanjut" scroll ke bagian About
  const btnLebihLanjut = document.querySelector(".home-content button");
  const aboutSection = document.getElementById("about");

  if (btnLebihLanjut && aboutSection) {
    btnLebihLanjut.addEventListener("click", () => {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Navigasi menu scroll halus
  const navLinks = document.querySelectorAll(".nav-list a[href^='#']");
  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Highlight menu aktif saat scroll
  const sections = document.querySelectorAll("main section, .content-box > div[id]");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

    // Dropdown interaktif
  const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

  dropdownToggles.forEach(toggle => {
    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      const parent = toggle.parentElement;
      parent.classList.toggle("open");

      // Tutup dropdown lain jika ada
      dropdownToggles.forEach(otherToggle => {
        if (otherToggle !== toggle) {
          otherToggle.parentElement.classList.remove("open");
        }
      });
    });
  });

  // Klik di luar menu akan menutup semua dropdown
  document.addEventListener("click", (e) => {
    dropdownToggles.forEach(toggle => {
      const parent = toggle.parentElement;
      if (!parent.contains(e.target)) {
        parent.classList.remove("open");
      }
    });
  });

});
