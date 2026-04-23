document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('click-overlay');
    const audio = document.getElementById('prank-sound');

    // Fungsi utama pemutar suara
    const triggerPrank = () => {
        // Set volume maksimal
        audio.volume = 1.0;
        
        // Memulai suara dari awal jika diklik berulang kali
        audio.currentTime = 0; 
        
        // Coba putar suara
        audio.play().then(() => {
            console.log("Suara berhasil diputar!");
        }).catch(err => {
            console.log("Menunggu klik pertama dari user...");
        });
    };

    // Deteksi klik (PC) dan sentuhan (Mobile/NFC scan)
    overlay.addEventListener('click', triggerPrank);
    overlay.addEventListener('touchstart', triggerPrank);
});