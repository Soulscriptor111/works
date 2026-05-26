const isLoginPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.split('/').pop() === '';
const isLoggedIn = localStorage.getItem('userSession') === 'true';

const dictionary = {
    en: {
        "nav-home": "Home",
        "nav-about": "About Me",
        "nav-contact": "Contact",
        "hero-title": "Welcome, I am Gentil Dev",
        "form-title": "Join Me",
        "input-user": "Username",
        "input-pass": "Password",
        "btn-submit": "Join",
        "login-btn": "Login",
        "logout-btn": "Logout",
        "proj-1-title": "Project One",
        "proj-1-desc": "A web development application built with modern technologies.",
        "proj-2-title": "Project Two",
        "proj-2-desc": "An interactive user interface showcasing smooth animations.",
        "proj-3-title": "Project Three",
        "proj-3-desc": "A mobile-responsive design optimized for performance.",
        "dash-title": "Currency Exchange System",
        "label-amount": "Amount",
        "label-from": "From",
        "label-to": "To",
        "label-converted": "Converted Amount",
        "btn-convert": "Convert",
        "footer-privacy": "Privacy Policy",
        "footer-terms": "Terms of Service",
        "about-mission-title": "Our Mission",
        "about-mission-desc": "To craft ultra-lightweight, lightning-fast web architectures that prioritize functional accessibility, minimalism, and flawless localization setups for global reach.",
        "about-vision-title": "Our Vision",
        "about-vision-desc": "To redefine localized workspace layouts where interaction boundaries collapse, delivering high-fidelity performance screens across all screen parameters securely.",
        "contact-title": "Get In Touch",
        "contact-name": "Your Name",
        "contact-email": "Your Email Address",
        "contact-msg": "Your Message...",
        "contact-send": "Send Message"
    },
    fr: {
        "nav-home": "Accueil",
        "nav-about": "À Propos",
        "nav-contact": "Contact",
        "hero-title": "Bienvenue, je suis Gentil Dev",
        "form-title": "Rejoignez-moi",
        "input-user": "Nom d'utilisateur",
        "input-pass": "Mot de passe",
        "btn-submit": "S'inscrire",
        "login-btn": "Connexion",
        "logout-btn": "Déconnexion",
        "proj-1-title": "Projet Un",
        "proj-1-desc": "Une application de développement web construite avec des technologies modernes.",
        "proj-2-title": "Projet Deux",
        "proj-2-desc": "Une interface utilisateur interactive présentant des animations fluides.",
        "proj-3-title": "Projet Trois",
        "proj-3-desc": "Un design réactif mobile optimisé pour les performances.",
        "dash-title": "Système de Change de Devises",
        "label-amount": "Montant",
        "label-from": "De",
        "label-to": "À",
        "label-converted": "Montant Converti",
        "btn-convert": "Convertir",
        "footer-privacy": "Politique de Confidentialité",
        "footer-terms": "Conditions d'Utilisation",
        "about-mission-title": "Notre Mission",
        "about-mission-desc": "Concevoir des architectures web ultra-légères et ultra-rapides qui privilégient l'accessibilité fonctionnelle, le minimalisme et des configurations de localisation parfaites pour une portée mondiale.",
        "about-vision-title": "Notre Vision",
        "about-vision-desc": "Redéfinir les configurations d'espaces de travail localisés où les barrières d'interaction s'effacent, offrant des écrans de performance haute fidélité de manière sécurisée.",
        "contact-title": "Contactez-Moi",
        "contact-name": "Votre Nom",
        "contact-email": "Votre Adresse Email",
        "contact-msg": "Votre Message...",
        "contact-send": "Envoyer le Message"
    }
};
function applyLanguage(lang) {
    const translation = dictionary[lang];
    if (!translation) return;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translation[key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation[key];
            } else {
                element.textContent = translation[key];
            }
        }
    });
}

const savedLang = localStorage.getItem('preferredLang') || 'en';
applyLanguage(savedLang);

document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(savedLang);

    const langSelect = document.getElementById('lang');
    if (langSelect) {
        langSelect.value = savedLang;
        langSelect.addEventListener('change', (event) => {
            const chosen = event.target.value;
            localStorage.setItem('preferredLang', chosen);
            applyLanguage(chosen);
        });
    }

    const currentLinks = document.querySelectorAll('.nav-links-box ul a');
    currentLinks.forEach(link => {
        if (!isLoggedIn) {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                alert("Please login first!");
            });
        } else if (link.href === window.location.href) {
            link.classList.add('current-page');
        }
    });

    const menuToggle = document.getElementById('menuToggle');
    const navContainer = document.getElementById('navContainer');
    if (menuToggle && navContainer) {
        menuToggle.addEventListener('click', () => {
            navContainer.classList.toggle('show-menu');
        });
    }

    const loginFormCont = document.getElementById('loginCont');
    const showLoginBtn = document.getElementById('show');
    const loginForm = document.getElementById('form');
    const logoutBtn = document.getElementById('logout-btn');

    if (showLoginBtn && loginFormCont) {
        showLoginBtn.addEventListener('click', () => {
            loginFormCont.classList.toggle('active');
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            localStorage.setItem('userSession', 'true');
            window.location.href = './public/home.html';
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('userSession');
            window.location.href = '../index.html';
        });
    }

    const amountInput = document.getElementById('amount');
    const fromCurrency = document.getElementById('fromCurrency');
    const toCurrency = document.getElementById('toCurrency');
    const convertBtn = document.getElementById('convertBtn');
    const convertedAmountDisplay = document.getElementById('convertedAmount');

    if (convertBtn && amountInput && fromCurrency && toCurrency && convertedAmountDisplay) {
        const exchangeRates = {
            USD: { USD: 1, EUR: 0.92, RWF: 1300 },
            EUR: { USD: 1.09, EUR: 1, RWF: 1410 },
            RWF: { USD: 0.00077, EUR: 0.00071, RWF: 1 }
        };

        convertBtn.addEventListener('click', () => {
            const amount = parseFloat(amountInput.value);
            const from = fromCurrency.value;
            const to = toCurrency.value;

            if (isNaN(amount) || amount <= 0) {
                convertedAmountDisplay.textContent = "0.00";
                return;
            }

            const rate = exchangeRates[from][to];
            const result = amount * rate;
            convertedAmountDisplay.textContent = result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + to;
        });
    }

    const liveClockElement = document.getElementById('live-clock');
    if (liveClockElement) {
        function updateClock() {
            const now = new Date();
            liveClockElement.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
        }
        setInterval(updateClock, 1000);
        updateClock();
    }
});