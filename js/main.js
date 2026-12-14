(function () {
    // 1. ZMIANA WYSOKOŚCI HEADERA (SHRINK)
    const header = document.getElementById('mainHeader');
    if (!header) return;

    const thresholdShrink = 50;
    const thresholdExpand = 30;
    const transitionLockMs = 400;

    let isShrunk = false;
    let ticking = false;
    let locked = false;

    function update() {
        const y = window.scrollY || window.pageYOffset;

        if (locked) {
            ticking = false;
            return;
        }

        if (!isShrunk && y > thresholdShrink) {
            header.classList.add('shrink');
            isShrunk = true;
            locked = true;
            setTimeout(() => { locked = false; }, transitionLockMs);
        } else if (isShrunk && y < thresholdExpand) {
            header.classList.remove('shrink');
            isShrunk = false;
            locked = true;
            setTimeout(() => { locked = false; }, transitionLockMs);
        }
        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Resize handler
    let resizeTimeout = null;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            update();
        }, 150);
    });


    // 2. ZAMYKANIE MENU PO KLIKNIĘCIU POZA NIE
    document.addEventListener('click', function (event) {
        const mobileMenu = document.getElementById('mobileMenu');
        const toggler = document.querySelector('.navbar-toggler');

        // Sprawdzamy, czy menu istnieje i czy jest otwarte
        if (mobileMenu && mobileMenu.classList.contains('show')) {

            // Sprawdzamy kliknięcie
            const isClickInsideMenu = mobileMenu.contains(event.target);
            const isClickOnToggler = toggler && toggler.contains(event.target);

            if (!isClickInsideMenu && !isClickOnToggler) {
                if (toggler) {
                    toggler.click();
                } else {
                    mobileMenu.classList.remove('show');
                }
            }
        }
    });

})();


// 3. PASEK "ZADZWOŃ" (telefony): chowa się przy przewijaniu w dół, wraca przy przewijaniu w górę
(function () {
    const bar = document.querySelector('.sticky-call-bar');
    if (!bar) return;

    const MIN_DELTA = 8;           // ignoruje drobne drgnięcia palca
    const ALWAYS_SHOW_TOP = 120;   // przy samej górze strony pasek jest zawsze widoczny
    const ALWAYS_SHOW_BOTTOM = 80; // i przy samym dole (przy stopce)

    let lastY = window.scrollY || 0;
    let ticking = false;

    function update() {
        const y = Math.max(0, window.scrollY || window.pageYOffset);
        const delta = y - lastY;
        const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - ALWAYS_SHOW_BOTTOM;

        if (y < ALWAYS_SHOW_TOP || nearBottom || delta < -MIN_DELTA) {
            bar.classList.remove('is-hidden');
        } else if (delta > MIN_DELTA) {
            bar.classList.add('is-hidden');
        }

        if (Math.abs(delta) > MIN_DELTA) lastY = y;
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });
})();