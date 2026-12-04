new Swiper('.bg-swiper', { loop: true, effect: 'fade', fadeEffect: { crossFade: true }, speed: 1500, allowTouchMove: false, autoplay: { delay: 4000, disableOnInteraction: false } });
new Swiper('.cards', {
    loop: true, loopAdditionalSlides: 2, spaceBetween: 24, slidesPerView: 1,
    pagination: { el: '.cards-shell .swiper-pagination', clickable: true },
    navigation: { nextEl: '.cards-shell .swiper-button-next', prevEl: '.cards-shell .swiper-button-prev' },
    breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
});
var burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.addEventListener('click', function () { burger.classList.toggle('open'); menu.classList.toggle('open') });
menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { burger.classList.remove('open'); menu.classList.remove('open') }) });
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
        var t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - 72, behavior: 'smooth' }) }
    })
});