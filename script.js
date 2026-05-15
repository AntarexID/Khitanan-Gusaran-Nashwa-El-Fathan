/**
 * 1. PENGATURAN WAKTU HITUNG MUNDUR (COUNTDOWN)
 * Target: 31 Mei 2026, Jam 09:00 WIB
 */
const countdownDate = new Date("May 31, 2026 09:00:00").getTime();

const timerFunction = setInterval(function() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    // Perhitungan waktu Matematika untuk Hari, Jam, Menit, dan Detik
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Memasukkan hasil hitungan ke elemen HTML dengan validasi angka < 10 (ditambah angka 0 di depan)
    document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerHTML = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerHTML = seconds < 10 ? "0" + seconds : seconds;

    // Jika waktu hitung mundur telah dilewati/selesai
    if (distance < 0) {
        clearInterval(timerFunction);
        document.getElementById("timer").innerHTML = "<div style='font-size:1.2rem; color:#fef08a; font-weight:bold; width:100%;'>ACARA SEDANG BERLANGSUNG</div>";
    }
}, 1000);

/**
 * 2. PENGATURAN BUKA UNDANGAN & KONTROL AUDIO
 */
const coverScreen = document.getElementById('coverScreen');
const mainContent = document.getElementById('mainContent');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');

function openInvitation() {
    // Memberikan efek transisi menghilang pada cover
    coverScreen.style.opacity = '0';
    coverScreen.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        coverScreen.style.display = 'none';
        mainContent.style.display = 'block';
        
        // Menjalankan musik (diizinkan oleh browser karena dipicu oleh klik user)
        playMusic();
        
        // Memastikan posisi scroll kembali ke atas konten utama setelah cover ditutup
        window.scrollTo(0, 0);
    }, 500);
}

function playMusic() {
    bgMusic.play();
    musicIcon.className = 'fa-solid fa-compact-disc';
    musicToggle.classList.add('rotate-animation'); // Membuat tombol musik berputar di CSS
}

function pauseMusic() {
    bgMusic.pause();
    musicIcon.className = 'fa-solid fa-pause';
    musicToggle.classList.remove('rotate-animation'); // Menghentikan putaran tombol musik
}

function toggleMusic() {
    if (bgMusic.paused) {
        playMusic();
    } else {
        pauseMusic();
    }
}

/**
 * 3. FITUR SALIN NOMOR REKENING / DANA (COPY TO CLIPBOARD)
 */
function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert("Berhasil disalin ke memori HP: " + text);
    }).catch(err => {
        console.error('Gagal menyalin teks: ', err);
    });
}

/**
 * 4. FITUR KUSTOMISASI NAMA TAMU OTOMATIS VIA URL LINK
 * Contoh penggunaan: nama-website.com/index.html?to=Keluarga+Besar+Alumni
 */
const urlParams = new URLSearchParams(window.location.search);
const guestName = urlParams.get('to');
if (guestName) {
    // Mengganti teks "Tamu Undangan" di cover screen sesuai teks di URL
    document.getElementById('guestName').innerText = guestName;
}