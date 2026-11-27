
// ฟังก์ชันที่ 1: เปิดและปิดเมนูนำทางบนหน้าจอขนาดเล็ก
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

// ฟังก์ชันที่ 2: ตรวจสอบข้อมูลแบบฟอร์มและแสดงผลตอบกลับ
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const output = document.getElementById('formMessage');

    if (name.length < 2 || !email.includes('@') || message.length < 5) {
      output.textContent = 'กรุณาตรวจสอบชื่อ อีเมล และข้อความให้ถูกต้อง';
      output.style.color = '#b42318';
      return;
    }
    output.textContent = `ขอบคุณคุณ ${name} ระบบได้รับข้อมูลตัวอย่างของคุณแล้ว (ยังไม่ได้ส่งไปยังเซิร์ฟเวอร์)`;
    output.style.color = '#176b42';
    contactForm.reset();
  });
}
