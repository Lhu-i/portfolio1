// 1. القائمة الجانبية (للهاتف)
function op_cl_Menu() {
    document.getElementById("nav_links").classList.toggle("active");
}

// 2. تغيير شكل الهيدر عند النزول بالصفحة
window.onscroll = function() {
    let header = document.querySelector('header');
    if (this.scrollY >= 50) header.classList.add('active');
    else header.classList.remove('active');
}

// ==========================================
// التنفيذ عند اكتمال تحميل الصفحة
// ==========================================
document.addEventListener("DOMContentLoaded", function() {

    // 3. ميزة الوضع الليلي
    const btn = document.getElementById('dark-mode-toggle');
    if (btn) {
        btn.onclick = () => document.body.classList.toggle('dark-mode');
    }

    // 4. جلب البيانات الثابتة (الرئيسية والنبذة) من XML
    fetch("data.xml")
        .then(response => response.text())
        .then(data => {
            let parser = new DOMParser();
            let xml = parser.parseFromString(data, "text/xml");

            // --- قسم الرئيسية (Hero) ---
            let hero = xml.getElementsByTagName("hero")[0];
            let heroContainer = document.getElementById("xml-hero-container");
            if (hero && heroContainer) {
                heroContainer.innerHTML = `
                    <div class="div_text">
                        <h4>${hero.getElementsByTagName("subtitle")[0].textContent}</h4>
                        <h1><span>${hero.getElementsByTagName("title")[0].textContent}</span></h1>
                        <p>${hero.getElementsByTagName("description")[0].textContent}</p>
                        <div class="btns">
                            <a href="${hero.getElementsByTagName("hire_link")[0].textContent}" class="btn">Hire Me</a>
                            <a href="${hero.getElementsByTagName("resume_link")[0].textContent}" class="btn_no_Bg">Download Resume</a>
                        </div>
                    </div>
                    <div class="div_img">
                        <img class="person" src="${hero.getElementsByTagName("image")[0].textContent}" alt="Abdulelah">
                    </div>`;
            }

            // --- قسم النبذة (About) ---
            let about = xml.getElementsByTagName("about")[0];
            let aboutContainer = document.getElementById("xml-about-container");
            if (about && aboutContainer) {
                let bullets = about.getElementsByTagName("bullet");
                let bulletsHtml = "";
                for (let b of bullets) {
                    bulletsHtml += `<li><i class="fa-solid fa-check"></i> ${b.textContent}</li>`;
                }
                aboutContainer.innerHTML = `
                    <div class="div_text">
                        <h5>${about.getElementsByTagName("subtitle")[0].textContent}</h5>
                        <h2><span>${about.getElementsByTagName("title")[0].textContent}</span></h2>
                        <h4>${about.getElementsByTagName("headline")[0].textContent}</h4>
                        <p>${about.getElementsByTagName("description")[0].textContent}</p>
                        <ul>${bulletsHtml}</ul>
                        <a href="${about.getElementsByTagName("cv_link")[0].textContent}" class="btn" download>Download CV</a>
                    </div>
                    <div class="div_img">
                        <img src="${about.getElementsByTagName("image")[0].textContent}" alt="About Me">
                    </div>`;
            }
        })
        .catch(err => console.error("Error loading XML:", err));

    // 5. جلب المهارات من قاعدة البيانات (MySQL) عبر ملف PHP
    fetch("get_skills.php")
        .then(response => response.json())
        .then(skills => {
            const container = document.getElementById("xml-skills-container");
            let html = "";

            skills.forEach(skill => {
                html += `
                <div class="box">
                    <i class="${skill.icon}"></i>
                    <h3>${skill.title}</h3>
                    <p>${skill.description}</p>
                    <a href="${skill.link}" class="btn">Read More</a>
                </div>`;
            });
            if(container) container.innerHTML = html;
        })
        .catch(err => console.error("Error loading Skills PHP:", err));

    // 6. جلب المشاريع من قاعدة البيانات (MySQL) عبر ملف PHP
    fetch("get_projects.php")
        .then(response => response.json())
        .then(projects => {
            const container = document.getElementById("xml-projects-container");
            let html = "";

            projects.forEach((project, index) => {
                const isAlt = (index % 2 !== 0); 
                const cls = isAlt ? "project_box project_box2" : "project_box";

                html += `
                <div class="${cls}">
                    <img src="${project.image_url}" alt="${project.title}">
                    <div class="text">
                        <h4><span>${project.category}</span></h4>
                        <h3><a href="${project.link}" target="_blank">${project.title}</a></h3>
                        <p>${project.description}</p>
                        <a href="${project.link}" target="_blank" class="link">
                            <i class="fa-solid fa-arrow-up"></i>
                        </a>
                    </div>
                </div>`;
            });
            if(container) container.innerHTML = html;
        })
        .catch(err => console.error("Error loading Projects PHP:", err));
});