(() => {
    // -------------------------------------------------------------------------
    // Navigasi aktif: menandai tautan yang sesuai dengan halaman dan hash URL.
    // -------------------------------------------------------------------------
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');

    if (nav) {
        const normalizePath = path => path.replace(/index\.html$/i, '').replace(/\/+$/, '') || '/';
        const updateActiveNav = () => {
            const currentPath = normalizePath(window.location.pathname);

            nav.querySelectorAll('.nav-link.active, .dropdown-menu a.active').forEach(link => {
                link.classList.remove('active');
                link.removeAttribute('aria-current');
            });

            nav.querySelectorAll('a[href]').forEach(link => {
                const destination = new URL(link.href, window.location.href);
                if (destination.origin !== window.location.origin ||
                    normalizePath(destination.pathname) !== currentPath ||
                    destination.hash !== window.location.hash) {
                    return;
                }

                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
                const dropdown = link.closest('.nav-dropdown');
                if (dropdown) {
                    dropdown.querySelector('.dropdown-trigger').classList.add('active');
                }
            });
        };

        updateActiveNav();
        window.addEventListener('hashchange', updateActiveNav);
    }

    // -------------------------------------------------------------------------
    // Menu responsif: mengatur menu mobile, dropdown, dan penutupan dengan Escape.
    // -------------------------------------------------------------------------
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

    // -------------------------------------------------------------------------
    // Pilihan flavour: memilih opsi dari parameter flavour pada URL.
    // -------------------------------------------------------------------------
    const flavourSelect = document.querySelector('[name="preferred_flavour"]');
    const requestedFlavour = new URLSearchParams(window.location.search).get('flavour');
    if (flavourSelect && requestedFlavour) {
        const option = Array.from(flavourSelect.options).find(item =>
            item.value.toLowerCase() === requestedFlavour.toLowerCase());
        if (option) flavourSelect.value = option.value;
    }

    // -------------------------------------------------------------------------
    // Validasi nomor telepon: batasi input ke nomor 08 dengan 11–13 digit.
    // -------------------------------------------------------------------------
    document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.pattern = '08[0-9]{9,11}';
        input.minLength = 11;
        input.maxLength = 13;
        input.inputMode = 'numeric';
        input.title = 'Enter 11 to 13 digits, starting with 08.';
    });

    // -------------------------------------------------------------------------
    // Header saat scroll: tampilkan status scrolled setelah halaman digulir.
    // -------------------------------------------------------------------------
    const header = document.querySelector('.site-header');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

})();