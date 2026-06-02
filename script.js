/* ============================================
   PawCare Veterinary Clinic - JavaScript
   Includes jQuery
   ============================================ */

$(document).ready(function () {

    /* ──────────────────────────────
       1. MOBILE NAVIGATION (jQuery)
    ────────────────────────────── */
    $('#navToggle').on('click', function () {
        const nav = $('#mainNav');
        nav.toggleClass('open');
        $(this).text(nav.hasClass('open') ? '✕' : '☰');
    });

    // Close when clicking outside
    $(document).on('click', function (e) {
        if (!$(e.target).closest('.site-header').length) {
            $('#mainNav').removeClass('open');
            $('#navToggle').text('☰');
        }
    });

    /* ──────────────────────────────
       2. HEADER SCROLL EFFECT (jQuery)
    ────────────────────────────── */
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 60) {
            $('.site-header').css({
                'box-shadow': '0 4px 24px rgba(45, 106, 79, 0.15)',
                'border-bottom-color': 'rgba(82, 183, 136, 0.25)'
            });
        } else {
            $('.site-header').css({
                'box-shadow': '0 2px 20px rgba(45, 106, 79, 0.08)',
                'border-bottom-color': 'rgba(82, 183, 136, 0.15)'
            });
        }
    });

    /* ──────────────────────────────
       3. SCROLL-TRIGGERED ANIMATION (jQuery)
    ────────────────────────────── */
    function checkVisibility() {
        $('.service-card, .team-card, .timeline-item, .service-detail-card, .gallery-item, .info-card').each(function () {
            const elemTop = $(this).offset().top;
            const winBottom = $(window).scrollTop() + $(window).height() - 60;
            if (elemTop < winBottom) {
                $(this).addClass('visible');
            }
        });
    }

    $('<style>')
        .text(`
            .service-card, .team-card, .timeline-item,
            .service-detail-card, .gallery-item, .info-card {
                opacity: 0;
                transform: translateY(24px);
                transition: opacity 0.5s ease, transform 0.5s ease;
            }
            .service-card.visible, .team-card.visible, .timeline-item.visible,
            .service-detail-card.visible, .gallery-item.visible, .info-card.visible {
                opacity: 1;
                transform: translateY(0);
            }
        `)
        .appendTo('head');

    $(window).on('scroll', checkVisibility);
    checkVisibility();

    /* ──────────────────────────────
       4. SHOP FILTER (jQuery)
    ────────────────────────────── */
    if ($('.shop-filter').length) {
        $('.filter-btn').on('click', function () {
            const filter = $(this).data('filter');

            $('.filter-btn').removeClass('active');
            $(this).addClass('active');

            if (filter === 'all') {
                $('.product-card').fadeIn(300);
            } else {
                $('.product-card').each(function () {
                    if ($(this).data('category') === filter) {
                        $(this).fadeIn(300);
                    } else {
                        $(this).fadeOut(200);
                    }
                });
            }
        });
    }

    /* ──────────────────────────────
       5. APPOINTMENT FORM (jQuery)
    ────────────────────────────── */
    if ($('#appointmentForm').length) {

        // Set today as minimum date
        const today = new Date().toISOString().split('T')[0];
        $('#appointmentDate').attr('min', today);


        $('#phone').on('blur', function () {
            const val = $(this).val().replace(/\s/g, '');
            validateField(this, /^[0-9]{10,11}$/.test(val), 'Please enter a valid phone number.');
        });

        $('#petName').on('blur', function () {
            validateField(this, $(this).val().trim().length >= 1, 'Please enter your pet\'s name.');
        });

        $('#petType').on('change', function () {
            validateField(this, $(this).val() !== '', 'Please select a pet type.');
        });

        $('#service').on('change', function () {
            validateField(this, $(this).val() !== '', 'Please select a service type.');
        });

        // Form submission
$('#appointmentForm').on('submit', function (e) {
    e.preventDefault();

            let isValid = true;

            const checks = [
                { field: '#ownerName', test: function(v){ return v.trim().length >= 3; }, msg: 'Full name must be at least 3 characters.' },
                { field: '#phone',     test: function(v){ return /^[0-9]{10,11}$/.test(v.replace(/\s/g,'')); }, msg: 'Please enter a valid phone number.' },
                    { field: '#email',     test: function(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }, msg: 'Please enter a valid email.' },
                { field: '#petName',   test: function(v){ return v.trim().length >= 1; }, msg: 'Please enter your pet\'s name.' },
                { field: '#petType',   test: function(v){ return v !== ''; }, msg: 'Please select a pet type.' },
                { field: '#service',   test: function(v){ return v !== ''; }, msg: 'Please select a service type.' }
                
            ];

            checks.forEach(function(c) {
                const el = $(c.field)[0];
                const val = $(c.field).val();
                if (!c.test(val)) {
                    validateField(el, false, c.msg);
                    isValid = false;
                } else {
                    validateField(el, true, '');
                }
            });

const genderChecked = $('#gender_disi').is(':checked') || $('#gender_erkek').is(':checked');
if (!genderChecked) {
    $('#genderError').html('<i class="fa-solid fa-circle-exclamation"></i> Please select a gender.');
    isValid = false;
} else {
    $('#genderError').text('');
}

            if (!$('#consent').is(':checked')) {
                $('#consentError').text('Please accept the privacy policy.');
                isValid = false;
            } else {
                $('#consentError').text('');
            }

            if (!isValid) return;

            const btn = $('#submitBtn');
            btn.prop('disabled', true);
            btn.find('.btn-text').hide();
            btn.find('.btn-spinner').show();

            setTimeout(function () {
                btn.prop('disabled', false);
                btn.find('.btn-text').show();
                btn.find('.btn-spinner').hide();
                $('#appointmentForm')[0].reset();
                $('#charCount').text('0');
                $('#formSuccess').slideDown(400);
                setTimeout(function () { $('#formSuccess').slideUp(300); }, 6000);
                $('html, body').animate({ scrollTop: $('#formSuccess').offset().top - 100 }, 500);
            }, 1000);
        });
    }

    /* ──────────────────────────────
       6. SMOOTH SCROLL (jQuery)
    ────────────────────────────── */
    $('a[href^="#"]').on('click', function (e) {
        const target = $(this.hash);
        if (target.length) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 600, 'swing');
        }
    });

    /* ──────────────────────────────
       7. HELPER FUNCTIONS
    ────────────────────────────── */
    function validateField(el, isOk, msg) {
        const $el = $(el);
        const errorId = el.id + 'Error';
        if (isOk) {
            $el.removeClass('error').addClass('valid');
            $('#' + errorId).text('');
        } else {
            $el.removeClass('valid').addClass('error');
            $('#' + errorId).text(msg);
        }
    }

    // ── Gender checkbox ──
    $('#gender_disi').on('change', function() {
        if ($(this).is(':checked')) $('#gender_erkek').prop('checked', false);
    });
    $('#gender_erkek').on('change', function() {
        if ($(this).is(':checked')) $('#gender_disi').prop('checked', false);
    });

});

/* ── PAW CURSOR ── */
const $cursor = $('<div class="paw-cursor">🐾</div>').appendTo('body');

let lastX = 0;

