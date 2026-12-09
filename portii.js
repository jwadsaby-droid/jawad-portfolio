
const portraitImg = document.querySelector(".portrait img");

portraitImg.addEventListener("load", () => {
    document.getElementById("portrait").classList.add("loaded");
});

portraitImg.addEventListener("error", () => {});

const nav = document.getElementById("navlinks");
const menu = document.getElementById("menuBtn");

menu.addEventListener("click", () => {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
        nav.classList.remove("open");

        nav.querySelectorAll("a").forEach(x => {
            x.classList.remove("active");
        });

        a.classList.add("active");
    });
});

document.getElementById("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("light");

    document.getElementById("themeBtn").textContent =
        document.body.classList.contains("light") ? "☀" : "☾";
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add("show");

            const bars = e.target.querySelectorAll(".bar i");

            bars.forEach(b => {
                b.style.width = b.dataset.width;
            });

            observer.unobserve(e.target);
        }
    });
}, { threshold: .15 });

document.querySelectorAll(".reveal").forEach(el => {
    observer.observe(el);
});

document.querySelectorAll(".skill .bar i").forEach(b => {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                b.style.width = b.dataset.width;
                obs.disconnect();
            }
        });
    });

    obs.observe(b);
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();

    const d = new FormData(e.target);
    const email = "YOUR_EMAIL@gmail.com";
    const subject = d.get("subject") || "Portfolio message";

    const body = `Name: ${d.get("name")}
Email: ${d.get("email")}

${d.get("message")}`;

    location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const languageTexts = {
    ar: {
        nav: ['الرئيسية', 'نبذة عني', 'المهارات', 'المشاريع', 'التعليم', 'اتصل بي'],
        badge: 'طالب تطوير الويب والهاتف',
        title: 'مرحباً، أنا<br>جواد <span class="blue">قصابي</span>',
        role: 'مطور Full-Stack مستقبلي',
        intro: 'أنا مهتم بتطوير الويب، وإنشاء مواقع حديثة وتحويل الأفكار إلى تجارب رقمية رائعة. أتعلم باستمرار وأبني مشاريع لتحسين مهاراتي.',
        projectsBtn: '🚀 اكتشف مشاريعي ←',
        cvBtn: '↓ تحميل السيرة الذاتية',
        aboutKicker: 'تعرف عليّ',
        aboutTitle: 'نبذة <span>عني</span>',
        aboutDesc: 'أنا طالب تطوير الويب والهاتف، أركز على التعلم وبناء المشاريع وتطوير نفسي لأصبح مطوراً محترفاً.',
        journey: 'مسيرتي',
        journeyText: 'أتعلم تطوير الويب وأستمتع ببناء المواقع وتجربة التصميم وفهم طريقة عمل التقنية من الداخل.',
        goal: 'هدفي',
        goalText: 'هدفي أن أصبح مطور Full-Stack، وأنشئ منتجات رقمية مفيدة وأطور مهاراتي التقنية والإبداعية من خلال المشاريع.',
        skillKicker: 'ما أتعلمه',
        skillTitle: 'مهاراتي',
        skillDesc: 'تقنيات أتعلمها وأعمل على تطوير مستواي فيها.',
        projectKicker: 'أعمالي',
        projectTitle: 'مشاريع <span>مختارة</span>',
        projectDesc: 'بعض المشاريع التدريبية والأفكار التي أعمل على تطويرها.',
        projectTypes: ['تصميم مواقع', 'واجهة أمامية', 'فكرة تطبيق ويب', 'تدريب Backend'],
        w16: 'موقع مطعم W16 BraBus',
        w16desc: 'تصميم موقع مطعم فاخر مع هوية بصرية وقائمة طعام وتصميم متجاوب.',
        portfolio: 'موقعي الشخصي',
        portdesc: 'موقع شخصي لعرض معلوماتي ومهاراتي وتعليمي ومشاريعي.',
        market: 'فكرة Marketplace',
        marketdesc: 'فكرة منصة لنشر المنتجات وتصفح الإعلانات والتواصل بين البائعين والمشترين.',
        php: 'تمارين PHP',
        phpdesc: 'تدريب على الشروط والحلقات والمصفوفات والنماذج وأساسيات البرمجة الخلفية.',
        educationKicker: 'مساري الدراسي',
        educationTitle: 'التعليم <span>والمسيرة</span>',
        education: 'تطوير الويب والهاتف',
        educationDesc: 'مسار تقني سامٍ — تعلم البرمجة وتقنيات الويب وقواعد البيانات وتصميم الواجهات وتطوير التطبيقات.',
        contactKicker: 'لنتواصل',
        contactTitle: 'اتصل <span>بي</span>',
        contactDesc: 'لديك فكرة مشروع أو فرصة أو تريد التواصل؟ أرسل لي رسالة.',
        email: 'البريد الإلكتروني',
        github: 'مشاريعي ومستودعات الكود',
        linkedin: 'الملف المهني',
        namePlaceholder: 'اسمك',
        emailPlaceholder: 'بريدك الإلكتروني',
        subjectPlaceholder: 'الموضوع',
        messagePlaceholder: 'اكتب رسالتك...',
        send: 'إرسال الرسالة ↗',
        footer: '© {year} جواد قصابي. صُنع بشغف وكود.',
        photoPlaceholder: 'ضع صورتك هنا<br>احفظها باسم jawad.png بجانب ملف HTML'
    },

    de: {
        nav: ['Startseite', 'Über mich', 'Fähigkeiten', 'Projekte', 'Ausbildung', 'Kontakt'],
        badge: 'Student der Web- und Mobile-Entwicklung',
        title: 'Hallo, ich bin<br>Jawad <span class="blue">Qsabi</span>',
        role: 'ANGEHENDER FULL-STACK-ENTWICKLER',
        intro: 'Ich interessiere mich für Webentwicklung, erstelle moderne Websites und verwandle Ideen in überzeugende digitale Erlebnisse. Ich lerne ständig dazu und entwickle Projekte, um meine Fähigkeiten zu verbessern.',
        projectsBtn: '🚀 Meine Projekte ansehen →',
        cvBtn: '↓ Lebenslauf herunterladen',
        aboutKicker: 'LERNEN SIE MICH KENNEN',
        aboutTitle: 'Über <span>mich</span>',
        aboutDesc: 'Ich studiere Web- und Mobile-Entwicklung. Mein Fokus liegt darauf, zu lernen, Projekte umzusetzen und mich zu einem professionellen Entwickler weiterzuentwickeln.',
        journey: 'Mein Werdegang',
        journeyText: 'Ich lerne Webentwicklung und arbeite gerne an Websites, probiere Designs aus und entdecke, wie Technologie im Hintergrund funktioniert.',
        goal: 'Mein Ziel',
        goalText: 'Mein Ziel ist es, Full-Stack-Entwickler zu werden, nützliche digitale Produkte zu entwickeln und meine technischen sowie kreativen Fähigkeiten durch praktische Projekte weiter auszubauen.',
        skillKicker: 'WAS ICH LERNE',
        skillTitle: 'Meine Fähigkeiten',
        skillDesc: 'Technologien, mit denen ich arbeite und in denen ich mich weiterentwickle.',
        projectKicker: 'MEINE ARBEITEN',
        projectTitle: 'Ausgewählte <span>Projekte</span>',
        projectDesc: 'Einige Übungsprojekte und Ideen, die ich entwickle.',
        projectTypes: ['WEBDESIGN', 'FRONTEND', 'WEB-APP-KONZEPT', 'BACKEND-ÜBUNGEN'],
        w16: 'W16 BraBus Restaurantwebsite',
        w16desc: 'Konzept einer eleganten Restaurantwebsite mit eigener visueller Identität, Speisekarte und responsivem Layout.',
        portfolio: 'Persönliches Portfolio',
        portdesc: 'Eine persönliche Website zur Präsentation meines Profils, meiner Fähigkeiten, Ausbildung und Projekte.',
        market: 'Marketplace-Konzept',
        marketdesc: 'Eine Plattformidee, auf der Nutzer Produkte veröffentlichen, Angebote durchsuchen und Käufer mit Verkäufern verbinden können.',
        php: 'PHP-Übungen',
        phpdesc: 'Übungen zu Bedingungen, Schleifen, Arrays, Formularen und den Grundlagen der Backend-Entwicklung.',
        educationKicker: 'MEIN BILDUNGSWEG',
        educationTitle: 'Ausbildung <span>&amp; Werdegang</span>',
        education: 'Web- und Mobile-Entwicklung',
        educationDesc: 'Technische Ausbildung — mit Schwerpunkten auf Programmierung, Webtechnologien, Datenbanken, Interface-Design und Anwendungsentwicklung.',
        contactKicker: 'LASSEN SIE UNS IN KONTAKT TRETEN',
        contactTitle: 'Kontakt <span>aufnehmen</span>',
        contactDesc: 'Haben Sie eine Projektidee, eine Möglichkeit oder möchten Sie einfach Kontakt aufnehmen? Schreiben Sie mir.',
        email: 'E-Mail',
        github: 'Projekte und Code-Repositories',
        linkedin: 'Berufliches Profil',
        namePlaceholder: 'Ihr Name',
        emailPlaceholder: 'Ihre E-Mail-Adresse',
        subjectPlaceholder: 'Betreff',
        messagePlaceholder: 'Ihre Nachricht...',
        send: 'Nachricht senden ↗',
        footer: '© {year} Jawad Qsabi. Mit Leidenschaft und Code erstellt.',
        photoPlaceholder: 'Fügen Sie hier Ihr Porträt ein<br>Speichern Sie es als jawad.png neben dieser HTML-Datei'
    }
};

