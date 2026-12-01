document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const nav = document.querySelector('nav');
    
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            menuBtn.setAttribute('aria-expanded', isOpen);
            menuBtn.textContent = isOpen ? '✕' : '☰';
        });
    }

    // Accessible FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', !expanded);
            const answer = btn.nextElementSibling;
            if (expanded) {
                answer.style.maxHeight = null;
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // Contact Form Validation & Submission
    const form = document.getElementById('enquiryForm');
    if (form) {
        const errorMsg = document.getElementById('errorMsg');
        const successMsg = document.getElementById('successMsg');
        
        const validate = () => {
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            
            if (!name || !phone || !service) {
                if(errorMsg) errorMsg.style.display = 'block';
                return null;
            }
            if(errorMsg) errorMsg.style.display = 'none';
            
            const message = document.getElementById('message').value.trim();
            return { name, phone, service, message };
        };

        const sendWhatsApp = () => {
            const data = validate();
            if (!data) return;
            const text = `Hello VINS, I would like to make an enquiry.\n\nName: ${data.name}\nPhone: ${data.phone}\nService: ${data.service}${data.message ? '\n\nDetails: ' + data.message : ''}`;
            window.open(`https://wa.me/256758621089?text=${encodeURIComponent(text)}`, '_blank');
        };

        const sendEmail = () => {
            const data = validate();
            if (!data) return;
            const subject = `Enquiry: ${data.service}`;
            const body = `Name: ${data.name}\nPhone: ${data.phone}\nService: ${data.service}\n\nDetails: ${data.message}`;
            window.location.href = `mailto:ksekajja@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        };

        document.getElementById('sendWhatsApp')?.addEventListener('click', sendWhatsApp);
        document.getElementById('sendEmail')?.addEventListener('click', sendEmail);
    }
});