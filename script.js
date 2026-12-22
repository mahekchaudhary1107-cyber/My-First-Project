
var slides = document.querySelectorAll(".slide");

var currentSlide = 0;

function showSlide(index) {

    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
}

// Previous and Next buttons
function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// Automatically change photo after 3 seconds
setInterval(function() {
    showSlide(currentSlide + 1);
}, 3000);