function setLanguage(lang) {
    if (lang === 'en') {
        location.reload();
        return;
    }

    const t = languageTexts[lang];
    const isArabic = lang === 'ar';

    document.documentElement.lang = lang;
    document.body.dir = isArabic ? 'rtl' : 'ltr';
    document.body.classList.toggle('arabic', isArabic);

    document.getElementById('langBtn').textContent =
        lang === 'ar' ? 'DE' : 'EN';

    const navIcons = ['⌂ &nbsp;', '● &nbsp;', '⚙ &nbsp;', '▣ &nbsp;', '🎓 &nbsp;', '✉ &nbsp;'];

    document.querySelectorAll('#navlinks a').forEach((a, i) => {
        a.innerHTML = navIcons[i] + t.nav[i];
    });

    document.querySelector('.badge').innerHTML =
        '<span class="badge-dot"></span> ' + t.badge;

    document.querySelector('.hero-content h1').innerHTML = t.title;
    document.querySelector('.role').textContent = t.role;
    document.querySelector('.intro').textContent = t.intro;

    const actionButtons = document.querySelectorAll('.actions .btn');

    actionButtons[0].textContent = t.projectsBtn;
    actionButtons[1].textContent = t.cvBtn;

    const sections = document.querySelectorAll('.section');

    sections[0].querySelector('.kicker').textContent = t.aboutKicker;
    sections[0].querySelector('.section-title').innerHTML = t.aboutTitle;
    sections[0].querySelector('.section-desc').textContent = t.aboutDesc;

    const aboutHeadings = sections[0].querySelectorAll('.card h3');
    const aboutParagraphs = sections[0].querySelectorAll('.card p');

    aboutHeadings[0].textContent = t.journey;
    aboutParagraphs[0].textContent = t.journeyText;

    aboutHeadings[1].textContent = t.goal;
    aboutParagraphs[1].textContent = t.goalText;

    sections[1].querySelector('.kicker').textContent = t.skillKicker;
    sections[1].querySelector('.section-title').textContent = t.skillTitle;
    sections[1].querySelector('.section-desc').textContent = t.skillDesc;

    sections[2].querySelector('.kicker').textContent = t.projectKicker;
    sections[2].querySelector('.section-title').innerHTML = t.projectTitle;
    sections[2].querySelector('.section-desc').textContent = t.projectDesc;

    const projectCards = sections[2].querySelectorAll('.project-body');

    const projectValues = [
        [t.w16, t.w16desc],
        [t.portfolio, t.portdesc],
        [t.market, t.marketdesc],
        [t.php, t.phpdesc]
    ];

    projectCards.forEach((card, i) => {
        card.querySelector('h3').textContent = projectValues[i][0];
        card.querySelector('p').textContent = projectValues[i][1];
        card.querySelector('small').textContent = t.projectTypes[i];
    });

    sections[3].querySelector('.kicker').textContent = t.educationKicker;
    sections[3].querySelector('.section-title').innerHTML = t.educationTitle;
    sections[3].querySelector('h3').textContent = t.education;
    sections[3].querySelector('p').textContent = t.educationDesc;

    sections[4].querySelector('.kicker').textContent = t.contactKicker;
    sections[4].querySelector('.section-title').innerHTML = t.contactTitle;
    sections[4].querySelector('.section-desc').textContent = t.contactDesc;

    const contactLinks = sections[4].querySelectorAll('.contact-link');

    contactLinks[0].querySelector('strong').textContent = t.email;
    contactLinks[1].querySelector('small').textContent = t.github;
    contactLinks[2].querySelector('small').textContent = t.linkedin;

    const form = document.querySelector('.contact-form');

    form.querySelector('[name="name"]').placeholder = t.namePlaceholder;
    form.querySelector('[name="email"]').placeholder = t.emailPlaceholder;
    form.querySelector('[name="subject"]').placeholder = t.subjectPlaceholder;
    form.querySelector('[name="message"]').placeholder = t.messagePlaceholder;
    form.querySelector('button').textContent = t.send;

    document.querySelector('footer .container').textContent =
        t.footer.replace('{year}', new Date().getFullYear());

    document.querySelector('.portrait .placeholder').innerHTML =
        t.photoPlaceholder;
}

document.getElementById('langBtn').addEventListener('click', () => {
    const current = document.documentElement.lang || 'en';

    const next = {
        en: 'ar',
        ar: 'de',
        de: 'en'
    }[current] || 'ar';

    setLanguage(next);
});
