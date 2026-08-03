/* =========================================================
   SACHEDA CONSTRUCTION — Interactions
   ========================================================= */
(function () {
    'use strict';

    /* ---------- Header sticky ---------- */
    var header = document.getElementById('header');
    var toTop = document.getElementById('toTop');

    function onScroll() {
        var y = window.scrollY;
        header.classList.toggle('scrolled', y > 30);
        toTop.classList.toggle('show', y > 600);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Navigation mobile ---------- */
    var burger = document.getElementById('navBurger');
    var closeBtn = document.getElementById('navClose');
    var nav = document.getElementById('nav');

    function openNav() {
        nav.classList.add('open');
        document.body.classList.add('nav-open');
        burger.setAttribute('aria-expanded', 'true');
    }
    function closeNav() {
        nav.classList.remove('open');
        document.body.classList.remove('nav-open');
        burger.setAttribute('aria-expanded', 'false');
    }

    burger.addEventListener('click', openNav);
    closeBtn.addEventListener('click', closeNav);

    // Fermer le menu quand on clique sur un lien
    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeNav);
    });

    // Fermer en cliquant sur l'overlay
    document.addEventListener('click', function (e) {
        if (document.body.classList.contains('nav-open') &&
            !nav.contains(e.target) &&
            !burger.contains(e.target)) {
            closeNav();
        }
    });

    // Échap pour fermer
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeNav();
    });

    /* ---------- Bouton retour haut ---------- */
    toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------- Année dynamique (footer) ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Animation reveal au scroll ---------- */
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('visible'); });
    }

    /* ---------- Compteur animé (stats héros) ---------- */
    var counters = document.querySelectorAll('[data-count]');
    function animateCount(el) {
        var target = parseInt(el.getAttribute('data-count'), 10);
        var duration = 1800;
        var start = performance.now();
        function tick(now) {
            var progress = Math.min((now - start) / duration, 1);
            // easeOutCubic
            var eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target;
        }
        requestAnimationFrame(tick);
    }
    if ('IntersectionObserver' in window) {
        var countIO = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    countIO.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(function (el) { countIO.observe(el); });
    } else {
        counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
    }

    /* ---------- Formulaire de contact ---------- */
    var form = document.getElementById('contactForm');
    var feedback = document.getElementById('formFeedback');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            feedback.className = 'form-feedback';
            feedback.textContent = '';

            var name = form.name.value.trim();
            var email = form.email.value.trim();
            var message = form.message.value.trim();

            // Validation basique
            if (!name || !email || !message) {
                feedback.classList.add('error');
                feedback.textContent = 'Merci de remplir tous les champs obligatoires (*).';
                return;
            }
            // Validation email
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                feedback.classList.add('error');
                feedback.textContent = 'Veuillez saisir une adresse email valide.';
                return;
            }

            // Simulation d'envoi (à remplacer par votre service backend / email)
            feedback.classList.add('success');
            feedback.textContent = 'Merci ' + name + ' ! Votre demande a bien été envoyée. Nous vous répondrons sous 48h.';
            form.reset();

            setTimeout(function () {
                feedback.textContent = '';
                feedback.className = 'form-feedback';
            }, 8000);
        });
    }

    /* ---------- Active link au scroll (spy) ---------- */
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav__link');
    function spyScroll() {
        var scrollPos = window.scrollY + 120;
        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                });
            }
        });
    }
    window.addEventListener('scroll', spyScroll, { passive: true });

})();
