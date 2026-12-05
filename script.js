(function () {
    "use strict";

    var EMAIL = "khabibman144@gmail.com";

    /* ---------- Translations ---------- */
    var I18N = {
        uz: {
            "skip": "Asosiy qismga o'tish",
            "nav.about": "Men haqimda", "nav.publications": "Maqolalar", "nav.projects": "Loyihalar",
            "nav.skills": "Ko'nikmalar", "nav.contact": "Aloqa",
            "hero.eyebrow": "Huquq va texnologiya",
            "hero.role": "Huquqshunoslik talabasi · IDP IELTS maslahatchisi · Veb-dasturchi",
            "hero.lead": "Ta'limim bo'yicha bo'lajak huquqshunos, kasbim bo'yicha IELTS maslahatchisi, qiziqishim bo'yicha veb-dasturchi. IDP IELTS Farg'ona ofisida odamlarga xorijdagi maqsadlariga erishishda yordam beraman — va huquq raqamli dunyoni qanday shakllantirishini o'rganaman.",
            "hero.cta1": "IELTS bo'yicha savol? So'rang", "hero.cta2": "Men haqimda batafsil",
            "hero.work": "IDP IELTS · Farg'ona ofisi",
            "badge.office": "Farg'ona ofisi", "badge.law": "Huquq va texnologiya", "badge.research": "Tadqiqotchi",
            "hero.location": "Andijon, O'zbekiston", "hero.focus": "Konstitutsiyaviy huquq · Raqamli huquqlar",
            "about.eyebrow": "Men haqimda", "about.title": "Men kimman",
            "about.lead": "Huquq, tillar va kod — odamlarga eshik ochish uchun foydalanadigan uchta qurolim.",
            "about.p1": "Men darsliklar bilan cheklanib qolmaydigan huquqshunoslik talabasiman. Qonunlar real hayotda qanday ishlashini tadqiq qilaman — O'zbekistonda jismoniy shaxslar bankrotligi haqidagi maqolam shuning natijasi. Ayniqsa konstitutsiyaviy huquq va raqamli huquqlar meni qiziqtiradi.",
            "about.p2": "Kasbiy faoliyatim — IDP IELTS Farg'ona ofisida ishlayman. Har kuni nomzodlarga kerakli barcha masalalarda yordam beraman: to'g'ri imtihonni tanlash, ro'yxatdan o'tish, imtihon kuni qoidalari, natijalar va keyingi qadamlar. IELTS bo'yicha savolingiz bo'lsa — menga murojaat qiling.",
            "about.p3": "Bo'sh vaqtimda veb-ilovalar yarataman — ob-havo xizmatidan Qur'on o'qish ilovasigacha. Dasturlash huquq kabi ko'nikmani o'tkirlaydi: murakkab muammoni aniq va mantiqiy qadamlarga ajratish.",
            "about.f0t": "Ish joyi", "about.f0d": "IDP IELTS — Farg'ona ofisi",
            "about.f1t": "Ta'lim", "about.f1d": "Huquqshunoslik talabasi",
            "about.f2t": "Tadqiqot yo'nalishlari", "about.f2d": "Konstitutsiyaviy huquq, raqamli huquqlar, bankrotlik huquqi",
            "about.f3t": "Texnologiyalar",
            "about.f4t": "Tillar", "about.f4d": "O'zbek, rus, ingliz",
            "pub.eyebrow": "Tadqiqot", "pub.title": "Ilmiy maqolalar",
            "pub.1.title": "O'zbekiston Respublikasida jismoniy shaxslar bankrotligini huquqiy tartibga solish",
            "pub.type": "Ilmiy maqola", "pub.read": "Maqolani o'qish",
            "proj.eyebrow": "Dasturlash", "proj.title": "Loyihalar",
            "proj.1.title": "Ob-havo ilovasi", "proj.1.desc": "Istalgan shahar yoki davlatni qidirib, joriy ob-havoni ko'ring.",
            "proj.2.title": "Qur'on ilovasi", "proj.2.desc": "Qur'onni suralar bo'yicha o'qish uchun sodda va qulay veb-ilova.",
            "proj.3.title": "Elektron kutubxona qidiruvi", "proj.3.desc": "O'quv loyihasi: onlayn kitoblar katalogi uchun qidiruv interfeysi.",
            "proj.open": "Demoni ochish",
            "skills.eyebrow": "Ko'nikmalar", "skills.title": "Nimalar qila olaman",
            "skills.legal": "Huquqiy", "skills.tech": "Texnik", "skills.soft": "Shaxsiy",
            "skills.l1": "Huquqiy tadqiqot", "skills.l2": "Ilmiy yozuv", "skills.l3": "Qonunchilikni tahlil qilish",
            "skills.l4": "Konstitutsiyaviy huquq", "skills.l5": "Raqamli huquqlar",
            "skills.t1": "Moslashuvchan dizayn", "skills.t2": "API bilan ishlash",
            "skills.s1": "Tanqidiy fikrlash", "skills.s2": "Muammolarni hal qilish", "skills.s3": "Muloqot", "skills.s4": "Ko'p tilli jamoada ishlash",
            "contact.eyebrow": "Aloqa", "contact.title": "Bog'laning",
            "contact.lead": "IELTS bo'yicha savollar, amaliyot, ilmiy hamkorlik yoki veb-loyiha — qo'ng'iroq qiling yoki yozing, albatta javob beraman.",
            "ielts.title": "IELTS bo'yicha har qanday savol — yordam beraman",
            "ielts.sub": "Birinchi savolingizdan yakuniy ballgacha: IELTS yo'lining har bir bosqichida yo'l ko'rsataman.",
            "ielts.1.t": "Imtihonni tanlash", "ielts.1.d": "Academic yoki General Training, kompyuterda yoki qog'ozda — maqsadingizga qaysi biri mos.",
            "ielts.2.t": "Ro'yxatdan o'tish", "ielts.2.d": "Imtihon sanalari, joy band qilish, hujjatlar va to'lov — stress va xatolarsiz.",
            "ielts.3.t": "Imtihon kuni", "ielts.3.d": "Nima olib kelish kerak, kun qanday o'tadi, har bir bo'lim qoidalari.",
            "ielts.4.t": "Natijalar va keyingi qadamlar", "ielts.4.d": "Ballingizni tushunish, natijani universitetlarga yuborish va qayta tekshirish imkoniyatlari.",
            "ielts.cta": "Hozir savolingiz bormi? Qo'ng'iroq qiling yoki yozing — javob beraman.",
            "form.name": "Ism", "form.email": "Email", "form.subject": "Mavzu", "form.message": "Xabar", "form.send": "Xabar yuborish",
            "form.invalid": "Iltimos, barcha maydonlarni to'g'ri to'ldiring.",
            "form.opened": "Pochta dasturi ochildi — xabarni yuborishni tasdiqlang."
        },
        ru: {
            "skip": "Перейти к содержанию",
            "nav.about": "Обо мне", "nav.publications": "Публикации", "nav.projects": "Проекты",
            "nav.skills": "Навыки", "nav.contact": "Контакты",
            "hero.eyebrow": "Право и технологии",
            "hero.role": "Студент-юрист · Консультант IDP IELTS · Веб-разработчик",
            "hero.lead": "Будущий юрист по образованию, консультант IELTS по профессии и веб-разработчик по призванию. В офисе IDP IELTS в Фергане помогаю людям добиваться целей за рубежом — и изучаю, как право формирует цифровой мир.",
            "hero.cta1": "Вопрос по IELTS? Спросите меня", "hero.cta2": "Подробнее обо мне",
            "hero.work": "IDP IELTS · офис в Фергане",
            "badge.office": "Офис в Фергане", "badge.law": "Право и технологии", "badge.research": "Исследователь",
            "hero.location": "Андижан, Узбекистан", "hero.focus": "Конституционное право · Цифровые права",
            "about.eyebrow": "Обо мне", "about.title": "Кто я",
            "about.lead": "Право, языки и код — три инструмента, которыми я открываю людям двери.",
            "about.p1": "Я студент-юрист, который не ограничивается учебниками. Исследую, как законы работают в реальной жизни — моя статья о банкротстве физических лиц в Узбекистане тому пример. Особенно меня притягивают конституционное право и цифровые права.",
            "about.p2": "Профессионально я работаю в офисе IDP IELTS в Фергане. Каждый день помогаю кандидатам во всём, что им нужно: выбор формата экзамена, регистрация, правила дня экзамена, результаты и дальнейшие шаги. Есть вопрос по IELTS — обращайтесь ко мне.",
            "about.p3": "В свободное время создаю веб-приложения — от сервиса погоды до приложения для чтения Корана. Программирование развивает тот же навык, что и право: раскладывать сложную задачу на ясные логичные шаги.",
            "about.f0t": "Работа", "about.f0d": "IDP IELTS — офис в Фергане",
            "about.f1t": "Образование", "about.f1d": "Студент юридического факультета",
            "about.f2t": "Направления исследований", "about.f2d": "Конституционное право, цифровые права, банкротство",
            "about.f3t": "Технологии",
            "about.f4t": "Языки", "about.f4d": "Узбекский, русский, английский",
            "pub.eyebrow": "Исследования", "pub.title": "Публикации",
            "pub.1.title": "Правовое регулирование банкротства физических лиц в Республике Узбекистан",
            "pub.type": "Научная статья", "pub.read": "Читать статью",
            "proj.eyebrow": "Разработка", "proj.title": "Проекты",
            "proj.1.title": "Приложение погоды", "proj.1.desc": "Поиск любого города или страны и текущая погода в нём.",
            "proj.2.title": "Приложение «Коран»", "proj.2.desc": "Простое веб-приложение для чтения Корана по сурам.",
            "proj.3.title": "Поиск по электронной библиотеке", "proj.3.desc": "Учебный проект: интерфейс поиска по онлайн-каталогу книг.",
            "proj.open": "Открыть демо",
            "skills.eyebrow": "Навыки", "skills.title": "Что я умею",
            "skills.legal": "Юридические", "skills.tech": "Технические", "skills.soft": "Личные",
            "skills.l1": "Правовые исследования", "skills.l2": "Академическое письмо", "skills.l3": "Анализ законодательства",
            "skills.l4": "Конституционное право", "skills.l5": "Цифровые права",
            "skills.t1": "Адаптивная вёрстка", "skills.t2": "Работа с API",
            "skills.s1": "Критическое мышление", "skills.s2": "Решение задач", "skills.s3": "Коммуникация", "skills.s4": "Работа в многоязычной команде",
            "contact.eyebrow": "Контакты", "contact.title": "Давайте пообщаемся",
            "contact.lead": "Вопросы по IELTS, стажировки, научное сотрудничество или веб-проект — звоните или пишите, обязательно отвечу.",
            "ielts.title": "Любой вопрос по IELTS — помогу",
            "ielts.sub": "От первого вопроса до итогового балла: проведу вас через каждый этап IELTS.",
            "ielts.1.t": "Выбор экзамена", "ielts.1.d": "Academic или General Training, на компьютере или на бумаге — что подходит под вашу цель.",
            "ielts.2.t": "Регистрация", "ielts.2.d": "Даты экзаменов, бронирование, документы и оплата — без стресса и ошибок.",
            "ielts.3.t": "День экзамена", "ielts.3.d": "Что взять с собой, как проходит день, правила каждой части экзамена.",
            "ielts.4.t": "Результаты и дальше", "ielts.4.d": "Как понять свой балл, отправить результаты в вузы и подать на перепроверку.",
            "ielts.cta": "Есть вопрос прямо сейчас? Звоните или пишите — отвечу.",
            "form.name": "Имя", "form.email": "Email", "form.subject": "Тема", "form.message": "Сообщение", "form.send": "Отправить",
            "form.invalid": "Пожалуйста, корректно заполните все поля.",
            "form.opened": "Открылась почтовая программа — подтвердите отправку письма."
        },
        en: {
            "form.invalid": "Please fill in all fields correctly.",
            "form.opened": "Your mail app has opened — confirm sending the message there."
        }
    };

    /* Remember the original English text so we can switch back. */
    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (!(key in I18N.en)) I18N.en[key] = el.textContent.trim();
    });

    var lang = "en";
    function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || ""; }

    function setLang(next) {
        if (!I18N[next]) next = "en";
        lang = next;
        nodes.forEach(function (el) {
            var v = t(el.getAttribute("data-i18n"));
            if (v) el.textContent = v;
        });
        document.documentElement.lang = next;
        document.querySelectorAll(".lang button").forEach(function (b) {
            b.setAttribute("aria-pressed", String(b.dataset.lang === next));
        });
        try { localStorage.setItem("lang", next); } catch (e) {}
    }

    document.querySelectorAll(".lang button").forEach(function (b) {
        b.addEventListener("click", function () { setLang(b.dataset.lang); });
    });

    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    if (!saved) {
        var nav = (navigator.language || "en").slice(0, 2);
        saved = nav === "ru" || nav === "uz" ? nav : "en";
    }
    setLang(saved);

    /* ---------- Typing roles ---------- */
    var ROLES = {
        en: ["Law student", "IELTS consultant at IDP", "Legal researcher", "Web developer"],
        uz: ["Huquqshunoslik talabasi", "IDP IELTS maslahatchisi", "Huquqiy tadqiqotchi", "Veb-dasturchi"],
        ru: ["Студент-юрист", "Консультант IDP IELTS", "Правовой исследователь", "Веб-разработчик"]
    };
    var typedEl = document.getElementById("typed");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var roleI = 0, charI = 0, deleting = false, typeTimer = null;
    function typeTick() {
        var list = ROLES[lang] || ROLES.en;
        var word = list[roleI % list.length];
        if (reduceMotion) { typedEl.textContent = list.join(" · "); return; }
        charI += deleting ? -1 : 1;
        typedEl.textContent = word.slice(0, charI);
        var delay = deleting ? 40 : 85;
        if (!deleting && charI === word.length) { deleting = true; delay = 1800; }
        else if (deleting && charI === 0) { deleting = false; roleI++; delay = 350; }
        typeTimer = setTimeout(typeTick, delay);
    }
    function restartTyping() {
        clearTimeout(typeTimer); roleI = 0; charI = 0; deleting = false; typeTick();
    }
    document.querySelectorAll(".lang button").forEach(function (b) {
        b.addEventListener("click", restartTyping);
    });
    restartTyping();

    /* ---------- Scroll progress ---------- */
    var bar = document.getElementById("progress");
    function onProgress() {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = "scaleX(" + (h > 0 ? window.scrollY / h : 0) + ")";
    }
    window.addEventListener("scroll", onProgress, { passive: true });
    onProgress();

    /* ---------- Photo tilt (mouse only) ---------- */
    var photo = document.getElementById("heroPhoto");
    var frame = photo && photo.querySelector(".photo-frame");
    if (frame && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
        photo.addEventListener("mousemove", function (e) {
            var r = photo.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width - .5;
            var y = (e.clientY - r.top) / r.height - .5;
            frame.style.transform = "rotateY(" + (x * 12) + "deg) rotateX(" + (-y * 12) + "deg)";
        });
        photo.addEventListener("mouseleave", function () { frame.style.transform = ""; });
    }

    /* ---------- Navbar ---------- */
    var navbar = document.getElementById("navbar");
    var menu = document.getElementById("menu");
    var toggle = document.getElementById("menuToggle");

    function onScroll() { navbar.classList.toggle("scrolled", window.scrollY > 20); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    function closeMenu() {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.querySelector("i").className = "fa-solid fa-bars";
    }
    toggle.addEventListener("click", function () {
        var open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

    /* Highlight the menu item of the section in view. */
    if ("IntersectionObserver" in window) {
        var links = {};
        menu.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting && links[en.target.id]) {
                    Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
                    links[en.target.id].classList.add("active");
                }
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });

        /* Reveal on scroll */
        var targets = document.querySelectorAll(".section-head, .about-grid, .pub, .card, .ielts-card, .ielts-cta, .skill-group, .contact-grid");
        [".card", ".ielts-card", ".skill-group"].forEach(function (sel) {
            document.querySelectorAll(sel).forEach(function (el, i) { if (i % 4) el.classList.add("d" + (i % 4)); });
        });
        var rev = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    var el = en.target;
                    el.classList.add("visible"); rev.unobserve(el);
                    setTimeout(function () { el.classList.remove("d1", "d2", "d3"); }, 1000);
                }
            });
        }, { threshold: 0.12 });
        targets.forEach(function (el) { el.classList.add("reveal"); rev.observe(el); });
    }

    /* ---------- Contact form ----------
       Without a backend the form opens the visitor's mail app with the
       message filled in. To receive messages directly, set FORM_ENDPOINT
       to a Formspree / Web3Forms URL. */
    var FORM_ENDPOINT = "";
    var form = document.getElementById("contactForm");
    var status = document.getElementById("formStatus");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;
        Array.prototype.forEach.call(form.elements, function (el) {
            if (!el.name) return;
            var bad = !el.checkValidity() || !el.value.trim();
            el.classList.toggle("invalid", bad);
            if (bad) ok = false;
        });
        status.classList.remove("error");
        if (!ok) { status.textContent = t("form.invalid"); status.classList.add("error"); return; }

        var d = new FormData(form);
        if (FORM_ENDPOINT) {
            fetch(FORM_ENDPOINT, { method: "POST", body: d, headers: { Accept: "application/json" } })
                .then(function (r) {
                    if (!r.ok) throw new Error();
                    status.textContent = "✓"; form.reset();
                })
                .catch(function () { status.textContent = t("form.invalid"); status.classList.add("error"); });
            return;
        }
        var body = d.get("message") + "\n\n— " + d.get("name") + " (" + d.get("email") + ")";
        window.location.href = "mailto:" + EMAIL +
            "?subject=" + encodeURIComponent(d.get("subject")) +
            "&body=" + encodeURIComponent(body);
        status.textContent = t("form.opened");
    });

    document.getElementById("year").textContent = new Date().getFullYear();
})();
