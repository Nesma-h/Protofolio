/* =========================================
   NESMA HESHAM PORTFOLIO
   Vanilla JavaScript
   Theme + Language + Mobile Menu + Typewriter + Scroll Animations
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const body = document.body;
    const html = document.documentElement;

    const themeToggle = document.getElementById("themeToggle");
    const languageToggle = document.getElementById("languageToggle");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const header = document.querySelector(".site-header");
    const contactForm = document.getElementById("contactForm");

    /* =========================================
       JAVASCRIPT READY FLAG
       ========================================= */

    html.classList.add("js-ready");

    /* =========================================
       FORM RESET ON SUBMIT / PAGE SHOW
       ========================================= */

    if (contactForm) {
        contactForm.addEventListener("submit", function () {
            setTimeout(() => {
                contactForm.reset();
            }, 500);
        });
    }

    window.addEventListener("pageshow", function () {
        if (contactForm) {
            contactForm.reset();
        }
    });

    /* =========================================
       DARK / LIGHT MODE TOGGLE
       ========================================= */

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        body.classList.add("dark");
    } else {
        body.classList.remove("dark");
    }

    function updateThemeButton() {
        if (!themeToggle) return;
        const isDark = body.classList.contains("dark");
        themeToggle.textContent = isDark ? "☀" : "☾";
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
        themeToggle.title = isDark ? "Light mode" : "Dark mode";
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            body.classList.toggle("dark");
            const isDark = body.classList.contains("dark");
            localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
            updateThemeButton();
        });
    }

    /* =========================================
       TYPEWRITER EFFECT
       ========================================= */

    const wordsEn = ["code.", "creativity.", "AI."];
    const wordsAr = ["الكود.", "الإبداع.", "الذكاء الاصطناعي."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingTimeout;

    function runTypingEffect() {
        const target = document.querySelector('.typewriter-text');
        if (!target) return;

        const currentWords = (html.lang === "ar" || body.dir === "rtl") ? wordsAr : wordsEn;
        const currentWord = currentWords[wordIndex];

        if (isDeleting) {
            target.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            target.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 60 : 120;

        if (!isDeleting && charIndex === currentWord.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % currentWords.length;
            speed = 400;
        }

        typingTimeout = setTimeout(runTypingEffect, speed);
    }

    runTypingEffect();

    /* =========================================
       LANGUAGE TRANSLATIONS & DICTIONARY
       ========================================= */

    const translations = {
        en: {
            "nav.home": "Home",
            "nav.about": "About",
            "nav.skills": "Skills",
            "nav.projects": "Projects",
            "nav.experience": "Experience",
            "nav.contact": "Contact",

            "hero.title_prefix": "Building digital experiences with ",
            "hero.eyebrow": "SOFTWARE ENGINEER • FRONT-END • UI/UX • AI",
            "hero.text": "Computer Science student at Benha University, passionate about software engineering, front-end development, AI, and problem solving.",
            "hero.projects": "View Projects",
            "hero.contact": "Let's Connect",
            "hero.gpa": "/ 4.00 GPA",
            "hero.graduation": "Expected Graduation",
            "hero.open": "Open",
            "hero.opportunities": "to opportunities",

            "about.eyebrow": "ABOUT ME",
            "about.title": "A developer who enjoys turning ideas into real products.",
            "about.p1": "I'm Nesma Hesham, a Computer Science student at Benha University (AI Track) with a strong interest in software engineering, front-end development, artificial intelligence, and problem solving.",
            "about.p2": "I enjoy building practical applications, learning new technologies, and sharing what I learn through mentoring and technical communities.",
            "about.h1": "Build",
            "about.h1s": "Web & AI projects",
            "about.h2": "Learn",
            "about.h2s": "New tools & technologies",
            "about.h3": "Share",
            "about.h3s": "Mentoring & community",
            "about.available": "Currently learning & building",

            "skills.eyebrow": "TECH STACK",
            "skills.title": "Tools I use to bring ideas to life.",
            "skills.frontend": "Front-End Development",
            "skills.ai": "AI Tools & Frameworks",
            "skills.cs": "Computer Science",
            "skills.tools": "Tools & Platforms",

            "projects.eyebrow": "SELECTED WORK",
            "projects.title": "Featured Engineering Projects",
            "projects.subtitle": "A showcase of AI tools, web applications, and software solutions.",
            "projects.cat_ai": "AI & Data Science Applications",
            "projects.cat_web": "Web Development & Frontend Engineering",

            "project.p4.title": "React E-Commerce Storefront",
            "project.p4.desc": "An online store built with React 19 and Vite: sign-up and login with Firebase, user profiles in Firestore, and a cart that talks to a local JSON API. Shop, cart, wishlist and compare pages, with Tailwind CSS and MUI for the interface and lazy-loaded routes.",

            "project.p3.title": "Food Court Interactive Ordering Engine",
            "project.p3.desc": "A food ordering page built with HTML, CSS and jQuery: a product grid, a cart that keeps its items in localStorage and updates the total as you add products, and a carousel for the offers.",

            "project.girlyhotel.title": "GirlyHotel Luxury Page",
            "project.girlyhotel.desc": "A hotel landing page built with HTML and CSS: a large hero image, sections laid out by hand, and a layout that adapts on smaller screens.",

            "project.missfolio.title": "MissFolio — CV Builder Landing Page",
            "project.missfolio.desc": "A static landing page for a CV and portfolio builder, built as an IEEE BUB student branch team project: a hero, the steps to build a CV, templates, the team and testimonials, in HTML and CSS.",

            "project.cssproj.title": "Gaming Website — CSS Layout and Animation",
            "project.cssproj.desc": "A gaming-themed site built with HTML and CSS: sections for games, tournaments, players, products and live streams, with keyframe animations and CSS variables for the colours.",

            "project.insurance.title": "Insurance Company Landing Page",
            "project.insurance.desc": "A responsive landing page for an insurance company, built from a design during the DEPI track: hero, about, statistics counters, team, news, testimonials and contact sections, in HTML and CSS.",

            "project.depi12.title": "DEPI Day 12 — Portfolio and CV Pages",
            "project.depi12.desc": "Two pages written in HTML and CSS for the DEPI track: a personal portfolio page and a CV page, both with media queries so they hold up on smaller screens.",
            "project.lamma.title": "Lamma — Tech Events Platform for Egypt",
            "project.lamma.desc": "A platform for tech events in Egypt: find hackathons, workshops and meetups that match your interests, book a seat or join the waiting list, go with people from your area, and build a hackathon team. The interface was designed in Figma first, then built in React, with a Node and Express server, a SQLite database and optional Gemini for the AI features. Built with a team of six as our DEPI graduation project.",
            "project.churn.title": "Telco Customer Churn Analysis",
            "project.churn.desc": "An end-to-end look at why telecom customers leave, on the IBM Telco dataset (7,043 customers): data quality and cleaning, outliers, one-hot encoding, an 80/20 split with SMOTE, descriptive and inferential statistics, and PCA and UMAP side by side. Course project for Advanced Data Analytics.",
            "project.sarcasm.title": "Sarcasm Lens — Arabic Sarcasm Detection",
            "project.sarcasm.desc": "Arabic sarcasm detection on the ArSarcasm-v2 dataset: a BiLSTM with TF-IDF baseline and a fine-tuned MARBERTv2 model, with a Streamlit app for checking a single tweet. The fine-tuned model is published on Hugging Face.",

            "project.p1.title": "Student Performance Predictive Analytics",
            "project.p1.desc": "A machine learning project that predicts student performance two ways: pass or fail, and the final grade. Several models were compared and an SVM was picked for both, then served through a Streamlit app.",

            "project.nlp.title": "Text Summarization Platform",
            "project.nlp.desc": "A text summarizer in a Streamlit app: TF-IDF picks the most important sentences with NLTK and scikit-learn, and a BART model writes a shorter version of the text.",

            "project.garbage.title": "Garbage Classification Platform",
            "project.garbage.desc": "A waste classifier built with TensorFlow: a CNN trained from scratch and MobileNetV2 transfer learning, served in a Streamlit app that sorts a photo into one of seven categories.",

            "project.p2.title": "Dots and Boxes with a Minimax AI",
            "project.p2.desc": "A Dots and Boxes game in Python with Pygame: human against human, human against AI and AI against AI, with a Minimax player that uses alpha-beta pruning and three difficulty levels.",

            "project.astro.title": "AstroVita (Astro-Guard): Astronaut Health Dashboard",
            "project.astro.desc": "NASA Space Apps Challenge team project: an astronaut-health visualization with an interactive 3D anatomy dashboard built with Three.js. It uses clearly labeled demo data, not live NASA telemetry. Built with Malak Ahmed, HemMat Hamdy, Mohamed El-Safty and Mohanad Mostafa.",
            "project.metaverse.title": "The Metaverse in 2026: Web Presentation",
            "project.metaverse.desc": "An interactive presentation about the Metaverse, built as a web page for the Faculty of Computers & AI.",
            "project.cafe.title": "Sema Cafe Website",
            "project.cafe.desc": "A multi-page cafe website with login and sign-up pages, built with HTML, CSS, JavaScript and jQuery.",
            "project.emartadmin.title": "E-Commerce Admin Dashboard (PHP Backend)",
            "project.emartadmin.desc": "An e-commerce admin dashboard with a PHP backend that handles user login and sessions, built on the Purple Admin template and documented in a features file.",
            "project.hcai.title": "Inclusive Reading Assistant",
            "project.hcai.desc": "An AI reading assistant that helps university students understand complex English academic texts with three user-controlled features: Simplify, Summarize and Explain. Built with a FastAPI backend connected to Google Gemini, as a team project for an HCI course.",
            "project.intel.title": "Intel Image Classification (CNN & MobileNetV2)",
            "project.intel.desc": "Image classification on the Intel Image Classification dataset (six scene categories), comparing a custom CNN with MobileNetV2 transfer learning and using Grad-CAM to visualize what influences predictions.",
            "project.cv.title": "Computer Vision: Face Mask Detection & Image Processing",
            "project.cv.desc": "Computer vision work with a face mask object detection notebook, a trained model and a camera script, plus image processing experiments with input and output examples.",
            "project.opt.title": "Planning & Optimization Algorithms",
            "project.opt.desc": "Notebooks implementing Ant Colony Optimization, Artificial Bee Colony, Elephant Herding Optimization (EHO) and a Genetic Algorithm, with an EHO presentation and convergence plot.",
            "project.pyover.title": "Python Overview Notebooks",
            "project.pyover.desc": "A set of Jupyter notebooks covering Python fundamentals, data structures, OOP, exception handling, APIs, NumPy and Pandas.",
            "project.frog.title": "Frog Frenzy: 3D OpenGL Game",
            "project.frog.desc": "A 3D game in C++ and OpenGL with animation, keyboard and mouse controls, three camera modes, dynamic lighting, procedural textures and collision detection.",
            "project.relic.title": "AR Relic Hunter: The Secret Relic Room",
            "project.relic.desc": "An educational Augmented Reality game for Android where players explore and collect ancient Egyptian artifacts in their real surroundings. Built with Unity and the Vuforia Engine.",
            "project.linebot.title": "Line Follower & Obstacle Avoidance Robot",
            "project.linebot.desc": "An autonomous Arduino robot that follows a black line and avoids obstacles, scanning left and right to pick the clearest path. Uses manual PWM servo control without external servo libraries.",
            "project.market.title": "Supermarket Management System",
            "project.market.desc": "A desktop supermarket app in Python with a Tkinter interface and SQLite database: login and sign-up, product management, a shopping cart with live totals and invoice generation.",
            "project.tasks.title": "GDG, DEPI and IEEE Course Tasks",
            "project.tasks.desc": "Three repos that collect the small pages I built in GDG, DEPI and IEEE BUB sessions and bootcamps: 11 folders for GDG, 7 for DEPI and 6 for IEEE, merged by programme with their original commit history. Every folder has its own README, and each repo opens with a table of what it holds.",
            "projects.cat_more": "Games, Robotics & Desktop Systems",
            "common.live": "Live Demo ↗",
            "common.github": "GitHub Repo ↗",

            "experience.eyebrow": "EXPERIENCE",
            "experience.title": "Learning, building, and helping others grow.",
            "experience.role": "CODING INSTRUCTOR",
            "experience.desc": "Teaching Scratch, Python, HTML, CSS, JavaScript, MIT App Inventor, PictoBlox, LEGO Spike Essential/Prime, and introductory AI concepts.",
            "experience.subtitle": "Experiences, communities, mentoring and competitions that shaped my journey.",
            "experience.gdg": "Participating as a Front-End Mentor, helping learners understand web development concepts and sharing practical knowledge.",
            "experience.icpcCoach": "Participating as a coach in ICPC Benha Community and supporting students in problem solving and competitive programming.",
            "experience.icpcTitle": "ICPC Competition Journey",
            "experience.icpcText": "Participated in ICPC competitions three times, gaining valuable experience in teamwork, problem solving and competitive programming.",
            "experience.icpc1": "First participation",
            "experience.icpc2": "Second participation",
            "experience.icpc3": "Third participation — as a coach",
            "activities.title": "Leadership & Activities",

            "education.eyebrow": "EDUCATION",
            "education.title": "Benha University",
            "education.degree": "Faculty of Computers and Artificial Intelligence — AI Track",
            "education.graduation": "Expected Graduation: 2027",

            "training.eyebrow": "PROFESSIONAL TRAINING",
            "training.current": "(2026)",

            "contact.eyebrow": "GET IN TOUCH",
            "contact.title": "Have an idea, opportunity, or just want to say hello?",
            "contact.text": "I'm always interested in learning, collaborating, and building meaningful things.",

            "form.name": "Name",
            "form.email": "Email",
            "form.subject": "Subject",
            "form.message": "Message",
            "form.namePlaceholder": "Your name",
            "form.emailPlaceholder": "you@example.com",
            "form.subjectPlaceholder": "How can I help?",
            "form.messagePlaceholder": "Write your message...",
            "form.send": "Send Message ↗",

            "footer.rights": "All rights reserved.",
            "footer.back": "Back to top ↑",
            "nav.cv": "CV ↗",
            "hero.cv": "View My CV ↗",
            "hero.downloadCv": "Download CV ↓"
        },

        ar: {
            "nav.home": "الرئيسية",
            "nav.about": "عني",
            "nav.skills": "المهارات",
            "nav.projects": "المشاريع",
            "nav.experience": "الخبرة",
            "nav.contact": "تواصل معي",
            "nav.cv": "السيرة الذاتية ↗",
            "hero.cv": "عرض الـCV ↗",
            "hero.downloadCv": "تحميل الـCV ↓",
            "hero.eyebrow": "هندسة برمجيات • Front-End • UI/UX • ذكاء اصطناعي",
            "hero.text": "طالبة علوم حاسب في جامعة بنها، شغوفة بهندسة البرمجيات وتطوير الواجهات والذكاء الاصطناعي وحل المشكلات.",
            "hero.projects": "شوفي مشاريعي",
            "hero.contact": "تواصلي معي",
            "hero.gpa": " / 4.00 المعدل",
            "hero.graduation": "التخرج المتوقع",
            "hero.open": "متاحة",
            "hero.opportunities": "للفرص الجديدة",
            "hero.title_prefix": "ببني تجارب رقمية بـ ",

            "about.eyebrow": "عني",
            "about.title": "مُطورة بحب أحوّل الأفكار لمنتجات حقيقية.",
            "about.p1": "أنا نسمة هشام، طالبة علوم حاسب في جامعة بنها، مسار الذكاء الاصطناعي، وعندي اهتمام كبير بهندسة البرمجيات وتطوير الواجهات والذكاء الاصطناعي وحل المشكلات.",
            "about.p2": "بحب أبني تطبيقات عملية، أتعلم تقنيات جديدة، وأشارك اللي بتعلمه من خلال الـMentoring والمجتمعات التقنية.",
            "about.h1": "أبني",
            "about.h1s": "مشاريع Web وAI",
            "about.h2": "أتعلم",
            "about.h2s": "أدوات وتقنيات جديدة",
            "about.h3": "أشارك",
            "about.h3s": "التعلم والـMentoring",
            "about.available": "حاليًا بتعلم وببني مشاريع",

            "skills.eyebrow": "التقنيات",
            "skills.title": "أدوات بستخدمها عشان أحوّل الأفكار لحاجات حقيقية.",
            "skills.frontend": "تطوير الـFront-End",
            "skills.ai": "أدوات ومكتبات الذكاء الاصطناعي",
            "skills.cs": "أساسيات علوم الحاسب",
            "skills.tools": "الأدوات والمنصات",

            "projects.eyebrow": "أعمال مختارة",
            "projects.title": "مشاريع هندسية بارزة",
            "projects.subtitle": "استعراض لأدوات الذكاء الاصطناعي، تطبيقات الويب، والحلول البرمجية.",
            "projects.cat_ai": "تطبيقات الذكاء الاصطناعي وعلوم البيانات",
            "projects.cat_web": "تطوير الويب وهندسة الواجهات (Front-End)",

            "project.p4.title": "متجر إلكتروني بـ React",
            "project.p4.desc": "متجر إلكتروني بـ React 19 وVite: تسجيل حساب ودخول بـ Firebase، وبروفايلات المستخدمين في Firestore، وسلة بتتكلم مع JSON API محلي. صفحات للمتجر والسلة والمفضلة والمقارنة، مع Tailwind CSS وMUI للواجهة ومسارات lazy-loaded.",

            "project.p3.title": "مُحرك طلب الطعام التفاعلي (Food Court)",
            "project.p3.desc": "صفحة طلب طعام بـ HTML وCSS وjQuery: شبكة منتجات، وسلة بتحفظ عناصرها في localStorage وبتحدّث الإجمالي مع كل إضافة، وسلايدر للعروض.",

            "project.girlyhotel.title": "صفحة GirlyHotel الفندقية",
            "project.girlyhotel.desc": "صفحة هبوط لفندق بـ HTML وCSS: صورة رئيسية كبيرة وأقسام متنسقة، وتخطيط بيتبدل على الشاشات الصغيرة.",

            "project.missfolio.title": "MissFolio — صفحة هبوط لمنشئ سير ذاتية",
            "project.missfolio.desc": "صفحة هبوط ثابتة لمنشئ سير ذاتية وبورتفوليو، كمشروع فريق في IEEE BUB: مقدمة، وخطوات إنشاء الـCV، والقوالب، والفريق، وآراء المستخدمين، بـ HTML وCSS.",

            "project.cssproj.title": "موقع ألعاب — تخطيط وأنيميشن بـ CSS",
            "project.cssproj.desc": "موقع بثيم الألعاب بـ HTML وCSS: أقسام للألعاب والبطولات واللاعبين والمنتجات والبث، مع أنيميشن بـ keyframes ومتغيرات CSS للألوان.",

            "project.insurance.title": "صفحة هبوط لشركة تأمين",
            "project.insurance.desc": "صفحة هبوط متجاوبة لشركة تأمين، اتبنت من تصميم جاهز في مسار DEPI: هيرو، وعن الشركة، وعدّادات أرقام، والفريق، والأخبار، وآراء العملاء، وقسم تواصل، بـ HTML وCSS.",

            "project.depi12.title": "تاسك اليوم 12 في DEPI — بورتفوليو وصفحة CV",
            "project.depi12.desc": "صفحتين بـ HTML وCSS لتاسك في مسار DEPI: صفحة بورتفوليو شخصية وصفحة CV، والاتنين فيهم media queries عشان يظبطوا على الشاشات الصغيرة.",
            "project.lamma.title": "لمّة — منصة الفعاليات التقنية في مصر",
            "project.lamma.desc": "منصة للفعاليات التقنية في مصر: هاكاثونات وورش ولقاءات على مقاس اهتماماتك، تحجز مكان أو تنضم لقائمة الانتظار، تروح مع ناس من منطقتك، وتكوّن فريق هاكاثون. الواجهة اتصممت في Figma الأول وبعدها اتبنت بـ React، مع سيرفر Node وExpress وقاعدة بيانات SQLite وGemini اختياري للمميزات الذكية. مشروع تخرج DEPI لفريق من ستة أفراد.",
            "project.churn.title": "تحليل تسرّب عملاء الاتصالات",
            "project.churn.desc": "تحليل متكامل لأسباب ترك عملاء شركات الاتصالات، على بيانات IBM Telco (٧٠٤٣ عميل): جودة البيانات وتنظيفها، القيم الشاذة، الترميز، تقسيم ٨٠/٢٠ مع SMOTE، إحصاء وصفي واستدلالي، وPCA وUMAP جنب لجنب. مشروع مادة Advanced Data Analytics.",
            "project.sarcasm.title": "ساركازم لينس — كشف السخرية في العربية",
            "project.sarcasm.desc": "كشف السخرية في النصوص العربية على بيانات ArSarcasm-v2: نموذج BiLSTM مع TF-IDF كنموذج أساسي، وMARBERTv2 بعد ضبطه، مع تطبيق Streamlit لفحص تغريدة واحدة. النموذج منشور على Hugging Face.",

            "project.p1.title": "منظومة التنبؤ بأداء الطلاب والتحليل التنبؤي",
            "project.p1.desc": "مشروع تعلم آلي بيتنبأ بأداء الطلاب بطريقتين: نجاح أو رسوب، والدرجة النهائية. اتقارنت كذا موديل واتختار SVM للاتنين، وبعدها اتعرض في تطبيق Streamlit.",

            "project.nlp.title": "منصة تلخيص النصوص الذكية",
            "project.nlp.desc": "ملخّص نصوص في تطبيق Streamlit: TF-IDF بيختار أهم الجمل بـ NLTK وscikit-learn، وموديل BART بيكتب نسخة أقصر من النص.",

            "project.garbage.title": "منصة تصنيف النفايات الذكية",
            "project.garbage.desc": "مصنّف مخلفات بـ TensorFlow: CNN متدرب من الأول وMobileNetV2 بـ Transfer Learning، معروض في تطبيق Streamlit بيصنّف الصورة لواحدة من سبع فئات.",

            "project.p2.title": "Dots and Boxes بذكاء Minimax",
            "project.p2.desc": "لعبة Dots and Boxes بـ Python وPygame: لاعب ضد لاعب، ولاعب ضد الكمبيوتر، وكمبيوتر ضد كمبيوتر، بلاعب Minimax مع alpha-beta pruning وثلاث مستويات صعوبة.",

            "project.astro.title": "AstroVita (Astro-Guard): لوحة صحة رواد الفضاء",
            "project.astro.desc": "مشروع فريق في NASA Space Apps Challenge: عرض تفاعلي لصحة رواد الفضاء بنموذج تشريح ثلاثي الأبعاد مبني بـ Three.js. بيستخدم بيانات تجريبية واضحة مش بيانات حية من NASA. اتعمل مع Malak Ahmed وHemMat Hamdy وMohamed El-Safty وMohanad Mostafa.",
            "project.metaverse.title": "الميتافيرس في 2026: عرض تقديمي على الويب",
            "project.metaverse.desc": "عرض تقديمي تفاعلي عن الميتافيرس متعمل كصفحة ويب لكلية الحاسبات والذكاء الاصطناعي.",
            "project.cafe.title": "موقع كافيه Sema",
            "project.cafe.desc": "موقع كافيه متعدد الصفحات فيه صفحات تسجيل دخول وإنشاء حساب، مبني بـ HTML وCSS وJavaScript وjQuery.",
            "project.emartadmin.title": "لوحة تحكم لمتجر إلكتروني (PHP Backend)",
            "project.emartadmin.desc": "لوحة تحكم لمتجر إلكتروني بباك اند PHP بيتعامل مع تسجيل الدخول والجلسات، مبنية على قالب Purple Admin وموثقة في ملف مميزات.",
            "project.hcai.title": "Inclusive Reading Assistant: مساعد قراءة شامل",
            "project.hcai.desc": "مساعد قراءة بالذكاء الاصطناعي بيساعد طلبة الجامعة يفهموا النصوص الأكاديمية الإنجليزية المعقدة بثلاث ميزات يتحكم فيها المستخدم: تبسيط وتلخيص وشرح. مبني بـ FastAPI متوصل بـ Google Gemini، كمشروع فريق في كورس HCI.",
            "project.intel.title": "تصنيف صور Intel (CNN و MobileNetV2)",
            "project.intel.desc": "تصنيف صور على داتاسيت Intel Image Classification (ست فئات مشاهد)، بمقارنة بين CNN مخصص وTransfer Learning بـ MobileNetV2 واستخدام Grad-CAM لتوضيح اللي بيأثر على التوقعات.",
            "project.cv.title": "رؤية حاسوبية: كشف الكمامات ومعالجة الصور",
            "project.cv.desc": "أعمال رؤية حاسوبية فيها نوتبوك لكشف الكمامات (Object Detection) مع موديل متدرب وسكريبت كاميرا، بالإضافة لتجارب معالجة صور بأمثلة مدخلات ومخرجات.",
            "project.opt.title": "خوارزميات التخطيط والتحسين",
            "project.opt.desc": "نوتبوكس بتطبق Ant Colony Optimization وArtificial Bee Colony وElephant Herding Optimization (EHO) وGenetic Algorithm، مع عرض تقديمي لـ EHO ورسم للتقارب.",
            "project.pyover.title": "نوتبوكس نظرة عامة على Python",
            "project.pyover.desc": "مجموعة Jupyter notebooks بتغطي أساسيات Python وهياكل البيانات وOOP ومعالجة الاستثناءات وAPIs وNumPy وPandas.",
            "project.frog.title": "Frog Frenzy: لعبة ثلاثية الأبعاد بـ OpenGL",
            "project.frog.desc": "لعبة 3D بـ C++ وOpenGL فيها أنيميشن وتحكم بالكيبورد والماوس وثلاثة أوضاع كاميرا وإضاءة ديناميكية وتكستشرز وكشف تصادم.",
            "project.relic.title": "AR Relic Hunter: غرفة الآثار السرية",
            "project.relic.desc": "لعبة واقع معزز تعليمية على أندرويد بيستكشف فيها اللاعب ويجمع آثار مصرية قديمة في محيطه الحقيقي. مبنية بـ Unity وVuforia Engine.",
            "project.linebot.title": "روبوت تتبع الخط وتجنب العوائق",
            "project.linebot.desc": "روبوت Arduino ذاتي بيتبع خط أسود وبيتجنب العوائق، وبيعمل مسح يمين وشمال عشان يختار الطريق الأوضح. بيستخدم تحكم PWM يدوي في السيرفو من غير مكتبات سيرفو خارجية.",
            "project.market.title": "نظام إدارة سوبر ماركت",
            "project.market.desc": "تطبيق سوبر ماركت ديسكتوب بـ Python وواجهة Tkinter وقاعدة بيانات SQLite: تسجيل دخول وإنشاء حساب وإدارة منتجات وسلة مشتريات بإجمالي لحظي وإنشاء فواتير.",
            "project.tasks.title": "تاسكات GDG وDEPI وIEEE",
            "project.tasks.desc": "ثلاث ريبوهات بتجمع الصفحات الصغيرة اللي عملتها في سيشنات وبوتكامبات GDG وDEPI وIEEE BUB: 11 فولدر لـ GDG و7 لـ DEPI و6 لـ IEEE، متجمعة حسب البرنامج مع تاريخ الكوميتس الأصلي. كل فولدر فيه README صغير وكل ريبو بيبدأ بجدول بكل اللي جواه.",
            "projects.cat_more": "ألعاب وروبوتات وأنظمة ديسكتوب",
            "common.live": "المشروع Live ↗",
            "common.github": "GitHub Repo ↗",

            "experience.eyebrow": "الخبرة",
            "experience.title": "بتعلم وببني مشاريع وبساعد غيري يتعلم.",
            "experience.role": "CODING INSTRUCTOR",
            "experience.desc": "بدرّس Scratch وPython وHTML وCSS وJavaScript وMIT App Inventor وPictoBlox وLEGO Spike Essential/Prime، بالإضافة لمفاهيم أدوات الذكاء الاصطناعي للمبتدئين.",
            "experience.subtitle": "تجارب ومجتمعات وMentoring ومسابقات كان ليها دور كبير في رحلتي.",
            "experience.gdg": "شاركت كـ Front-End Mentor في GDG، وساعدت المتعلمين في فهم مفاهيم تطوير الويب ومشاركة الخبرات العملية.",
            "experience.icpcCoach": "شاركت كـ Coach في ICPC Benha Community، وساعدت الطلاب في الـProblem Solving والـCompetitive Programming.",
            "experience.icpcTitle": "رحلتي في مسابقات ICPC",
            "experience.icpcText": "شاركت في مسابقات ICPC ثلاث مرات، واكتسبت خبرة كبيرة في الـTeamwork والـProblem Solving والـCompetitive Programming.",
            "experience.icpc1": "المشاركة الأولى",
            "experience.icpc2": "المشاركة الثانية",
            "experience.icpc3": "المشاركة الثالثة كـ coach",
            "activities.title": "القيادة والأنشطة",

            "education.eyebrow": "التعليم",
            "education.title": "جامعة بنها",
            "education.degree": "كلية الحاسبات والذكاء الاصطناعي — مسار الذكاء الاصطناعي",
            "education.graduation": "التخرج المتوقع: 2027",

            "training.eyebrow": "التدريب المهني",
            "training.current": "(2026)",

            "contact.eyebrow": "تواصلي معي",
            "contact.title": "عندك فكرة، فرصة، أو حتى حابة تقولي Hello؟",
            "contact.text": "دايمًا مهتمة بالتعلم والتعاون وبناء حاجات مفيدة ومؤثرة.",

            "form.name": "الاسم",
            "form.email": "الإيميل",
            "form.subject": "الموضوع",
            "form.message": "الرسالة",
            "form.namePlaceholder": "اكتبي اسمك",
            "form.emailPlaceholder": "you@example.com",
            "form.subjectPlaceholder": "إزاي أقدر أساعدك؟",
            "form.messagePlaceholder": "اكتبي رسالتك...",
            "form.send": "إرسال الرسالة ↗",

            "footer.rights": "جميع الحقوق محفوظة.",
            "footer.back": "العودة للأعلى ↑"
        }
    };

    /* =========================================
       APPLY LANGUAGE & SWITCHING
       ========================================= */

    let currentLanguage = localStorage.getItem("portfolio-language") || "en";

    function applyLanguage(language) {
        const dictionary = translations[language];
        if (!dictionary) return;

        currentLanguage = language;

        html.lang = language;
        html.dir = language === "ar" ? "rtl" : "ltr";
        body.lang = language;
        body.dir = language === "ar" ? "rtl" : "ltr";

        const titlePrefix = document.querySelector('.hero-title-prefix');
        if (titlePrefix && dictionary["hero.title_prefix"]) {
            titlePrefix.textContent = dictionary["hero.title_prefix"];
        }

        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            const key = element.getAttribute("data-i18n");
            if (dictionary[key]) {
                element.textContent = dictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
            const key = element.getAttribute("data-i18n-placeholder");
            if (dictionary[key]) {
                element.placeholder = dictionary[key];
            }
        });

        if (languageToggle) {
            languageToggle.textContent = language === "en" ? "عربي" : "EN";
        }

        localStorage.setItem("portfolio-language", language);
    }
    applyLanguage(currentLanguage);

    if (languageToggle) {
        languageToggle.addEventListener("click", function () {
            const newLanguage = currentLanguage === "en" ? "ar" : "en";
            applyLanguage(newLanguage);

            clearTimeout(typingTimeout);
            wordIndex = 0;
            charIndex = 0;
            isDeleting = false;
            runTypingEffect();
        });
    }

    /* =========================================
       MOBILE MENU
       ========================================= */

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "×" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }

    /* =========================================
       HEADER SCROLL EFFECT
       ========================================= */

    function updateHeader() {
        if (!header) return;
        header.classList.toggle("scrolled", window.scrollY > 20);
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    /* =========================================
       SCROLL REVEAL ANIMATIONS
       ========================================= */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }

    /* =========================================
       FOOTER YEAR & BACK TO TOP
       ========================================= */

    const year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const backToTop = document.querySelector('a[href="#top"]');
    if (backToTop) {
        backToTop.addEventListener("click", function (e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
