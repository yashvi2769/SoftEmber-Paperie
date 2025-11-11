document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll('button-dot');
    const slides = document.querySelectorAll('.slide');

    buttons.forEach((button, index) => {
        button.addEventListener('click', function() {
            // Remove 'active' class from all buttons and slides
            slides.forEach(slide => slide.classList.remove('active'));
            buttons.forEach(btn => btn.classList.remove('active'));

            // Add 'active' class to the clicked button and corresponding slide
            slides[index].classList.add('active');
            button.classList.add('active');
        });    
    });

    //Set the first image and button as active by default
    slides[0].classList.add('active');
    buttons[0].classList.add('active');
});