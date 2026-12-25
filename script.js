
// Выбор услуги при нажатии на кнопку

const serviceSelect = document.getElementById("service-select");

document.querySelectorAll("[data-service]").forEach(button => {
    button.addEventListener("click", () => {
        serviceSelect.value = button.dataset.service;
    });
});


// Просмотр фотографий в увеличенном размере

const dialog = document.getElementById("photo-dialog");
const largePhoto = document.getElementById("large-photo");
const closePhoto = document.getElementById("close-photo");

document.querySelectorAll(".gallery-photo").forEach(photo => {
    photo.addEventListener("click", () => {
        const styles = getComputedStyle(photo);

        largePhoto.style.backgroundPosition =
            styles.backgroundPosition;

        dialog.showModal();
    });
});

closePhoto.addEventListener("click", () => {
    dialog.close();
});

dialog.addEventListener("click", event => {
    if (event.target === dialog) {
        dialog.close();
    }
});


// Демонстрационная форма записи

const form = document.getElementById("booking-form");
const message = document.getElementById("form-message");
const dateInput = document.getElementById("booking-date");

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;

form.addEventListener("submit", event => {
    event.preventDefault();

    message.textContent =
        "Проверка пройдена! Это демонстрационная запись. Данные не отправлены.";

    form.reset();
});


// Плавное появление элементов

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll(
        ".service-card, .section-heading, .about-content, .gallery-photo"
    ).forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}
