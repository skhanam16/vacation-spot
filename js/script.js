const navToggle = document.getElementById("nav-toggle");
const links = document.getElementById("nav-links");

navToggle.addEventListener('click', () => {
    links.classList.toggle('show-links');
});