$(document).on('mousemove', function(e) {
    const x = e.clientX;
    const y = e.clientY;

    const angle = x > lastX ? 15 : -15;
    lastX = x;

    $cursor.css({
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${angle}deg)`
    });
});

$(document).on('mousedown', function() {
    $cursor.css('transform', `translate(-50%, -50%) scale(0.7) rotate(15deg)`);
});

$(document).on('mouseup', function() {
    $cursor.css('transform', `translate(-50%, -50%) scale(1) rotate(15deg)`);
});

$('a, button').on('mouseenter', function() {
    $cursor.css('font-size', '2rem');
}).on('mouseleave', function() {
    $cursor.css('font-size', '1.4rem');
});

let typingText = 'HEALTH';

/* ── TYPING EFFECT & CAROUSEL ── */
$(window).on('load', function () {

    // Typing effect
    const target = document.getElementById("typing-word");



if (target) {
    let i = 0;
    let deleting = false;

    function loop() {
        if (!deleting) {
            target.textContent = typingText.substring(0, i + 1);
            i++;
            if (i === typingText.length) {
                deleting = true;
                setTimeout(loop, 1000);
                return;
            }
        } else {
            target.textContent = typingText.substring(0, i - 1);
            i--;
            if (i === 0) {
                deleting = false;
                i = 0;
            }
        }
        setTimeout(loop, deleting ? 100 : 150);
    }
    loop();
}

    // Carousel
    var $slides = $('.carousel-slide');
    var $dots   = $('.cdot');

    if ($slides.length) {
        var current = 0;

        function goTo(n) {
            $slides.eq(current).removeClass('active');
            $dots.eq(current).removeClass('active');
            current = (n + $slides.length) % $slides.length;
            $slides.eq(current).addClass('active');
            $dots.eq(current).addClass('active');
        }

        $dots.each(function(i) {
            $(this).on('click', function() { goTo(i); });
        });

        setInterval(function() { goTo(current + 1); }, 2000);
    }

});

// ── LANG DROPDOWN ──
// ── LANG DROPDOWN ──
const langToggle = document.getElementById('langToggle');
const langMenu = document.getElementById('langMenu');

if (langToggle) {
    langToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        langMenu.classList.toggle('open');
    });

    document.addEventListener('click', function(e) {
        if (!e.target.closest('.lang-dropdown')) {
            langMenu.classList.remove('open');
        }
    });
}

// ── BUTTON OF LANGUAGE ──
// ── DİL SİSTEMİ ──
const translations = {
    en: {
        hero_before: "YOUR PET'S",
hero_after: 'OUR PRIORITY',
typing_word: 'HEALTH',
    
        shop_tag: 'Pet Market', shop_title: 'Shop', shop_subtitle: 'The highest quality products for your beloved pets.',
filter_all: 'All', filter_food: 'Food', filter_accessory: 'Accessory', filter_toy: 'Toy', filter_health: 'Health',
prod1_name: 'Premium Dog Food', prod1_desc: 'Balanced nutrition for adult dogs.',
prod2_name: 'Premium Cat Food', prod2_desc: 'Special formula for adult cats.',
prod3_name: 'Puppy Food', prod3_desc: 'Special formula for puppies.',
prod4_name: 'Kitten Food', prod4_desc: 'Special formula for kittens.',
prod5_name: 'Leather Dog Leash', prod5_desc: 'Durable genuine leather leash.',
prod6_name: 'Cat Collar', prod6_desc: 'Soft and lightweight cat collar.',
prod7_name: 'Dog Play Ball', prod7_desc: 'Durable rubber play ball.',
prod8_name: 'Cat Scratching Board', prod8_desc: 'Sisal-covered scratching board.',
prod9_name: 'Pet Carrier Bag', prod9_desc: 'Ventilated carrier bag.',
prod10_name: 'Vitamin Supplement', prod10_desc: 'Vitamins for all pets.',
        services_tag: 'What We Offer',
services_title: 'Our Services',
services_subtitle: 'We provide comprehensive veterinary services for the health of your beloved pets.',
sd1_title: 'General Examination & Health Check',
sd1_desc: "We conduct comprehensive physical examinations to assess your pet's overall health. Vital signs such as weight, heart rate, respiratory rate and body temperature are regularly monitored.",
sd1_li1: 'Annual health check-ups', sd1_li2: 'Dental examination', sd1_li3: 'Eye and ear check', sd1_li4: 'Nutrition counseling',
sd1_price: 'Examination Fee: Starting from £50',
sd2_title: 'Vaccination & Parasite Control',
sd2_desc: 'We protect your pets from many dangerous diseases with vaccination programs that form the basis of preventive medicine.',
sd2_li1: 'Multiple vaccine applications', sd2_li2: 'Rabies vaccine', sd2_li3: 'Internal and external parasite treatment', sd2_li4: 'Vaccination card issuance',
sd2_price: 'Vaccine Prices: Starting from £30',
sd3_title: 'Laboratory & Diagnostics',
sd3_desc: 'We perform blood, urine and stool analyses in our fully equipped laboratory to detect diseases early. Results are usually ready the same day.',
sd3_li1: 'Complete blood count (CBC)', sd3_li2: 'Biochemistry panel', sd3_li3: 'Urinalysis', sd3_li4: 'X-ray and ultrasound',
sd3_price: 'Laboratory: Priced according to analysis type',
sd4_title: 'Surgical Operations',
sd4_desc: 'We perform general and specialized surgical operations in our modern operating rooms.',
sd4_li1: 'Sterilization operations', sd4_li2: 'Orthopedic surgery', sd4_li3: 'Soft tissue surgery', sd4_li4: 'Eye operations',
sd4_price: 'Surgery: Priced according to operation type',
sd5_title: 'Grooming & Care',
sd5_desc: 'Our professional groomers keep your pets looking clean and well-groomed at all times.',
sd5_li1: 'Washing and drying', sd5_li2: 'Hair trimming and styling', sd5_li3: 'Nail trimming', sd5_li4: 'Ear cleaning',
sd5_price: 'Grooming: Starting from £70',
sd6_title: '24/7 Emergency Service',
sd6_desc: "We are by your pets' side with our 24/7 emergency veterinary service for unexpected health problems.",
sd6_li1: 'Immediate intervention', sd6_li2: 'Intensive care unit', sd6_li3: 'Night duty', sd6_li4: 'Ambulance service',
sd6_price: 'Emergency: +44 20 1234 5678',
        register_title: 'Create an Account',
register_subtitle: 'Get started with the best care for your pets right now.',
register_optional: '(optional)',
register_confirm_pass: 'Confirm Password *',
register_consent: 'I have read and agree to the Privacy Policy and Terms of Use. *',
register_btn: 'Sign Up',
register_switch: 'Already have an account?',
        nav_profile: 'Profile',
nav_logout: 'Log out',
profile_orders: 'Total Orders',
profile_apts: 'Appointments',
profile_spent: 'Total Spent',
profile_tab_orders: 'My Orders',
profile_tab_apts: 'My Appointments',
profile_checkup: 'Annual check-up',
        login_title: 'Welcome Back',
login_subtitle: 'Log in to your account to book an appointment.',
login_password: 'Password *',
login_remember: 'Remember me',
login_forgot: 'Forgot password?',
login_btn: 'Log In',
login_switch: "Don't have an account?",
        hero_tag: 'Reliable Veterinary Clinic',
hero_title: "YOUR PET'S HEALTH OUR PRIORITY",
hero_desc: 'With our experienced veterinarians and modern equipment, we offer the best care for your beloved pets.',
hero_btn1: 'Book Appointment',
hero_btn2: 'Services',
hero_card1: 'Happy Patients',
hero_card2: 'Customer Rating',
stat1: 'Years of Experience', stat2: 'Expert Veterinarians', stat3: 'Happy Patients', stat4: 'Emergency Service',
home_svc_tag: 'What We Offer',
home_svc_title: 'Main Services',
svc1_title: 'General Examination', svc1_desc: 'We keep your pets healthy with comprehensive health checks and routine examinations.',
svc2_title: 'Vaccination', svc2_desc: 'We apply timely and accurate vaccination programs to protect against diseases.',
svc3_title: 'Laboratory', svc3_desc: 'We provide fast and reliable diagnostic services with our modern lab equipment.',
svc4_title: 'Grooming', svc4_desc: 'With our professional grooming services, your pets always look clean and well-groomed.',
details: 'Details →',
cta_title: 'Emergency?', cta_desc: 'Call us immediately for our 24/7 emergency veterinary service.',
testi_tag: 'What Our Clients Say', testi_title: 'Happy Families',
testi1_text: '"The PawCare team took excellent care of my dog. Thank you for their warm and professional approach!"',
testi1_role: 'Golden Retriever Owner',
testi2_text: '"My cat recovered perfectly after the surgery. The doctors\' care and the cleanliness of the clinic were very impressive."',
testi2_role: 'Cat Owner',
testi3_text: '"They provided prompt assistance, even in an emergency. 24/7 service is truly important. I highly recommend them."',
testi3_role: 'Rabbit Owner',
        contact_tag: 'Get in Touch',
contact_title: 'Contact',
contact_subtitle: 'Fill out our form to book an appointment or get information.',
contact_info_title: 'Contact Information',
contact_info_desc: 'You can reach us through the channels below or fill out the appointment form directly.',
contact_address_title: 'Address',
contact_phone_title: 'Phone',
contact_email_title: 'Email',
contact_hours_title: 'Working Hours',
contact_hours_desc: 'Mon–Fri: 08:00–20:00 | Saturday: 09:00–18:00 | Sunday: Emergency (24/7)',
form_title: 'Book an Appointment',
form_desc: 'Fill out the form and we will get back to you as soon as possible.',
form_success: 'Your appointment request has been received! We will call you shortly.',
form_fullname: 'Full Name *',
form_phone: 'Phone *',
form_email: 'Email',
form_petname: "Pet's Name *",
form_pettype: 'Pet Type *',
form_select: 'Select...',
form_dog: 'Dog', form_cat: 'Cat', form_bird: 'Bird', form_rabbit: 'Rabbit', form_other: 'Other',
form_service: 'Service Type *',
form_svc1: 'General Examination', form_svc2: 'Vaccination', form_svc3: 'Laboratory',
form_svc4: 'Surgery', form_svc5: 'Grooming', form_svc6: 'Emergency',
form_date: 'Preferred Date',
form_gender: 'Gender',
form_female: 'Female', form_male: 'Male',
form_message: 'Message',
form_consent: 'I agree to the processing of my personal data under the Privacy Policy. *',
form_submit: 'Request Appointment',
map_btn: 'Open in Google Maps',
        nav_home: 'Home',
        nav_about: 'About Us',
        nav_services: 'Services',
        nav_shop: 'Shop',
        nav_contact: 'Contact',
        nav_login: 'Log in',
        nav_signup: 'Sign up',
        footer_brand: 'The best care for your pets.',
        footer_pages: 'Pages',
        footer_contact: 'Contact',
        footer_copy: '© 2025 PawCare Veterinary Clinic. All rights reserved.',
        about_tag: 'Who Are We?',
        about_title: 'About Us',
        about_subtitle: 'Since 2012, we have loved animals and dedicated ourselves to their health.',
        about_story_tag: 'Our Story',
        about_story_title: 'With Love and Science We Are Together',
        about_story_p1: 'PawCare Veterinary Clinic was founded in 2012 by Dr. Alexander Harris. Since its inception, our primary goal has been to provide reliable, scientific, and compassionate veterinary services to pet owners.',
        about_story_p2: 'With our team growing over the years, we provide comprehensive health services for animals of all ages and types. With our modern equipment and continuously improving veterinary staff, we remain the preferred clinic in London.',
        about_val1_title: 'Compassion',
        about_val1_desc: 'We treat every animal with love.',
        about_val2_title: 'Science',
        about_val2_desc: 'Service with up-to-date medical information.',
        about_val3_title: 'Trust',
        about_val3_desc: 'Transparent and honest communication.',
        team_tag: 'Our Expert Team',
        team_title: 'Meet Our Team',
        team1_role: 'Founder Veterinarian',
        team1_desc: '15 years of experience, specialist in small animal surgery',
        team2_role: 'Internal Medicine Specialist',
        team2_desc: 'Specialist in internal diseases and cardiology',
        team3_role: 'Radiology Specialist',
        team3_desc: 'Specialist in ultrasound and X-ray imaging',
        team4_role: 'Dermatology Specialist',
        team4_desc: 'Specialist in skin diseases and allergies',
        timeline_tag: 'Our Growth',
        timeline_title: 'How We Grew Over the Years',
        tl1_title: 'Foundation',
        tl1_desc: 'PawCare Veterinary Clinic opened its doors. In the first year, we served more than 100 animals.',
        tl2_title: 'Expansion',
        tl2_desc: 'New laboratory equipment and an X-ray unit were added, expanding the scope of our services.',
        tl3_title: 'Emergency Service',
        tl3_desc: '24/7 emergency veterinary service was launched, providing uninterrupted support to patients.',
        tl4_title: 'Modern Facility',
        tl4_desc: 'We moved to a new building, opening an ultramodern operating room and intensive care unit.',
    },
    tr: {
hero_before: 'EVCİL HAYVANINIZIN',
hero_after: 'BİZİM ÖNCELİĞİMİZ',
typing_word: 'SAĞLIĞI',
        
        shop_tag: 'Pet Marketi', shop_title: 'Mağaza', shop_subtitle: 'Sevgili evcil hayvanlarınız için en yüksek kaliteli ürünler.',
filter_all: 'Tümü', filter_food: 'Mama', filter_accessory: 'Aksesuar', filter_toy: 'Oyuncak', filter_health: 'Sağlık',
prod1_name: 'Premium Köpek Maması', prod1_desc: 'Yetişkin köpekler için dengeli beslenme.',
prod2_name: 'Premium Kedi Maması', prod2_desc: 'Yetişkin kediler için özel formül.',
prod3_name: 'Yavru Köpek Maması', prod3_desc: 'Yavru köpekler için özel formül.',
prod4_name: 'Yavru Kedi Maması', prod4_desc: 'Yavru kediler için özel formül.',
prod5_name: 'Deri Köpek Tasması', prod5_desc: 'Dayanıklı hakiki deri tasma.',
prod6_name: 'Kedi Boyun Bağı', prod6_desc: 'Yumuşak ve hafif kedi boyun bağı.',
prod7_name: 'Köpek Oyun Topu', prod7_desc: 'Dayanıklı kauçuk oyun topu.',
prod8_name: 'Kedi Tırmalama Tahtası', prod8_desc: 'Sisal kaplı tırmalama tahtası.',
prod9_name: 'Evcil Hayvan Taşıma Çantası', prod9_desc: 'Havalandırmalı taşıma çantası.',
prod10_name: 'Vitamin Takviyesi', prod10_desc: 'Tüm evcil hayvanlar için vitaminler.',
        services_tag: 'Neler Sunuyoruz',
services_title: 'Hizmetlerimiz',
services_subtitle: 'Sevgili evcil hayvanlarınızın sağlığı için kapsamlı veterinerlik hizmetleri sunuyoruz.',
sd1_title: 'Genel Muayene & Sağlık Kontrolü',
sd1_desc: 'Evcil hayvanınızın genel sağlığını değerlendirmek için kapsamlı fiziksel muayeneler yapıyoruz.',
sd1_li1: 'Yıllık sağlık kontrolleri', sd1_li2: 'Diş muayenesi', sd1_li3: 'Göz ve kulak kontrolü', sd1_li4: 'Beslenme danışmanlığı',
sd1_price: 'Muayene Ücreti: £50\'den başlayan fiyatlarla',
sd2_title: 'Aşılama & Parazit Kontrolü',
sd2_desc: 'Koruyucu tıbbın temelini oluşturan aşılama programlarıyla evcil hayvanlarınızı tehlikeli hastalıklardan koruyoruz.',
sd2_li1: 'Çoklu aşı uygulamaları', sd2_li2: 'Kuduz aşısı', sd2_li3: 'İç ve dış parazit tedavisi', sd2_li4: 'Aşı kartı düzenleme',
sd2_price: 'Aşı Fiyatları: £30\'dan başlayan fiyatlarla',
sd3_title: 'Laboratuvar & Tanı',
sd3_desc: 'Hastalıkları erken teşhis etmek için tam donanımlı laboratuvarımızda kan, idrar ve dışkı analizleri yapıyoruz.',
sd3_li1: 'Tam kan sayımı (CBC)', sd3_li2: 'Biyokimya paneli', sd3_li3: 'İdrar analizi', sd3_li4: 'Röntgen ve ultrason',
sd3_price: 'Laboratuvar: Analiz türüne göre fiyatlandırılır',
sd4_title: 'Cerrahi Operasyonlar',
sd4_desc: 'Modern ameliyathanelerimizde genel ve uzmanlaşmış cerrahi operasyonlar gerçekleştiriyoruz.',
sd4_li1: 'Kısırlaştırma operasyonları', sd4_li2: 'Ortopedik cerrahi', sd4_li3: 'Yumuşak doku cerrahisi', sd4_li4: 'Göz operasyonları',
sd4_price: 'Cerrahi: Operasyon türüne göre fiyatlandırılır',
sd5_title: 'Tıraş & Bakım',
sd5_desc: 'Profesyonel bakım uzmanlarımız evcil hayvanlarınızı yıkayarak, fırçalayarak ve tırnaklarını keserek her zaman temiz tutmaktadır.',
sd5_li1: 'Yıkama ve kurutma', sd5_li2: 'Tüy kesimi ve şekillendirme', sd5_li3: 'Tırnak kesimi', sd5_li4: 'Kulak temizliği',
sd5_price: 'Bakım: £70\'den başlayan fiyatlarla',
sd6_title: '7/24 Acil Servis',
sd6_desc: 'Beklenmedik sağlık sorunlarında 7/24 acil veterinerlik hizmetimizle evcil hayvanlarınızın yanındayız.',
sd6_li1: 'Anında müdahale', sd6_li2: 'Yoğun bakım ünitesi', sd6_li3: 'Gece nöbeti', sd6_li4: 'Ambulans hizmeti',
sd6_price: 'Acil: +44 20 1234 5678',
        register_title: 'Hesap Oluştur',
register_subtitle: 'Evcil hayvanlarınız için en iyi bakıma hemen başlayın.',
register_optional: '(isteğe bağlı)',
register_confirm_pass: 'Şifre Tekrar *',
register_consent: 'Gizlilik Politikası ve Kullanım Koşulları\'nı okudum ve kabul ediyorum. *',
register_btn: 'Kayıt Ol',
register_switch: 'Zaten hesabınız var mı?',
        nav_profile: 'Profil',
nav_logout: 'Çıkış Yap',
profile_orders: 'Toplam Sipariş',
profile_apts: 'Randevular',
profile_spent: 'Toplam Harcama',
profile_tab_orders: 'Siparişlerim',
profile_tab_apts: 'Randevularım',
profile_checkup: 'Yıllık kontrol',
        login_title: 'Tekrar Hoşgeldiniz',
login_subtitle: 'Randevu almak için hesabınıza giriş yapın.',
login_password: 'Şifre *',
login_remember: 'Beni hatırla',
login_forgot: 'Şifremi unuttum?',
login_btn: 'Giriş Yap',
login_switch: 'Hesabınız yok mu?',
        hero_tag: 'Güvenilir Veteriner Kliniği',
hero_title: "EVCİL HAYVANINIZIN SAĞLIĞI BİZİM ÖNCELİĞİMİZ",
hero_desc: 'Deneyimli veterinerlerimiz ve modern ekipmanlarımızla sevgili evcil hayvanlarınız için en iyi bakımı sunuyoruz.',
hero_btn1: 'Randevu Al',
hero_btn2: 'Hizmetler',
hero_card1: 'Mutlu Hasta',
hero_card2: 'Müşteri Puanı',
stat1: 'Yıllık Deneyim', stat2: 'Uzman Veteriner', stat3: 'Mutlu Hasta', stat4: 'Acil Servis',
home_svc_tag: 'Neler Sunuyoruz',
home_svc_title: 'Ana Hizmetler',
svc1_title: 'Genel Muayene', svc1_desc: 'Kapsamlı sağlık kontrolleri ve rutin muayenelerle evcil hayvanlarınızı sağlıklı tutuyoruz.',
svc2_title: 'Aşılama', svc2_desc: 'Hastalıklara karşı koruma için zamanında ve doğru aşılama programları uyguluyoruz.',
svc3_title: 'Laboratuvar', svc3_desc: 'Modern laboratuvar ekipmanlarımızla hızlı ve güvenilir tanı hizmetleri sunuyoruz.',
svc4_title: 'Tıraş & Bakım', svc4_desc: 'Profesyonel bakım hizmetlerimizle evcil hayvanlarınız her zaman temiz ve bakımlı görünür.',
details: 'Detaylar →',
cta_title: 'Acil Durum mu?', cta_desc: '7/24 acil veterinerlik hizmetimiz için hemen arayın.',
testi_tag: 'Müşterilerimiz Ne Diyor', testi_title: 'Mutlu Aileler',
testi1_text: '"PawCare ekibi köpeğime mükemmel baktı. Sıcak ve profesyonel yaklaşımları için teşekkürler!"',
testi1_role: 'Golden Retriever Sahibi',
testi2_text: '"Kedim ameliyattan sonra mükemmel iyileşti. Doktorların ilgisi ve kliniğin temizliği çok etkileyiciydi."',
testi2_role: 'Kedi Sahibi',
testi3_text: '"Acil durumda bile hızlı yardım ettiler. 7/24 hizmet gerçekten önemli. Kesinlikle tavsiye ederim."',
testi3_role: 'Tavşan Sahibi',
        contact_tag: 'İletişime Geçin',
contact_title: 'İletişim',
contact_subtitle: 'Randevu almak veya bilgi edinmek için formumuzu doldurun.',
contact_info_title: 'İletişim Bilgileri',
contact_info_desc: 'Aşağıdaki kanallardan bize ulaşabilir veya randevu formunu doldurabilirsiniz.',
contact_address_title: 'Adres',
contact_phone_title: 'Telefon',
contact_email_title: 'E-posta',
contact_hours_title: 'Çalışma Saatleri',
contact_hours_desc: 'Pzt–Cum: 08:00–20:00 | Cumartesi: 09:00–18:00 | Pazar: Acil (7/24)',
form_title: 'Randevu Al',
form_desc: 'Formu doldurun, en kısa sürede size geri döneceğiz.',
form_success: 'Randevu talebiniz alındı! Sizi kısa sürede arayacağız.',
form_fullname: 'Ad Soyad *',
form_phone: 'Telefon *',
form_email: 'E-posta',
form_petname: 'Evcil Hayvanın Adı *',
form_pettype: 'Hayvan Türü *',
form_select: 'Seçin...',
form_dog: 'Köpek', form_cat: 'Kedi', form_bird: 'Kuş', form_rabbit: 'Tavşan', form_other: 'Diğer',
form_service: 'Hizmet Türü *',
form_svc1: 'Genel Muayene', form_svc2: 'Aşılama', form_svc3: 'Laboratuvar',
form_svc4: 'Cerrahi', form_svc5: 'Tıraş & Bakım', form_svc6: 'Acil',
form_date: 'Tercih Edilen Tarih',
form_gender: 'Cinsiyet',
form_female: 'Dişi', form_male: 'Erkek',
form_message: 'Mesaj',
form_consent: 'Kişisel verilerimin Gizlilik Politikası kapsamında işlenmesini kabul ediyorum. *',
form_submit: 'Randevu Talep Et',
map_btn: 'Google Maps\'te Aç',
        nav_home: 'Ana Sayfa',
        nav_about: 'Hakkımızda',
        nav_services: 'Hizmetler',
        nav_shop: 'Mağaza',
        nav_contact: 'İletişim',
        nav_login: 'Giriş Yap',
        nav_signup: 'Kayıt Ol',
        footer_brand: 'Evcil hayvanlarınız için en iyi bakım.',
        footer_pages: 'Sayfalar',
        footer_contact: 'İletişim',
        footer_copy: '© 2025 PawCare Veteriner Kliniği. Tüm hakları saklıdır.',
        about_tag: 'Biz Kimiz?',
        about_title: 'Hakkımızda',
        about_subtitle: '2012\'den beri hayvanları sevip sağlıklarına adadık.',
        about_story_tag: 'Hikayemiz',
        about_story_title: 'Sevgi ve Bilimle Birlikteyiz',
        about_story_p1: 'PawCare Veteriner Kliniği, 2012 yılında Dr. Alexander Harris tarafından kuruldu. Kuruluşumuzdan bu yana temel hedefimiz, evcil hayvan sahiplerine güvenilir, bilimsel ve şefkatli veterinerlik hizmetleri sunmaktır.',
        about_story_p2: 'Yıllar içinde büyüyen ekibimizle tüm yaş ve türlerdeki hayvanlar için kapsamlı sağlık hizmetleri sunuyoruz. Modern ekipmanlarımız ve sürekli gelişen veteriner kadromuzla Londra\'nın tercih edilen kliniği olmaya devam ediyoruz.',
        about_val1_title: 'Şefkat',
        about_val1_desc: 'Her hayvana sevgiyle yaklaşıyoruz.',
        about_val2_title: 'Bilim',
        about_val2_desc: 'Güncel tıbbi bilgiyle hizmet.',
        about_val3_title: 'Güven',
        about_val3_desc: 'Şeffaf ve dürüst iletişim.',
        team_tag: 'Uzman Ekibimiz',
        team_title: 'Ekibimizle Tanışın',
        team1_role: 'Kurucu Veteriner',
        team1_desc: '15 yıl deneyim, küçük hayvan cerrahisi uzmanı',
        team2_role: 'İç Hastalıklar Uzmanı',
        team2_desc: 'İç hastalıklar ve kardiyoloji uzmanı',
        team3_role: 'Radyoloji Uzmanı',
        team3_desc: 'Ultrason ve röntgen görüntüleme uzmanı',
        team4_role: 'Dermatoloji Uzmanı',
        team4_desc: 'Cilt hastalıkları ve alerji uzmanı',
        timeline_tag: 'Büyümemiz',
        timeline_title: 'Yıllar İçinde Nasıl Büyüdük',
        tl1_title: 'Kuruluş',
        tl1_desc: 'PawCare Veteriner Kliniği kapılarını açtı. İlk yıl 100\'den fazla hayvana hizmet verdik.',
        tl2_title: 'Genişleme',
        tl2_desc: 'Yeni laboratuvar ekipmanları ve röntgen ünitesi eklenerek hizmet kapsamımız genişletildi.',
        tl3_title: 'Acil Servis',
        tl3_desc: '7/24 acil veterinerlik hizmeti başlatıldı.',
        tl4_title: 'Modern Tesis',
        tl4_desc: 'Yeni binaya taşınarak ultramodern ameliyathane ve yoğun bakım ünitesi açıldı.',
    },
    ge: {
        hero_before: 'თქვენი ცხოველის',
hero_after: 'ჩვენი პრიორიტეტია',
typing_word: 'ჯანმრთელობა',
        
        shop_tag: 'პეტ მარკეტი', shop_title: 'მაღაზია', shop_subtitle: 'უმაღლესი ხარისხის პროდუქტები თქვენი საყვარელი შინაური ცხოველებისთვის.',
filter_all: 'ყველა', filter_food: 'საკვები', filter_accessory: 'აქსესუარი', filter_toy: 'სათამაშო', filter_health: 'ჯანმრთელობა',
prod1_name: 'პრემიუმ საკვები ძაღლებისთვის', prod1_desc: 'დაბალანსებული კვება მოზრდილი ძაღლებისთვის.',
prod2_name: 'პრემიუმ საკვები კატებისთვის', prod2_desc: 'სპეციალური ფორმულა მოზრდილი კატებისთვის.',
prod3_name: 'საკვები ლეკვებისთვის', prod3_desc: 'სპეციალური ფორმულა ლეკვებისთვის.',
prod4_name: 'საკვები კატის ბაჭიებისთვის', prod4_desc: 'სპეციალური ფორმულა კატის ბაჭიებისთვის.',
prod5_name: 'ტყავის ძაღლის საყელური', prod5_desc: 'გამძლე ნამდვილი ტყავის საყელური.',
prod6_name: 'კატის საყელური', prod6_desc: 'რბილი და მსუბუქი კატის საყელური.',
prod7_name: 'ძაღლის სათამაშო ბურთი', prod7_desc: 'გამძლე რეზინის სათამაშო ბურთი.',
prod8_name: 'კატის სადრაპუნი დაფა', prod8_desc: 'სიზალით დაფარული სადრაპუნი დაფა.',
prod9_name: 'შინაური ცხოველის გადამზიდი ჩანთა', prod9_desc: 'ვენტილირებადი გადამზიდი ჩანთა.',
prod10_name: 'ვიტამინური დანამატი', prod10_desc: 'ვიტამინები ყველა შინაური ცხოველისთვის.',
        services_tag: 'რას გთავაზობთ',
services_title: 'ჩვენი სერვისები',
services_subtitle: 'ვუწევთ ყოვლისმომცველ ვეტერინარულ სერვისებს თქვენი საყვარელი შინაური ცხოველების ჯანმრთელობისთვის.',
sd1_title: 'ზოგადი გასინჯვა & ჯანმრთელობის შემოწმება',
sd1_desc: 'ვახდენთ ყოვლისმომცველ ფიზიკურ გამოკვლევებს თქვენი ცხოველის ზოგადი ჯანმრთელობის შესაფასებლად.',
sd1_li1: 'წლიური ჯანმრთელობის შემოწმება', sd1_li2: 'კბილების გამოკვლევა', sd1_li3: 'თვალებისა და ყურების შემოწმება', sd1_li4: 'კვების კონსულტაცია',
sd1_price: 'გასინჯვის საფასური: £50-დან',
sd2_title: 'ვაქცინაცია & პარაზიტების კონტროლი',
sd2_desc: 'ვიცავთ თქვენს ცხოველებს სახიფათო დაავადებებისგან პრევენციული მედიცინის ვაქცინაციის პროგრამებით.',
sd2_li1: 'მრავლობითი ვაქცინის გამოყენება', sd2_li2: 'ცოფის ვაქცინა', sd2_li3: 'შიდა და გარე პარაზიტების მკურნალობა', sd2_li4: 'ვაქცინაციის ბარათის გაცემა',
sd2_price: 'ვაქცინის ფასები: £30-დან',
sd3_title: 'ლაბორატორია & დიაგნოსტიკა',
sd3_desc: 'ვახდენთ სისხლის, შარდის და განავლის ანალიზებს ჩვენს სრულად აღჭურვილ ლაბორატორიაში.',
sd3_li1: 'სრული სისხლის ანალიზი (CBC)', sd3_li2: 'ბიოქიმიური პანელი', sd3_li3: 'შარდის ანალიზი', sd3_li4: 'რენტგენი და ულტრაბგერა',
sd3_price: 'ლაბორატორია: ფასი ანალიზის სახეობის მიხედვით',
sd4_title: 'ქირურგიული ოპერაციები',
sd4_desc: 'ვახდენთ ზოგად და სპეციალიზებულ ქირურგიულ ოპერაციებს ჩვენს თანამედროვე საოპერაციო ოთახებში.',
sd4_li1: 'სტერილიზაციის ოპერაციები', sd4_li2: 'ორთოპედიული ქირურგია', sd4_li3: 'რბილი ქსოვილის ქირურგია', sd4_li4: 'თვალის ოპერაციები',
sd4_price: 'ქირურგია: ფასი ოპერაციის სახეობის მიხედვით',
sd5_title: 'გრუმინგი & მოვლა',
sd5_desc: 'ჩვენი პროფესიონალი გრუმერები ყოველთვის ინარჩუნებენ თქვენს ცხოველებს სუფთა და მოვლილ სახეს.',
sd5_li1: 'დაბანა და გაშრობა', sd5_li2: 'თმის შეჭრა და ფორმირება', sd5_li3: 'ფრჩხილების შეჭრა', sd5_li4: 'ყურების გაწმენდა',
sd5_price: 'გრუმინგი: £70-დან',
sd6_title: '24/7 სასწრაფო სერვისი',
sd6_desc: 'ვდგავართ თქვენი ცხოველების გვერდით 24/7 სასწრაფო ვეტერინარული სერვისით მოულოდნელი ჯანმრთელობის პრობლემების დროს.',
sd6_li1: 'დაუყოვნებელი ჩარევა', sd6_li2: 'ინტენსიური თერაპიის განყოფილება', sd6_li3: 'ღამის მორიგეობა', sd6_li4: 'სასწრაფო დახმარების სერვისი',
sd6_price: 'სასწრაფო: +44 20 1234 5678',
        register_title: 'ანგარიშის შექმნა',
register_subtitle: 'დაიწყეთ თქვენი შინაური ცხოველების საუკეთესო მოვლა ახლავე.',
register_optional: '(სურვილისამებრ)',
register_confirm_pass: 'პაროლის დადასტურება *',
register_consent: 'წავიკითხე და ვეთანხმები კონფიდენციალურობის პოლიტიკასა და გამოყენების პირობებს. *',
register_btn: 'რეგისტრაცია',
register_switch: 'უკვე გაქვთ ანგარიში?',
        nav_profile: 'პროფილი',
nav_logout: 'გასვლა',
profile_orders: 'სულ შეკვეთები',
profile_apts: 'ვიზიტები',
profile_spent: 'სულ დახარჯული',
profile_tab_orders: 'ჩემი შეკვეთები',
profile_tab_apts: 'ჩემი ვიზიტები',
profile_checkup: 'წლიური შემოწმება',
        login_title: 'კვლავ მოგესალმებით',
login_subtitle: 'შედით ანგარიშში ვიზიტის დასაჯავშნად.',
login_password: 'პაროლი *',
login_remember: 'დამიმახსოვრე',
login_forgot: 'პაროლი დამავიწყდა?',
login_btn: 'შესვლა',
login_switch: 'არ გაქვთ ანგარიში?',
        hero_tag: 'სანდო ვეტერინარული კლინიკა',
hero_title: "თქვენი ცხოველის ჯანმრთელობა ჩვენი პრიორიტეტია",
hero_desc: 'გამოცდილი ვეტერინარებით და თანამედროვე აღჭურვილობით გთავაზობთ საუკეთესო მოვლას.',
hero_btn1: 'ვიზიტის დაჯავშნა',
hero_btn2: 'სერვისები',
hero_card1: 'ბედნიერი პაციენტი',
hero_card2: 'მომხმარებლის შეფასება',
stat1: 'წლიანი გამოცდილება', stat2: 'ექსპერტი ვეტერინარი', stat3: 'ბედნიერი პაციენტი', stat4: 'სასწრაფო სერვისი',
home_svc_tag: 'რას გთავაზობთ',
home_svc_title: 'მთავარი სერვისები',
svc1_title: 'ზოგადი გასინჯვა', svc1_desc: 'ყოვლისმომცველი ჯანმრთელობის შემოწმებით ვინარჩუნებთ თქვენი ცხოველების ჯანმრთელობას.',
svc2_title: 'ვაქცინაცია', svc2_desc: 'დაავადებებისგან დასაცავად ვახორციელებთ დროულ და სწორ ვაქცინაციას.',
svc3_title: 'ლაბორატორია', svc3_desc: 'თანამედროვე ლაბორატორიული აღჭურვილობით სწრაფ და სანდო დიაგნოსტიკას ვახდენთ.',
svc4_title: 'გრუმინგი', svc4_desc: 'პროფესიონალური მოვლის სერვისებით თქვენი ცხოველები ყოველთვის სუფთად გამოიყურებიან.',
details: 'დეტალები →',
cta_title: 'სასწრაფოა?', cta_desc: 'დაგვიძახეთ დაუყოვნებლივ ჩვენი 24/7 სასწრაფო სერვისისთვის.',
testi_tag: 'რას ამბობენ ჩვენი კლიენტები', testi_title: 'ბედნიერი ოჯახები',
testi1_text: '"PawCare-ის გუნდმა შესანიშნავად მოუარა ჩემს ძაღლს. მადლობა თბილი და პროფესიონალური მიდგომისთვის!"',
testi1_role: 'Golden Retriever-ის მფლობელი',
testi2_text: '"ჩემი კატა ოპერაციის შემდეგ სრულად გამოჯანმრთელდა. ექიმების მზრუნველობა და კლინიკის სისუფთავე ძალიან შთამბეჭდავი იყო."',
testi2_role: 'კატის მფლობელი',
testi3_text: '"სასწრაფო შემთხვევაშიც კი სწრაფად დაეხმარნენ. 24/7 სერვისი ნამდვილად მნიშვნელოვანია. გირჩევთ!"',
testi3_role: 'კურდღლის მფლობელი',
        contact_tag: 'დაგვიკავშირდით',
contact_title: 'კონტაქტი',
contact_subtitle: 'შეავსეთ ფორმა ვიზიტის დასაჯავშნად ან ინფორმაციის მისაღებად.',
contact_info_title: 'საკონტაქტო ინფორმაცია',
contact_info_desc: 'შეგიძლიათ დაგვიკავშირდეთ ქვემოთ მოცემული არხებით.',
contact_address_title: 'მისამართი',
contact_phone_title: 'ტელეფონი',
contact_email_title: 'ელ-ფოსტა',
contact_hours_title: 'სამუშაო საათები',
contact_hours_desc: 'ორშ–პარ: 08:00–20:00 | შაბათი: 09:00–18:00 | კვირა: სასწრაფო (24/7)',
form_title: 'ვიზიტის დაჯავშნა',
form_desc: 'შეავსეთ ფორმა და ჩვენ მალე დაგიკავშირდებით.',
form_success: 'თქვენი მოთხოვნა მიღებულია! მალე დაგიკავშირდებით.',
form_fullname: 'სახელი გვარი *',
form_phone: 'ტელეფონი *',
form_email: 'ელ-ფოსტა',
form_petname: 'შინაური ცხოველის სახელი *',
form_pettype: 'ცხოველის სახეობა *',
form_select: 'აირჩიეთ...',
form_dog: 'ძაღლი', form_cat: 'კატა', form_bird: 'ჩიტი', form_rabbit: 'კურდღელი', form_other: 'სხვა',
form_service: 'სერვისის ტიპი *',
form_svc1: 'ზოგადი გასინჯვა', form_svc2: 'ვაქცინაცია', form_svc3: 'ლაბორატორია',
form_svc4: 'ქირურგია', form_svc5: 'გრუმინგი', form_svc6: 'სასწრაფო',
form_date: 'სასურველი თარიღი',
form_gender: 'სქესი',
form_female: 'მდედრი', form_male: 'მამრი',
form_message: 'შეტყობინება',
form_consent: 'ვეთანხმები ჩემი პერსონალური მონაცემების დამუშავებას კონფიდენციალურობის პოლიტიკის შესაბამისად. *',
form_submit: 'ვიზიტის მოთხოვნა',
map_btn: 'Google Maps-ზე გახსნა',
        nav_home: 'მთავარი',
        nav_about: 'ჩვენ შესახებ',
        nav_services: 'სერვისები',
        nav_shop: 'მაღაზია',
        nav_contact: 'კონტაქტი',
        nav_login: 'შესვლა',
        nav_signup: 'რეგისტრაცია',
        footer_brand: 'საუკეთესო მოვლა თქვენი შინაური ცხოველებისთვის.',
        footer_pages: 'გვერდები',
        footer_contact: 'კონტაქტი',
        footer_copy: '© 2025 PawCare ვეტერინარული კლინიკა. ყველა უფლება დაცულია.',
        about_tag: 'ვინ ვართ ჩვენ?',
        about_title: 'ჩვენ შესახებ',
        about_subtitle: '2012 წლიდან ვუყვარვართ ცხოველებს და მივეძღვენით მათ ჯანმრთელობას.',
        about_story_tag: 'ჩვენი ისტორია',
        about_story_title: 'სიყვარულით და მეცნიერებით ერთად ვართ',
        about_story_p1: 'PawCare ვეტერინარული კლინიკა დაარსდა 2012 წელს დოქტორ ალექსანდერ ჰარისის მიერ. ჩვენი მთავარი მიზანია შინაური ცხოველების მფლობელებისთვის სანდო, სამეცნიერო და თანაგრძნობიანი ვეტერინარული სერვისების მიწოდება.',
        about_story_p2: 'წლების განმავლობაში გაზრდილი გუნდით, ვუწევთ ყოვლისმომცველ ჯანდაცვის სერვისებს ყველა ასაკისა და სახეობის ცხოველებს. თანამედროვე აღჭურვილობით ვრჩებით ლონდონის სასურველ კლინიკად.',
        about_val1_title: 'თანაგრძნობა',
        about_val1_desc: 'ყველა ცხოველს სიყვარულით ვექცევით.',
        about_val2_title: 'მეცნიერება',
        about_val2_desc: 'სერვისი განახლებული სამედიცინო ინფორმაციით.',
        about_val3_title: 'ნდობა',
        about_val3_desc: 'გამჭვირვალე და პატიოსანი კომუნიკაცია.',
        team_tag: 'ჩვენი ექსპერტი გუნდი',
        team_title: 'გაიცანით ჩვენი გუნდი',
        team1_role: 'დამფუძნებელი ვეტერინარი',
        team1_desc: '15 წლის გამოცდილება, მცირე ცხოველების ქირურგიის სპეციალისტი',
        team2_role: 'შინაგანი მედიცინის სპეციალისტი',
        team2_desc: 'შინაგანი დაავადებებისა და კარდიოლოგიის სპეციალისტი',
        team3_role: 'რადიოლოგიის სპეციალისტი',
        team3_desc: 'ულტრაბგერითი და რენტგენის გამოსახულების სპეციალისტი',
        team4_role: 'დერმატოლოგიის სპეციალისტი',
        team4_desc: 'კანის დაავადებებისა და ალერგიის სპეციალისტი',
        timeline_tag: 'ჩვენი ზრდა',
        timeline_title: 'როგორ გავიზარდეთ წლების განმავლობაში',
        tl1_title: 'დაარსება',
        tl1_desc: 'PawCare გაიხსნა. პირველ წელს 100-ზე მეტ ცხოველს მოვემსახურეთ.',
        tl2_title: 'გაფართოება',
        tl2_desc: 'დაემატა ახალი ლაბორატორიული აღჭურვილობა და რენტგენის განყოფილება.',
        tl3_title: 'სასწრაფო სერვისი',
        tl3_desc: '24/7 სასწრაფო ვეტერინარული სერვისი დაიწყო.',
        tl4_title: 'თანამედროვე დაწესებულება',
        tl4_desc: 'გადავედით ახალ შენობაში, გავხსენით ულტრათანამედროვე საოპერაციო და ინტენსიური თერაპიის განყოფილება.',
    }
};

function applyLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Hero metinlerini güncelle
    const lang_data = translations[lang];
    if (lang_data) {
        const heroBefore = document.getElementById('hero-before');
        const heroAfter = document.getElementById('hero-after');
        if (heroBefore && lang_data.hero_before) heroBefore.textContent = lang_data.hero_before;
        if (heroAfter && lang_data.hero_after) heroAfter.textContent = lang_data.hero_after;
        if (lang_data.typing_word) typingText = lang_data.typing_word;
    }



    localStorage.setItem('lang', lang);
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        const flags = { en: '🌐 EN', tr: '🌐 TR', ge: '🌐 GE' };
        langToggle.textContent = (flags[lang] || '🌐 EN') + ' ▾';
    }
}

document.querySelectorAll('.lang-option').forEach(function(btn) {
    btn.addEventListener('click', function() {
        const lang = this.getAttribute('data-lang');
        applyLanguage(lang);
        document.getElementById('langMenu').classList.remove('open');
    });
});

const savedLang = localStorage.getItem('lang') || 'en';
applyLanguage(savedLang);
// ── NAVBAR LOGIN STATE ──
// ── NAVBAR LOGIN STATE ──
// ── NAVBAR LOGIN STATE ──
(function() {
    const nav = document.querySelector('.main-nav ul');
    if (!nav) return;

    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    // Navbar içindeki login ve register linklerini bul
    const loginLink  = nav.querySelector('a[href="login.html"]');
    const signupLink = nav.querySelector('a[href="register.html"]');

    if (!isLoggedIn) return; // Giriş yapılmamışsa hiçbir şey yapma

    // login ve signup li'lerini gizle
    if (loginLink)  loginLink.parentElement.style.display = 'none';
    if (signupLink) signupLink.parentElement.style.display = 'none';

    // Zaten eklenmişse tekrar ekleme
    if (nav.querySelector('#nav-profile-link')) return;

    const langLi = nav.querySelector('.lang-dropdown');

    const profileLi = document.createElement('li');
    profileLi.innerHTML = '<a id="nav-profile-link" href="profile.html"><i class="fa-regular fa-user"></i> Profile</a>';

    // Eğer profil sayfasındaysak active yap
if (window.location.pathname.endsWith('profile.html')) {
    profileLi.querySelector('a').classList.add('active');
}

    const logoutLi = document.createElement('li');
    logoutLi.innerHTML = '<a href="#" class="btn btn-primary" style="padding:8px 20px;">Log out</a>';

    if (langLi) {
        nav.insertBefore(profileLi, langLi);
        nav.insertBefore(logoutLi, langLi);
    } else {
        nav.appendChild(profileLi);
        nav.appendChild(logoutLi);
    }

    logoutLi.querySelector('a').addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('isLoggedIn');
        window.location.href = 'login.html';
    });
})();

// ── LOGIN & REGISTER FORMS ──
$(function () {

    function validate(el, isOk, msg) {
        const $el = $(el);
        const errId = el.id + 'Error';
        if (isOk) {
            $el.removeClass('error').addClass('valid');
            $('#' + errId).text('');
        } else {
            $el.removeClass('valid').addClass('error');
            $('#' + errId).html('<i class="fa-solid fa-circle-exclamation"></i> ' + msg);
        }
    }

    // LOGIN
    $('#loginForm').on('submit', function (e) {
        e.preventDefault();
        let ok = true;
        const email = $('#email').val().trim();
        const pass  = $('#password').val();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            validate($('#email')[0], false, 'Please enter a valid email.');
            ok = false;
        } else {
            validate($('#email')[0], true, '');
        }

        if (pass.length < 1) {
            validate($('#password')[0], false, 'Please enter your password.');
            ok = false;
        } else {
            validate($('#password')[0], true, '');
        }

        if (!ok) return;

        $('#submitBtn').prop('disabled', true);
        $('.btn-text').hide();
        $('.btn-spinner').show();
        setTimeout(function() {
            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'profile.html';
        }, 1500);
    });

    // REGISTER
    if ($('#registerForm').length) {
        $('#registerForm').on('submit', function(e) {
            e.preventDefault();
            if (!this.checkValidity()) return;

            const pass = $('#password').val();
            if (pass.length < 8) {
                $('#passwordError').html('<i class="fa-solid fa-circle-exclamation"></i> Password must be at least 8 characters.');
                $('#password').addClass('error');
                return;
            } else {
                $('#passwordError').text('');
                $('#password').removeClass('error');
            }

            $('#submitBtn').prop('disabled', true);
            $('.btn-text').hide();
            $('.btn-spinner').show();
            setTimeout(function() {
                window.location.href = 'login.html';
            }, 1500);
        });
    }

});


    /////////////////////////////////////////////////////////////

    $('.profile-tab').on('click', function() {
    $('.profile-tab').removeClass('active');
    $('.tab-content').removeClass('active');
    $(this).addClass('active');
    $('#tab-' + $(this).data('tab')).addClass('active');
});

function removeCard(btn) {
    if (!confirm('Are you sure you want to delete this?')) return;
    $(btn).closest('.order-card, .apt-card').fadeOut(400, function() {
        $(this).remove();
    });
}

///////////////////////////////////////////////////////////////////

 $(function () {

$('.pass-toggle').on('click', function () {
    const targetId = $(this).data('target') || 'password';
    const input = $('#' + targetId);
    const icon  = $(this).find('i');
            if (input.attr('type') === 'password') {
                input.attr('type', 'text');
                icon.removeClass('fa-eye').addClass('fa-eye-slash');
            } else {
                input.attr('type', 'password');
                icon.removeClass('fa-eye-slash').addClass('fa-eye');
            }
        });

        $('#password').on('input', function () {
            const val = $(this).val();
            const fill = $('#strengthFill');
            const label = $('#strengthLabel');
            let score = 0;
            if (val.length >= 8)             score++;
            if (/[A-Z]/.test(val))           score++;
            if (/[0-9]/.test(val))           score++;
            if (/[^A-Za-z0-9]/.test(val))   score++;

            const levels = [
                { w: '0%',   bg: 'transparent', t: '' },
                { w: '25%',  bg: '#e74c3c',     t: 'Very Weak' },
                { w: '50%',  bg: '#e67e22',     t: 'Weak' },
                { w: '75%',  bg: '#f1c40f',     t: 'Medium' },
                { w: '100%', bg: '#52B788',     t: 'Strong 💪' },
            ];
            const lv = levels[score] || levels[0];
            fill.css({ width: lv.w, background: lv.bg });
            label.text(lv.t);

            const p2 = $('#password2').val();
            if (p2) checkMatch(val, p2);
        });

        function checkMatch(p1, p2) {
            if (p1 === p2) {
                $('#password2').removeClass('error').addClass('valid');
                $('#password2Error').text('');
            } else {
                $('#password2').removeClass('valid').addClass('error');
                $('#password2Error').html('<i class="fa-solid fa-circle-exclamation"></i> Passwords do not match.');
            }
        }

        $('#password2').on('input', function () {
            checkMatch($('#password').val(), $(this).val());
        });

        function validate(el, isOk, msg) {
            const $el = $(el);
            const errId = el.id + 'Error';
            if (isOk) {
                $el.removeClass('error').addClass('valid');
                $('#' + errId).text('');
            } else {
                $el.removeClass('valid').addClass('error');
                $('#' + errId).html('<i class="fa-solid fa-circle-exclamation"></i> ' + msg);
            }
        }

        function clearField(el) {
            $(el).removeClass('error valid');
            $('#' + el.id + 'Error').text('');
        }
    });

    ///////////////////////////////////////////////////////////////////

    $('.filter-btn').on('click', function() {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    const filter = $(this).data('filter');
    if (filter === 'all') {
        $('.product-card').show();
    } else {
        $('.product-card').each(function() {
            $(this).data('category') === filter ? $(this).show() : $(this).hide();
        });
    }
});

function showToast(msg) {
    const toast = $('#toast');
    toast.text(msg).fadeIn(300);
    setTimeout(() => toast.fadeOut(400), 3000);
}