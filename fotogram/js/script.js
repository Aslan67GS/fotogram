document.addEventListener('DOMContentLoaded', function() {
    let images = [
        { src: './img/aqua-man.jpg', alt: 'Foto 1', title: 'Foto 1' },
        { src: './img/batman.jpg', alt: 'Foto 2', title: 'Foto 2' },
        { src: './img/black-panther.jpg', alt: 'Foto 3', title: 'Foto 3' },
        { src: './img/captain-america.jpg', alt: 'Foto 4', title: 'Foto 4' },
        { src: './img/captain-marvel.jpg', alt: 'Foto 5', title: 'Foto 5' },
        { src: './img/hulk.jpg', alt: 'Foto 6', title: 'Foto 6' },
        { src: './img/iron-man.jpg', alt: 'Foto 7', title: 'Foto 7' },
        { src: './img/justive-league.jpg', alt: 'Foto 8', title: 'Foto 8' },
        { src: './img/spider-man.jpg', alt: 'Foto 9', title: 'Foto 9' },
    ];

    let currentIndex = 0;

    window.openOverlay = function(index) {
        currentIndex = index;
        document.getElementById('overlay').style.display = 'flex';
        document.getElementById('backdrop').style.display = 'block';
        updateOverlay();
    };

    window.closeOverlay = function() {
        document.getElementById('overlay').style.display = 'none';
        document.getElementById('backdrop').style.display = 'none';
    };

    window.prevImage = function() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateOverlay();
    };

    window.nextImage = function() {
        currentIndex = (currentIndex + 1) % images.length;
        updateOverlay();
    };

    function updateOverlay() {
        let img = images[currentIndex];
        document.getElementById('overlay-image').src = img.src;
        document.getElementById('overlay-image').alt = img.alt;
        document.getElementById('img-number').innerText = `Bild ${currentIndex + 1} von ${images.length}`;
        document.getElementById('overlay-title').innerText = img.title;
    }

    document.addEventListener("keydown", function(event) {
        if (event.key === "ArrowRight") {
            nextImage();
        } else if (event.key === "ArrowLeft") {
            prevImage();
        }
    });

});