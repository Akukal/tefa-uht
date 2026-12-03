(() => {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');

    if (nav) {
        const normalizePath = path => path.replace(/index\.html$/i, '').replace(/\/+$/, '') || '/';
        const currentPath = normalizePath(window.location.pathname);

        nav.querySelectorAll('.nav-link.active, .dropdown-menu a.active').forEach(link => {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        });

        nav.querySelectorAll('a[href]').forEach(link => {
            const destination = new URL(link.href, window.location.href);
            if (destination.origin !== window.location.origin ||
                normalizePath(destination.pathname) !== currentPath) {
                return;
            }

            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
            const dropdown = link.closest('.nav-dropdown');
            if (dropdown) {
                dropdown.querySelector('.dropdown-trigger').classList.add('active');
            }
        });
    }

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const open = nav.classList.toggle('open');
            toggle.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', String(open));
        });
        nav.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                if (window.innerWidth <= 900) {
                    nav.classList.remove('open');
                    toggle.classList.remove('is-open');
                    toggle.setAttribute('aria-expanded', 'false');
                }
            });
        });

        nav.querySelectorAll('.nav-dropdown').forEach(dropdown => {
            const trigger = dropdown.querySelector('.dropdown-trigger');
            if (!trigger) return;

            trigger.setAttribute('aria-expanded', 'false');
            trigger.addEventListener('click', () => {
                if (window.innerWidth > 900) return;
                const open = dropdown.classList.toggle('is-open');
                trigger.setAttribute('aria-expanded', String(open));
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth <= 900) return;
            nav.querySelectorAll('.nav-dropdown.is-open').forEach(dropdown => {
                dropdown.classList.remove('is-open');
                dropdown.querySelector('.dropdown-trigger').setAttribute('aria-expanded', 'false');
            });
        });

        nav.addEventListener('keydown', event => {
            if (event.key !== 'Escape') return;
            nav.querySelectorAll('.nav-dropdown.is-open').forEach(dropdown => {
                dropdown.classList.remove('is-open');
                dropdown.querySelector('.dropdown-trigger').setAttribute('aria-expanded', 'false');
            });
            if (window.innerWidth <= 900 && nav.classList.contains('open')) {
                nav.classList.remove('open');
                toggle.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.focus();
            }
        });
    }

    const header = document.querySelector('.site-header');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

})();