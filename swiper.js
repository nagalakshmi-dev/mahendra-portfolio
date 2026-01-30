const swiper = new Swiper(".centerSwiper", {
  loop: true,
  speed: 800,

  slidesPerView: 3,
  spaceBetween: 40,

  centeredSlides: true,
  centerInsufficientSlides: true,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  navigation: {
    nextEl: ".swiper-button-next-custom",
    prevEl: ".swiper-button-prev-custom",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
  },

  on: {
    init() {
      this.update();
    },
  },
});
