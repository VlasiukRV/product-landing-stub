// Loaded on demand by TestimonialsSection.astro. The static imports live in this separate file
// so that unused Swiper modules are left out of the bundle.
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

export function initSwiper(el: HTMLElement) {
    new Swiper(el, {
        modules: [Navigation, Pagination],
        loop: true,
        spaceBetween: 30,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        }
    });
}
