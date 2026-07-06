// 1. DOM ELEMENTLARINI TANLASH
const initialStartBtn = document.getElementById('initial-start-btn');
const passwordModal = document.getElementById('password-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const submitAuthBtn = document.getElementById('submit-auth-btn');
const passwordInput = document.getElementById('password-input');
const loginPage = document.getElementById('login-page');
const dashboardPage = document.getElementById('dashboard-page');
const logoutBtn = document.getElementById('logout-btn');

const mainGridView = document.getElementById('main-grid-view');
const dynamicContentView = document.getElementById('dynamic-content-view');
const innerSectionTitle = document.getElementById('inner-section-title');
const innerSectionBody = document.getElementById('inner-section-body');
const globalBackBtn = document.getElementById('global-back-btn');

// 2. MODAL VA TIZIMGA KIRISH LOGIKASI
initialStartBtn.addEventListener('click', () => {
    passwordModal.classList.remove('hidden');
    passwordInput.focus();
});

closeModalBtn.addEventListener('click', () => {
    passwordModal.classList.add('hidden');
    passwordInput.value = '';
});

submitAuthBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkPassword();
});

function checkPassword() {
    if (passwordInput.value.trim() === 'AMINA') {
        loginPage.classList.add('hidden');
        dashboardPage.classList.remove('hidden');
        showDashboard();
        passwordInput.value = '';
        passwordModal.classList.add('hidden');
    } else {
        alert('Maxfiy kod noto\'g\'ri!');
        passwordInput.value = '';
    }
}

logoutBtn.addEventListener('click', () => {
    dashboardPage.classList.add('hidden');
    loginPage.classList.remove('hidden');
});

// 3. REAL VAQT INTEGRATSIYASI
function updateTimeAndDate() {
    const now = new Date();
    document.getElementById('current-time').innerText = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    document.getElementById('current-date').innerText = now.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', year: 'numeric' });
}
setInterval(updateTimeAndDate, 1000);
updateTimeAndDate();

// 4. SAHIFALARNI BOSHQARISH
function showDashboard() {
    dynamicContentView.classList.add('hidden');
    mainGridView.classList.remove('hidden');

    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    document.getElementById('nav-home').classList.add('active');
}

globalBackBtn.addEventListener('click', showDashboard);

