// ================= HERO SLIDER =================

const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

setInterval(() => {
    currentSlide++;
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    showSlide(currentSlide);
}, 3000);

// ================= MOBILE MENU =================

const menuBtn = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// ================= HEADER SCROLL =================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){
        header.classList.add("scrolled");
    }else{
        header.classList.remove("scrolled");
    }

});

// ================= SCROLL TOP =================

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }

    });

    topBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


const counters = document.querySelectorAll(".counter-number");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }

    };

    updateCounter();

});// ================= REVIEW SLIDER =================

const reviews = document.querySelectorAll(".review");

let currentReview = 0;

function showReview(index) {
    reviews.forEach(review => review.classList.remove("active"));
    reviews[index].classList.add("active");
}

setInterval(() => {

    currentReview++;

    if (currentReview >= reviews.length) {
        currentReview = 0;
    }

    showReview(currentReview);

}, 3000);

// ================= ACTIVE MENU =================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ================= DARK MODE =================

const darkBtn = document.getElementById("darkMode");

// Page खुल्दा पुरानो Theme Load गर्ने
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    darkBtn.innerHTML = "☀️";
}

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        darkBtn.innerHTML = "☀️";
        localStorage.setItem("theme","dark");
    }else{
        darkBtn.innerHTML = "🌙";
        localStorage.setItem("theme","light");
    }

});

// ================= LIGHTBOX =================

const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    });

});

if(closeBtn){

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

}

if(lightbox){

lightbox.addEventListener("click", (e) => {

    if(e.target===lightbox){
        lightbox.style.display="none";
    }

});

}

// Contact Form Success Message

const form = document.querySelector(".contact-form form");
const successMsg = document.getElementById("successMsg");

if(form){

form.addEventListener("submit", function(){

successMsg.style.display = "block";

});

}

// Current Year

const year = document.getElementById("year");

if(year){
    year.innerHTML = new Date().getFullYear();
}

// Loader

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.style.display = "none";
        }, 1500);
    }

});

// ================= SMOOTH MENU SCROLL =================

document.querySelectorAll('nav a').forEach(anchor => {

    anchor.addEventListener('click', function(e){

        const href = this.getAttribute('href');

        // यदि Logout, Login वा बाहिरी Link हो भने Smooth Scroll नगर्ने
        if (href === "#" || !href.startsWith("#")) {
            return;
        }

        // Page Jump हुन नदिने
        e.preventDefault();

        // सम्बन्धित Section खोज्ने
        const target = document.querySelector(href);

        // Section भेटियो भने त्यहाँ Scroll गर्ने
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});

// ================= SHOP STATUS =================

const shopStatus = document.getElementById("shopStatus");

if(shopStatus){

    const now = new Date();
    const hour = now.getHours();

    if(hour >= 7 && hour < 19){
        shopStatus.innerHTML = "🟢 Open Now (7 AM - 7 PM)";
    }else{
        shopStatus.innerHTML = "🔴 Closed Now";
    }

}

// Logo Click -> Smooth Scroll to Top

const logo = document.querySelector(".logo");

if (logo) {
    logo.addEventListener("click", function (e) {
        e.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}