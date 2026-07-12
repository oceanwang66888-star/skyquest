// SkyQuest Language Switch & Hamburger Menu Handler
// toggleLang/applyLang lives in i18n.js (loaded first).

(function() {
    function init() {
        // --- Language switch button ---
        var btn = document.getElementById('langToggle');
        if (btn) {
            if (!btn.getAttribute('onclick')) {
                btn.addEventListener('click', toggleLang);
            }
            var lang = (typeof getCurrLang === 'function') ? getCurrLang() : 'zh';
            btn.textContent = lang === 'zh' ? 'EN' : '\u4e2d\u6587';
        }

        // --- Hamburger menu ---
        var ham = document.querySelector('.hamburger');
        if (!ham) return;

        // Create overlay
        var overlay = document.createElement('div');
        overlay.className = 'mobile-nav-overlay';

        // Clone nav links into overlay
        var navLinks = document.querySelector('#nav .nav-links');
        if (navLinks) {
            overlay.innerHTML = navLinks.innerHTML;
        }

        // Insert overlay after nav
        var nav = document.getElementById('nav');
        if (nav) {
            nav.parentNode.insertBefore(overlay, nav.nextSibling);
        }

        // Toggle hamburger
        ham.addEventListener('click', function() {
            ham.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.classList.toggle('nav-open');
        });

        // Close on overlay click
        overlay.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                ham.classList.remove('active');
                overlay.classList.remove('active');
                document.body.classList.remove('nav-open');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