// 5. BO'LIMLAR REZERV KODLARI VA ANDOZALARI
const sectionData = {
    rasmlar: {
        title: "📸 Rasmlar galereyasi",
        html: `<div class="gallery-grid">
            <div class="gallery-item"><img src="r/amina2.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/amina1.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/amina3.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/amina4.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/amina5.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_1_2026-07-06_17-13-26.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-41-38%20(2).jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-41-32.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-41-30.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-41-26.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-41-18.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-41-12.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-41-03.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-37-04.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-36-43.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-34-25.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-32-57.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-32-19.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_2026-06-09_01-32-05.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_61_2026-07-06_17-17-44.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/photo_60_2026-07-06_17-13-27.jpg" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>
            <div class="gallery-item"><img src="r/" alt=""></div>

        </div>`
    },
    sayohatlar: {
        title: "🧭 Sayohat marshrutlari",
        html: `<div class="list-container">
            <div class="gallery-item"><img src="r/amina4.jpg" alt=""></div>
    
            <div class="list-item"><div class="list-item-left"><i class="fas fa-map-marked-alt"></i> <span>Toshkent shahri go'zalliklari — 2026</span></div><i class="fas fa-check-circle"></i></div>
            <div class="list-item"><div class="list-item-left"><i class="fas fa-map-marked-alt"></i> <span>Samarqand — Boqiy Shahar majmuasi</span></div><i class="fas fa-check-circle"></i></div>
        </div>`
    },
    oila: {
        title: "💖 Oila — Mening baxtim",
        html: `<div class="gallery-grid">
            <div class="gallery-item"><img src="https://unsplash.com" alt=""></div>
            <div class="gallery-item"><img src="https://unsplash.com" alt=""></div>
        </div>`
    },
    qiziqishlar: {
        title: "🌟 Sevimli mashg'ulotlar",
        html: `<div class="list-container">
            <div class="list-item"><div class="list-item-left"><i class="fas fa-book-open"></i> <span>Kitob mutolaasi va she'riyat</span></div></div>
            <div class="list-item"><div class="list-item-left"><i class="fas fa-palette"></i> <span>UI/UX dizayn va estetika</span></div></div>
        </div>`
    },
    musiqalar: {
        title: "🎵 Audio pleer va musiqalar",
        html: `<div class="list-container">
            <div class="media-track">
                <div class="track-info"><i class="fas fa-play-circle"></i> <span>Mening sevimli musiqam (Andoza).mp3</span></div>
                <audio controls src=""></audio>
            </div>
        </div>`
    },
    videolar: {
        title: "🎥 Video xotiralar tasmasi",
        html: `<div class="video-grid">
            <div class="video-item">
                <video controls src="r/video_2026-07-06_17-08-09.mp4"></video>
                                <div class="video-desc">YOMG'IR</div>

                <video controls src="r/IMG_0211.MOV"></video>
                <div class="video-desc">OT INSONI ENG YAQIN DOSTI</div>
                                <video controls src="r/IMG_0331.MOV"></video>
                                                <div class="video-desc">OT INSONI ENG YAQIN DOSTI</div>
                                                                <video controls src="r/IMG_4062.MOV"></video>



            </div>
        </div>`
    },
    xotiralar: {
        title: "✍️ Qalbdagi maktublar",
        html: `<div class="letter-box">
            <p>Bu yer shaxsiy xotiralar uchun maxsus andozadir...</p>
        </div>`
    }
};

function openSection(sectionName) {
    const data = sectionData[sectionName];
    if (data) {
        mainGridView.classList.add('hidden');
        dynamicContentView.classList.remove('hidden');
        innerSectionTitle.innerHTML = data.title;
        innerSectionBody.innerHTML = data.html;

        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        const activeNav = document.getElementById(`nav-${sectionName}`);
        if(activeNav) activeNav.classList.add('active');
    }
}

// Kartochkalarni bosganda ishlashi uchun to'g'ri click eventlar ulandi
document.getElementById('card-rasmlar').addEventListener('click', () => openSection('rasmlar'));
document.getElementById('card-sayohatlar').addEventListener('click', () => openSection('sayohatlar'));
document.getElementById('card-oila').addEventListener('click', () => openSection('oila'));
document.getElementById('card-qiziqishlar').addEventListener('click', () => openSection('qiziqishlar'));
document.getElementById('card-musiqalar').addEventListener('click', () => openSection('musiqalar'));
document.getElementById('card-videolar').addEventListener('click', () => openSection('videolar'));
document.getElementById('card-xotiralar').addEventListener('click', () => openSection('xotiralar'));

// Yon menyudagi tugmalar bosilganda ishlashi
document.getElementById('nav-home').addEventListener('click', (e) => { e.preventDefault(); showDashboard(); });
document.getElementById('nav-rasmlar').addEventListener('click', (e) => { e.preventDefault(); openSection('rasmlar'); });
document.getElementById('nav-sayohatlar').addEventListener('click', (e) => { e.preventDefault(); openSection('sayohatlar'); });
document.getElementById('nav-oila').addEventListener('click', (e) => { e.preventDefault(); openSection('oila'); });
document.getElementById('nav-qiziqishlar').addEventListener('click', (e) => { e.preventDefault(); openSection('qiziqishlar'); });
document.getElementById('nav-musiqalar').addEventListener('click', (e) => { e.preventDefault(); openSection('musiqalar'); });
document.getElementById('nav-videolar').addEventListener('click', (e) => { e.preventDefault(); openSection('videolar'); });
document.getElementById('nav-xotiralar').addEventListener('click', (e) => { e.preventDefault(); openSection('xotiralar'); });
