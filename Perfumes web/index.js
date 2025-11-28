const navBarUl = document.querySelector("#navbar nav ul");
const menuIcon = document.getElementById("menuIcon");
const heroSection = document.getElementById("heroSection")


if (menuIcon && navBarUl) {
    menuIcon.addEventListener("click", () => {
        navBarUl.classList.toggle("active");
        menuIcon.classList.toggle("fa-bars");
        menuIcon.classList.toggle("fa-times");

        menuIcon.classList.toggle("active");
    });
} else {
    console.warn('Menu toggle init: missing #navbar nav ul or #menuIcon');
}
const links = document.querySelectorAll("#navbar nav ul li.link");
links.forEach(link => {
    link.addEventListener("click", () => {
        const navBarUl = document.querySelector("#navbar nav ul");
        const menuIcon = document.getElementById("menuIcon");   
        if (navBarUl.classList.contains("active")) {
            navBarUl.classList.remove("active");
            menuIcon.classList.remove("fa-times");
            menuIcon.classList.add("fa-bars");
        }
    });
});

const discoverBtn = document.getElementById("discoverBtn");
discoverBtn.addEventListener("click", () => {
    heroSection.scrollIntoView({ behavior: 'smooth' });
    window.location.href = '#perfumeSection';
});


const navigation = document.querySelector('.navigation');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (Math.abs(currentScrollY - lastScrollY) > 5) {
        if (currentScrollY > lastScrollY) {
            navigation.style.transform = 'translateY(-100%)';
        } else {
            navigation.style.transform = 'translateY(0)';
        }
        lastScrollY = currentScrollY;
    }
}, { passive: true });


const viewAllBtn = document.getElementById('viewAllBtn');
viewAllBtn.addEventListener('click', () => {
    window.location.href = 'fragrances.html';
});

