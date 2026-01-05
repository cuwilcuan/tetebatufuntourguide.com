// === MOBILE MENU ===
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

if (mobileToggle && navMenu) {
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

// dropdown click di mobile (biar bisa buka-tutup)
const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {
  const dropdown = item.querySelector('.dropdown');
  if (dropdown) {
    item.addEventListener('click', e => {
      // kalau di mobile baru main klik
      if (window.innerWidth <= 968) {
        e.stopPropagation();
        item.classList.toggle('active');
      }
    });
  }
});

// === HERO CAROUSEL ===
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dot');
const prevBtn = document.querySelector('.hero-prev');
const nextBtn = document.querySelector('.hero-next');

let currentIndex = 0;
let timer;

function showSlide(index) {
  if (!slides.length) return;
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;

  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));

  slides[index].classList.add('active');
  dots[index].classList.add('active');
  currentIndex = index;
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

function startAutoPlay() {
  timer = setInterval(nextSlide, 5000); // 5 detik
}

function resetAutoPlay() {
  clearInterval(timer);
  startAutoPlay();
}

// tombol
if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
  });
}

// dots
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    const index = parseInt(dot.dataset.index, 10);
    showSlide(index);
    resetAutoPlay();
  });
});

// init
showSlide(0);
startAutoPlay();

// ===== GALLERY CAROUSEL =====
document.addEventListener("DOMContentLoaded", function () {
  const mainImage = document.getElementById("galleryMainImage");
  const thumbs = document.querySelectorAll(".thumb");
  const prevBtn = document.querySelector(".gallery-nav.prev");
  const nextBtn = document.querySelector(".gallery-nav.next");

  if (!mainImage || !thumbs.length) return;

  let currentIndex = 0;

  function showGalleryImage(index) {
    if (index < 0) index = thumbs.length - 1;
    if (index >= thumbs.length) index = 0;

    mainImage.src = thumbs[index].src;

    thumbs.forEach(t => t.classList.remove("active"));
    thumbs[index].classList.add("active");

    currentIndex = index;
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
      showGalleryImage(index);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showGalleryImage(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showGalleryImage(currentIndex + 1);
    });
  }

  // INIT – ini yang bikin gambar besar langsung muncul
  showGalleryImage(0);
});

// BOOKING FORM
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("whatsapp").value;
  const tour = document.getElementById("package").value;
  const date = document.getElementById("date").value;
  const guests = document.getElementById("guests").value;
  const pickup = document.getElementById("pickup").value;
  const message = document.getElementById("message").value;

  const text = `
Hello Tetebatu Fun Tour Guide 👋

*Booking Request*
Name: ${name}
Email: ${email}
WhatsApp: ${phone}

Tour Package: ${tour}
Travel Date: ${date}
Number of Guests: ${guests}
Pickup Location: ${pickup}

Special Request:
${message}
  `;

  const whatsappURL = `https://wa.me/6287743981924?text=${encodeURIComponent(text)}`;
  window.open(whatsappURL, "_blank");
});


