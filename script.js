
// Mobile nav toggle
document.getElementById('navToggle')?.addEventListener('click', () => {
  document.getElementById('navMenu')?.classList.toggle('show');
});

// WhatsApp Floating Button (click -> WhatsApp chat)
const waButton = document.createElement('a');
waButton.href = 'https://wa.me/916200407432';
waButton.target = '_blank';
waButton.rel = 'noopener';
waButton.innerHTML = '💬';
waButton.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#25D366;color:#fff;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 2px 8px rgba(0,0,0,0.3);z-index:999;';
document.body.appendChild(waButton);

// Payment Buttons -> redirect to Razorpay.me
document.querySelectorAll('[data-pay]')?.forEach(btn => {
  btn.addEventListener('click', () => {
    window.open('https://razorpay.me/@raqtencryptus', '_blank');
  });
});

// Contact form -> Telegram Bot API
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const text = `New Contact Message:%0AName: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
    const token = '7889979130:AAEIHeT-hjNoJk5DYn4xxLEwr-li2MrhX-E';
    const chatId = '6792944369';
    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${text}`);
      alert('Message sent successfully!');
      contactForm.reset();
    } catch (err) {
      alert('Failed to send message. Please try again later.');
    }
  });
}
