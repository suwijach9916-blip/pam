const yesBtn = document.querySelector('#yesBtn');
const noBtn = document.querySelector('#noBtn');
const successScreen = document.querySelector('#success-screen');
const video = document.querySelector('.responsive-media');

// 1. ปุ่ม "ไม่ล่ะ" วิ่งหนี
const moveButton = () => {
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;
    noBtn.style.position = 'fixed';
    noBtn.style.left = Math.random() * maxX + 'px';
    noBtn.style.top = Math.random() * maxY + 'px';
    noBtn.style.zIndex = '999';
};

noBtn.addEventListener('mouseenter', moveButton);
noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveButton(); });

// 2. เมื่อกด "ตกลง"
yesBtn.addEventListener('click', () => {
    successScreen.classList.remove('hidden');
    
    // เปิดเสียงวิดีโอ
    if (video) {
        video.muted = false;
        video.play();
    }
    
    createHearts();
});

// 3. ฟังก์ชันสร้างหัวใจฟรุ้งฟริ้ง
// เพิ่มฟังก์ชันนี้ลงในไฟล์ chom.js
function createFlowers() {
    const flowers = ['🌸', '🌼', '🌷', '🌻', '🌹'];
    const container = document.body;

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.className = 'flower-falling';
            flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
            
            // สุ่มตำแหน่งเริ่มต้น
            flower.style.left = Math.random() * 100 + 'vw';
            flower.style.fontSize = (Math.random() * 20 + 20) + 'px';
            
            // สุ่มระยะเวลาการแอนิเมชันเพื่อให้ดูเป็นธรรมชาติ
            const duration = Math.random() * 3 + 2 + 's';
            flower.style.animationDuration = duration;

            container.appendChild(flower);

            // ลบออกเมื่อจบการแสดงผล
            setTimeout(() => flower.remove(), 5000);
        }, i * 200);
    }
}

// แก้ไขส่วน yesBtn.addEventListener เดิม ให้เรียกฟังก์ชันนี้ด้วย
yesBtn.addEventListener('click', () => {
    successScreen.classList.remove('hidden');
    createHearts();  // หัวใจเดิม
    createFlowers(); // เพิ่มดอกไม้ขยับได้!
    
    const successVideo = document.querySelector('#bg-video-success');
    if (successVideo) {
        successVideo.muted = false;
        successVideo.play();
    }
});
