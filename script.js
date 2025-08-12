// ---------- دوران الصورة عند الضغط ----------
const img = document.getElementById('myImage');
if (img) {
  img.addEventListener('click', function () {
    img.style.transition = 'transform 1s ease';
    img.style.transform = 'rotate(360deg)';
    setTimeout(() => {
      img.style.transform = 'rotate(0deg)';
    }, 1000);
  });
}

// ---------- إرسال نموذج التواصل ----------
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you, your message has been sent!');
    form.reset();
  });
}

// ---------- سلايدر الصور ----------
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;

function updateSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dotsContainer.children[i].classList.toggle("active", i === index);
  });
}

function createDots() {
  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      currentSlide = i;
      updateSlide(currentSlide);
    });
    dotsContainer.appendChild(dot);
  });
}

document.getElementById("next")?.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  updateSlide(currentSlide);
});

document.getElementById("prev")?.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateSlide(currentSlide);
});

if (dotsContainer) {
  createDots();
}

// ---------- تصفية المشاريع حسب النوع ----------
function filterProjects(type) {
  const projects = document.querySelectorAll('.project');
  projects.forEach(project => {
    if (type === 'all') {
      project.style.display = 'block';
    } else {
      if (project.classList.contains(type)) {
        project.style.display = 'block';
      } else {
        project.style.display = 'none';
      }
    }
  });
}
