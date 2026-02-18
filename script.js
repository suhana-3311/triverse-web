let currentSlide = 0;
const slides = document.querySelectorAll(".project-slide");

function showSlide(index){
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide(){
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide(){
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

showSlide(currentSlide);

// Magnetic Button Effect

const magneticBtn = document.querySelector(".magnetic");

magneticBtn.addEventListener("mousemove", (e) => {
    const rect = magneticBtn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    magneticBtn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
});

magneticBtn.addEventListener("mouseleave", () => {
    magneticBtn.style.transform = "translate(0px, 0px)";
});
