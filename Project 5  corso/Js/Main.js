
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 100) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

const btn = document.getElementById("themeBtn");
const  html = document.documentElement;

btn.addEventListener("click", function(){
    if (html.getAttribute('data-bs-theme') === 'light') {
        html.setAttribute('data-bs-theme', 'dark');
        btn.textContent = 'Light';
        btn.style.backgroundColor = 'white'; // پس‌زمینه دکمه سفید
        btn.style.color = 'black';
    } else {
        html.setAttribute('data-bs-theme', 'light');
        btn.textContent = 'Dark';
        btn.style.backgroundColor = 'black'; // پس‌زمینه دکمه سیاه
        btn.style.color = 'white';
    }
});