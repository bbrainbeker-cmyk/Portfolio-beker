/*Activation du mode sombre*/
document.addEventListener('DOMContentLoaded', () => {
  const toggleSwitch = document.getElementById('toggle-switch');
  const body = document.body;
  toggleSwitch.addEventListener('click', () => {
      body.classList.toggle('dark');
  });
});

/* Menu mobile */
function myMenuFunction() {
    const menu = document.getElementById("myNavMenu");
    menu.classList.toggle("responsive");
}

/* Fermer le menu après sélection */
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("myNavMenu")
            .classList.remove("responsive");
    });
});

/*Ajout d'une ombre à la barre de navigation lors du défilement*/
window.onscroll = function() {headerShadow()};
function headerShadow() {
  const navHeader =document.getElementById("header");
  if (document.body.scrollTop > 50 || document.documentElement.scrollTop >  50) {
    navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.8)";
    navHeader.style.height = "70px";
    navHeader.style.lineHeight = "70px";
  } else {
    navHeader.style.boxShadow = "none";
    navHeader.style.height = "90px";
    navHeader.style.lineHeight = "90px";
  }
}

/*Effet de frappe*/
var typingEffect = new Typed(".typedText",{
  strings : ["codeur","développeur","Admin Réseau",],
  loop : true,
  typeSpeed : 100, 
  backSpeed : 80,
  backDelay : 2000
})

/*animation au défilement*/
const sr = ScrollReveal({
  origin: 'top',
  distance: '80px',
  duration: 2000,
  reset: true     
})

/*Accueil*/
sr.reveal('.featured-text-card',{})
sr.reveal('.featured-name',{delay: 100})
sr.reveal('.featured-text-info',{delay: 200})
sr.reveal('.featured-text-btn',{delay: 200})
sr.reveal('.social_icons',{delay: 200})
sr.reveal('.featured-image',{delay: 300})
/*Projets box*/
sr.reveal('.project-box',{interval: 200})
/*Titres*/
sr.reveal('.top-header',{})

/*Animation de défilement gauche-droite*/
/*info sur la page À propos et contact*/
const srLeft = ScrollReveal({
  origin: 'left',
distance: '80px',
duration: 2000,
reset: true
})
srLeft.reveal('.about-info',{delay: 100})
srLeft.reveal('.contact-info',{delay: 100})
/*À propos des compétences et formulaire*/
const srRight = ScrollReveal({
  origin: 'right',
distance: '80px',
duration: 2000,
reset: true
})
srRight.reveal('.skills-box',{delay: 100})
srRight.reveal('.form-control',{delay: 100})

/* Gestion des liens actifs */
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;

        const link = document.querySelector(
            '.nav-menu a[href="#' + section.id + '"]'
        );

        if (!link) return;

        if (scrollY >= sectionTop && scrollY < sectionBottom) {
            document.querySelectorAll(".nav-link")
                .forEach(item => item.classList.remove("active-link"));

            link.classList.add("active-link");
        }
    });
}

window.addEventListener("scroll", scrollActive);

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async function (event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    const sendButton = document.getElementById("send-button");
    const buttonText = document.getElementById("button-text");

    const successMessage = document.getElementById("success-message");
    const errorMessage = document.getElementById("error-message");

    // Réinitialiser les messages
    successMessage.textContent = "";
    errorMessage.textContent = "";

    // Activer le chargement
    sendButton.disabled = true;
    buttonText.innerHTML = '<span class="loader"></span>Envoi en cours...';

    try {

        // Envoyer les données à Formspree
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        const result = await response.json();

        if (response.ok) {

            // Afficher le succès
            successMessage.textContent =
                "Votre message a été envoyé avec succès !";

            // Vider les champs
            contactForm.reset();

        } else {

            errorMessage.textContent =
                result.errors
                    ? result.errors.map(error => error.message).join(", ")
                    : "Une erreur est survenue. Réessayez.";

        }

    } catch (error) {

        errorMessage.textContent =
            "Impossible d'envoyer le message. Vérifiez votre connexion.";

    } finally {

        // Arrêter le chargement
        sendButton.disabled = false;
        buttonText.textContent = "Envoyer";

    }

});



