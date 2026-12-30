/* js/latar.js — latar video kapal (animasi buatan pemilik game, 320 frame, berulang 32 detik).
   Video dijeda saat menjawab soal, saat tab tersembunyi, atau bila "kurangi gerakan" aktif. */
(() => {
    const root = document.getElementById('game-container');
    const video = document.getElementById('latar-video');
    if (!root || !video) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function sync() {
        const soal = !!root.querySelector('#screen-gameplay.active');
        if (reduce || soal || document.hidden) { video.pause(); return; }
        const p = video.play();
        if (p) p.catch(() => {});   // diblokir/hemat data: gambar poster tetap tampil
    }

    const mo = new MutationObserver(sync);
    root.querySelectorAll('.screen').forEach(s => mo.observe(s, { attributes: true, attributeFilter: ['class'] }));
    document.addEventListener('visibilitychange', sync);
    // cadangan bila autoplay diblokir: coba lagi tiap sentuhan dilepas (di layar sentuh, 'pointerdown' belum dihitung izin memutar)
    document.addEventListener('pointerup', sync);
    window.addEventListener('pageshow', sync);   // iOS memulihkan halaman dari bfcache tanpa 'visibilitychange'
    sync();
})();
