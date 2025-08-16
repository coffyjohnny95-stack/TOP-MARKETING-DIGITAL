<script></script>
        // Email functionality
        function sendEmail() {
            window.location.href = "mailto:johnnycoffy95@gmail.com?subject=Demande d'information - TOP MARKETING DIGITAL&body=Bonjour,%0D%0A%0D%0AJe souhaite obtenir plus d'informations sur vos services de marketing digital.%0D%0A%0D%0ACordialement,";
        }

        // WhatsApp functionality
        function openWhatsApp() {
            window.open("https://wa.me/50936956569?text=Bonjour TOP MARKETING DIGITAL, je souhaite obtenir plus d'informations sur vos services.", "_blank");
        }

        // Phone call functionality
        function makeCall() {
            window.location.href = "tel:+50942431703";
        }

        // Form submissions
        document.getElementById('appointmentForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            let emailBody = "Nouvelle demande de rendez-vous:%0D%0A%0D%0A";
            
            for (let [key, value] of formData.entries()) {
                emailBody += `${key}: ${value}%0D%0A`;
            }
            
            window.location.href = `mailto:johnnycoffy95@gmail.com?subject=Demande de Rendez-vous - TOP MARKETING DIGITAL&body=${emailBody}`;
            
            alert('Votre demande de rendez-vous a été envoyée ! Nous vous contacterons bientôt.');
            this.reset();
        });

        document.getElementById('quoteForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            let emailBody = "Nouvelle demande de devis:%0D%0A%0D%0A";
            
            for (let [key, value] of formData.entries()) {
                emailBody += `${key}: ${value}%0D%0A`;
            }
            
            window.location.href = `mailto:johnnycoffy95@gmail.com?subject=Demande de Devis - TOP MARKETING DIGITAL&body=${emailBody}`;
            
            alert('Votre demande de devis a été envoyée ! Nous préparerons une proposition personnalisée.');
            this.reset();
        });

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Animation on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);
        