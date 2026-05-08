const yesBtn = document.querySelector('#yesBtn');
const noBtn = document.querySelector('#noBtn');
const successScreen = document.querySelector('#success-screen');
const loveSong = document.querySelector('#love-song');

// 1. ทำให้ปุ่ม "ไม่ล่ะ" วิ่งหนี
const moveButton = () => {
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;
    noBtn.style.position = 'fixed';
    noBtn.style.left = Math.random() * maxX + 'px';
    noBtn.style.top = Math.random() * maxY + 'px';
    noBtn.style.zIndex = '999';
};

noBtn.addEventListener('mouseenter', moveButton);
noBtn.addEventListener('touchstart', (e) => { 
    e.preventDefault(); 
    moveButton(); 
});

// 2. ฟังก์ชันสร้างดอกไม้ร่วงหล่น
function createFlowers() {
    const flowers = ['🌸', '🌼', '🌷', '🌻', '🌹', '✨', '💖'];
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.className = 'flower-falling';
            flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
            
            flower.style.left = Math.random() * 100 + 'vw';
            flower.style.fontSize = (Math.random() * 20 + 20) + 'px';
            flower.style.animationDuration = (Math.random() * 3 + 2) + 's'; // สุ่มความเร็ว
            
            document.body.appendChild(flower);
            
            // ลบออกเมื่อร่วงลงไปแล้ว
            setTimeout(() => flower.remove(), 5000);
        }, i * 150);
    }
}

// 3. เมื่อกดปุ่มตกลง
yesBtn.addEventListener('click', () => {
    // โชว์หน้า Success
    successScreen.classList.remove('hidden');
    
    // เล่นเพลง
    if (loveSong) {
        loveSong.play().catch(error => {
            console.log("Autoplay error:", error);
        });
    }
    
    // สร้างดอกไม้
    createFlowers();
});