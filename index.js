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
function createHearts() {
    const symbols = ['❤️', '💖', '✨', '🌸', '🎀', '🧸'];
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const item = document.createElement('div');
            item.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
            item.style.position = 'fixed';
            item.style.left = Math.random() * 100 + 'vw';
            item.style.top = '100vh';
            item.style.fontSize = (Math.random() * 20 + 20) + 'px';
            item.style.transition = 'transform 4s linear, opacity 4s';
            item.style.zIndex = '10000';
            
            document.body.appendChild(item);
            
            setTimeout(() => {
                item.style.transform = `translateY(-120vh) rotate(${Math.random() * 360}deg)`;
                item.style.opacity = '0';
            }, 100);
            
            setTimeout(() => item.remove(), 4000);
        }, i * 100);
    }
}
