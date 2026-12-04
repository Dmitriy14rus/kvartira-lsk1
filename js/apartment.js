var apartments = {
    '1': { rooms: 1, beds: 1, address: 'г. Ленск, ул. Ленина 1', image: './img/kv1.jpg' },
    '2': { rooms: 2, beds: 2, address: 'г. Ленск, ул. Победы 1', image: './img/kv2.jpg' },
    '3': { rooms: 1, beds: 1, address: 'г. Ленск, ул. Пролетарская 1', image: './img/kv3.jpg' },
    '4': { rooms: 2, beds: 2, address: 'г. Ленск, ул. Дзержинского 20', image: './img/kv4.jpg' }
};
var apartment = apartments[new URLSearchParams(window.location.search).get('id')];

if (!apartment) {
    document.querySelector('.apartment-page .container').innerHTML =
        '<a class="apartment-back" href="index.html#catalog">← Вернуться в каталог</a>' +
        '<h1>Квартира не найдена</h1>' +
        '<p>Выберите квартиру в каталоге, чтобы посмотреть её описание.</p>';
} else {
    var photos = [apartment.image]
        .concat(['./img/kv1.jpg', './img/kv2.jpg', './img/kv3.jpg', './img/kv4.jpg']
            .filter(function (image) { return image !== apartment.image; }))
        .map(function (image, index) {
            return { src: image, alt: 'Квартира — фотография ' + (index + 1) };
        });

    document.title = apartment.rooms + '-комнатная квартира — Квартиры в Ленске';
    document.getElementById('apartment-title').textContent = apartment.rooms + '-комнатная квартира';
    document.getElementById('apartment-address').textContent = apartment.address;
    document.getElementById('apartment-rooms').textContent = apartment.rooms;
    document.getElementById('apartment-beds').textContent = apartment.beds;
    document.getElementById('apartment-price').textContent = '3000 ₽ / сутки';

    photos.forEach(function (photo, index) {
        var gallerySlide = document.createElement('div');
        gallerySlide.className = 'swiper-slide';
        gallerySlide.setAttribute('role', 'button');
        gallerySlide.setAttribute('tabindex', '0');
        gallerySlide.setAttribute('aria-label', 'Увеличить фотографию ' + (index + 1));

        var thumbnail = document.createElement('img');
        thumbnail.src = photo.src;
        thumbnail.alt = photo.alt;
        thumbnail.loading = 'lazy';
        gallerySlide.appendChild(thumbnail);
        document.getElementById('gallery-slides').appendChild(gallerySlide);

        var lightboxSlide = document.createElement('div');
        lightboxSlide.className = 'swiper-slide';
        var fullImage = document.createElement('img');
        fullImage.src = photo.src;
        fullImage.alt = photo.alt;
        lightboxSlide.appendChild(fullImage);
        document.getElementById('lightbox-slides').appendChild(lightboxSlide);

        gallerySlide.addEventListener('click', function () {
            openLightbox(index);
        });
        gallerySlide.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openLightbox(index);
            }
        });
    });

    var lightbox = document.getElementById('lightbox');
    var lightboxSwiper = new Swiper('.lightbox-swiper', {
        loop: true,
        init: false,
        navigation: {
            nextEl: '.lightbox-carousel .swiper-button-next',
            prevEl: '.lightbox-carousel .swiper-button-prev'
        }
    });
    new Swiper('.apartment-gallery', {
        loop: true,
        spaceBetween: 16,
        slidesPerView: 1.2,
        pagination: {
            el: '.apartment-gallery .swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.apartment-gallery-shell .swiper-button-next',
            prevEl: '.apartment-gallery-shell .swiper-button-prev'
        },
        breakpoints: {
            600: { slidesPerView: 2 }
        }
    });

    function openLightbox(index) {
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        if (!lightboxSwiper.initialized) {
            lightboxSwiper.init();
        } else {
            lightboxSwiper.update();
        }
        lightboxSwiper.slideToLoop(index, 0);
        document.getElementById('lightbox-close').focus();
    }

    function closeLightbox() {
        lightbox.classList.remove('is-open');
        document.body.style.overflow = '';
    }

    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
}

var burger = document.getElementById('burger');
var menu = document.getElementById('menu');
burger.addEventListener('click', function () {
    var isOpen = burger.classList.toggle('open');
    menu.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
});
