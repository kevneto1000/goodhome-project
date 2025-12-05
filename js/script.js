let selectBtn = document.querySelectorAll(".discover .select button");

selectBtn.forEach((btn) => {
    btn.onclick = () => {
        selectBtn.forEach((button) => {button.classList.remove("active")});
        btn.classList.add("active");
    }
});


document.addEventListener("DOMContentLoaded", () => {

    let featuredBtn = document.querySelectorAll(".featured-properties-list li button ");
    let tabs = document.querySelectorAll(".featured-tab");

    featuredBtn.forEach((btn) => {
        btn.addEventListener("click", () => {
            featuredBtn.forEach((button) => {button.classList.remove("active")});
            tabs.forEach((tab) => {tab.classList.remove("active")});


            document.getElementById(btn.data.tab).classList.add("active");
            btn.classList.add("active");
        })
    });

});


var swiper = new Swiper(".citiesSwiper", {
    spaceBetween: 30, 
    slidesPerView: 1,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnIntereaction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    }, 
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
    },
});

var swiper = new Swiper(".brandSwiper", {
    spaceBetween: 30, 
    slidesPerView: 1,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnIntereaction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    }, 
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
    },
});


var swiper = new Swiper(".testimonialSwiper", {
    spaceBetween: 30, 
    slidesPerView: 1,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnIntereaction: false,
    },
});

AOS.init();