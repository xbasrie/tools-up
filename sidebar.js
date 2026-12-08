document.addEventListener("DOMContentLoaded", () => {
    // Menyimpan HTML sidebar di dalam variabel JS agar tidak terkena error CORS saat dibuka via file lokal (klik dua kali)
    const sidebarHTML = `
<aside class="sidebar glass-panel">
    <div class="logo">
        <span class="material-symbols-outlined logo-icon">auto_awesome_mosaic</span>
        <h2>Tools Kepegawaian</h2>
    </div>
    
    <nav class="menu">
        <a href="index.html" class="menu-item">
            <span class="material-symbols-outlined icon">space_dashboard</span>
            <span class="text">Beranda</span>
        </a>
        <a href="kalkulasi-masa-kerja.html" class="menu-item">
            <span class="material-symbols-outlined icon">calculate</span>
            <span class="text">Kalkulasi Masa Kerja</span>
        </a>
        <a href="kalkulator-tanggal.html" class="menu-item">
            <span class="material-symbols-outlined icon">event_note</span>
            <span class="text">Kalkulator Tanggal</span>
        </a>
        <a href="bulk-srikandi.html" class="menu-item">
            <span class="material-symbols-outlined icon">send</span>
            <span class="text">Bulk Srikandi Sender</span>
        </a>
        <a href="bulk-download-gdrive.html" class="menu-item">
            <span class="material-symbols-outlined icon">cloud_download</span>
            <span class="text">Bulk Download GDrive</span>
        </a>
        <div class="menu-group">
            <button type="button" class="menu-item parent-menu" aria-haspopup="true" aria-expanded="false" aria-controls="alat-pdf-submenu">
                <div style="display: flex; align-items: center; gap: 1.2rem;">
                    <span class="material-symbols-outlined icon">picture_as_pdf</span>
                    <span class="text">Alat PDF</span>
                </div>
                <span class="material-symbols-outlined expand-icon" style="font-size: 1.2rem; transition: transform 0.3s;">expand_more</span>
            </button>
            <div class="sub-menu" id="alat-pdf-submenu">
                <button type="button" class="sub-menu-close" aria-label="Tutup menu Alat PDF">
                    <span>Alat PDF</span>
                    <span class="material-symbols-outlined" aria-hidden="true">close</span>
                </button>
                <a href="compress-pdf.html" class="menu-item">
                    <span class="material-symbols-outlined icon">compress</span>
                    <span class="text">Kompres PDF</span>
                </a>
                <a href="merge-pdf.html" class="menu-item">
                    <span class="material-symbols-outlined icon">library_add</span>
                    <span class="text">Merge PDF</span>
                </a>
                <a href="split-pdf.html" class="menu-item">
                    <span class="material-symbols-outlined icon">vertical_split</span>
                    <span class="text">Split PDF</span>
                </a>
                <a href="pdf-to-word.html" class="menu-item">
                    <span class="material-symbols-outlined icon">description</span>
                    <span class="text">PDF ke Word</span>
                </a>
            </div>
        </div>
    </nav>
</aside>
    `;

    const container = document.getElementById('sidebar-container');
    if (container) {
        container.innerHTML = sidebarHTML;

        const menuGroup = container.querySelector('.menu-group');
        const parentMenu = container.querySelector('.parent-menu');
        const closeButton = container.querySelector('.sub-menu-close');
        // Di mobile sub-menu tampil sebagai sheet full-width di atas bottom nav,
        // jadi tidak boleh terbuka sendiri saat halaman dimuat / layar menyempit.
        const mobileQuery = window.matchMedia('(max-width: 768px)');

        const setMenuOpen = (open) => {
            menuGroup.classList.toggle('open', open);
            parentMenu.setAttribute('aria-expanded', String(open));
        };

        parentMenu.addEventListener('click', () => {
            setMenuOpen(!menuGroup.classList.contains('open'));
        });
        closeButton.addEventListener('click', () => setMenuOpen(false));

        // Klik di luar grup menu / tekan Escape menutup sub-menu.
        document.addEventListener('click', (event) => {
            if (menuGroup.classList.contains('open') && !menuGroup.contains(event.target)) {
                setMenuOpen(false);
            }
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') setMenuOpen(false);
        });

        // Pindah ke ukuran mobile (resize/rotasi) selalu mulai dari tertutup.
        const onBreakpointChange = (event) => {
            if (event.matches) setMenuOpen(false);
        };
        if (mobileQuery.addEventListener) {
            mobileQuery.addEventListener('change', onBreakpointChange);
        } else if (mobileQuery.addListener) {
            mobileQuery.addListener(onBreakpointChange);
        }

        // Set active class based on current URL
        let currentPath = window.location.pathname;
        const menuItems = document.querySelectorAll('.menu-item[href]');
        let isActiveSet = false;
        
        menuItems.forEach(item => {
            // Remove active class from all items first
            item.classList.remove('active');
            
            const href = item.getAttribute('href');
            const cleanHref = href.replace('.html', '');
            
            // Check if current path matches the href exactly, or if it matches the clean URL version
            if (currentPath.endsWith(href) || currentPath.endsWith(cleanHref) || (currentPath.endsWith('/') && href === 'index.html')) {
                item.classList.add('active');
                isActiveSet = true;
                
                // If it's inside a sub-menu, mark the parent group and only
                // auto-open it on desktop; on mobile it stays closed so the
                // sheet does not pop up by itself on every PDF tool page.
                const parentGroup = item.closest('.menu-group');
                if (parentGroup) {
                    parentGroup.classList.add('has-active');
                    if (!mobileQuery.matches) {
                        setMenuOpen(true);
                    }
                }
            }
        });
        
        // Fallback untuk index jika URL lokal tidak terdeteksi dengan baik
        if (!isActiveSet && (currentPath.endsWith('tools-up/') || currentPath.endsWith('tools-up'))) {
             const indexItem = document.querySelector('.menu-item[href="index.html"]');
             if(indexItem) indexItem.classList.add('active');
        }
    }
});
