const menuButton = document.getElementById('nav-toggle-button');
const menuCheckbox = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('nav a[href^="#"]');
const filterButtons = document.querySelectorAll('.project-filter');
const projectItems = document.querySelectorAll('#projects article');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const contactForm = document.querySelector('#contact form');
const formStatus = document.getElementById('form-status');
const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    message: document.getElementById('message')
};
const errors = {
    name: document.getElementById('name-error'),
    email: document.getElementById('email-error'),
    message: document.getElementById('message-error')
};

document.addEventListener('DOMContentLoaded', () => {
    if (menuButton) {
        menuButton.addEventListener('click', toggleMenu);
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', handleAnchorClick);
    });

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => filterProjects(button.dataset.category));
    });

    projectItems.forEach((project) => {
        const image = project.querySelector('img');
        if (image) {
            image.addEventListener('click', () => openLightbox(image));
        }
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeLightbox();
        }
    });

    Object.values(fields).forEach((field) => {
        field.addEventListener('input', () => validateField(field));
    });

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
});

function toggleMenu() {
    const isOpen = !menuCheckbox.checked;
    menuCheckbox.checked = isOpen;
    menuButton.setAttribute('aria-expanded', String(isOpen));
}

function handleAnchorClick(event) {
    event.preventDefault();
    const target = document.querySelector(this.hash);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (menuCheckbox.checked) {
        toggleMenu();
    }
}

function filterProjects(category) {
    console.log('Filtering projects by category:', category);
    filterButtons.forEach((button) => {
        button.classList.toggle('active', button.dataset.category === category);
    });

    projectItems.forEach((item) => {
        const itemCategory = item.dataset.category;
        if (category === 'all' || itemCategory === category) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

function openLightbox(imageElement) {
    const title = imageElement.dataset.title || imageElement.alt || 'Project preview';
    lightboxImage.src = imageElement.src;
    lightboxImage.alt = title;
    lightboxCaption.textContent = title;
    lightbox.classList.add('visible');
    lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
    lightbox.classList.remove('visible');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
    lightboxCaption.textContent = '';
}

function validateField(field) {
    const name = field.name;
    let message = '';

    if (!field.value.trim()) {
        message = 'This field is required.';

    } else if (name === 'email' && !isValidEmail(field.value.trim())) {
        message = 'Please enter a valid email address.';
    }

    errors[name].textContent = message;
    errors[name].style.color = 'red';

    field.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function handleFormSubmit(event) {
    event.preventDefault();
    const allValid = Object.values(fields).reduce((valid, field) => validateField(field) && valid, true);

    if (!allValid) {
        formStatus.textContent = 'Please correct the errors above before sending.';
        formStatus.style.color = 'red';
        return;
    }

    formStatus.textContent = 'Thanks! Your message has been prepared for sending.';
    formStatus.style.color = 'green';
    contactForm.reset();
    Object.values(errors).forEach((error) => {
        error.textContent = '';
    });
}
