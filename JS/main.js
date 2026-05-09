// 1. تغيير لون الهيدر عند النزول
let header = document.querySelector('header');
window.onscroll = function() {
    if (this.scrollY >= 50) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }
}

// 2. القائمة الجانبية في الجوال
let nav_Links = document.getElementById("nav_links");
function op_cl_Menu() {
    nav_Links.classList.toggle("active");
}

// ==========================================
// ننتظر تحميل الصفحة بالكامل قبل تشغيل الأزرار والبيانات
// ==========================================
document.addEventListener("DOMContentLoaded", function() {

    // 3. الوضع الليلي (بسيط ومباشر)
    let darkModeToggle = document.getElementById('dark-mode-toggle');

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            console.log("زر الوضع الليلي انضغط شغال 100%!"); 
        });
    } else {
        console.log("تنبيه: زر الوضع الليلي غير موجود في ملف HTML!");
    }

    // 4. جلب البيانات من ملف XML
    fetch("data.xml")
        .then(response => response.text())
        .then(data => {
            // تحويل النص إلى ملف XML مقروء
            let parser = new DOMParser();
            let xml = parser.parseFromString(data, "text/xml");

            // ==========================================
            // قسم الرئيسية (Hero)
            // ==========================================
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
                      <img class="person" src="${hero.getElementsByTagName("image")[0].textContent}" alt="" />
                    </div>
                `;
            }

            // ==========================================
            // قسم النبذة (About)
            // ==========================================
            let about = xml.getElementsByTagName("about")[0];
            let aboutContainer = document.getElementById("xml-about-container");
            if (about && aboutContainer) {
                // جلب النقاط (المميزات)
                let bullets = about.getElementsByTagName("bullet");
                let bulletsHtml = "";
                for (let i = 0; i < bullets.length; i++) {
                    bulletsHtml += `<li><i class="fa-solid fa-check"></i> ${bullets[i].textContent}</li>`;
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
                      <img src="${about.getElementsByTagName("image")[0].textContent}" alt="" />
                    </div>
                `;
            }

            // ==========================================
            // قسم المهارات (Skills)
            // ==========================================
            let skills = xml.getElementsByTagName("skill");
            let skillsContainer = document.getElementById("xml-skills-container");
            if (skillsContainer) {
                let skillsHtml = "";
                for (let i = 0; i < skills.length; i++) {
                    skillsHtml += `
                    <div class="box">
                      <i class="${skills[i].getElementsByTagName("icon")[0].textContent}"></i>
                      <h3>${skills[i].getElementsByTagName("title")[0].textContent}</h3>
                      <p>${skills[i].getElementsByTagName("description")[0].textContent}</p>
                      <a href="${skills[i].getElementsByTagName("link")[0].textContent}" class="btn">Read More</a>
                    </div>`;
                }
                skillsContainer.innerHTML = skillsHtml;
            }

            // ==========================================
            // قسم المشاريع (Projects)
            // ==========================================
            let projects = xml.getElementsByTagName("project");
            let projectsContainer = document.getElementById("xml-projects-container");
            if (projectsContainer) {
                let projectsHtml = "";
                for (let i = 0; i < projects.length; i++) {
                    
                    // نجهز كود الصورة وكود النص
                    let imgCode = `<img src="${projects[i].getElementsByTagName("image")[0].textContent}" alt="" />`;
                    let textCode = `
                      <div class="text">
                        <h4><span>${projects[i].getElementsByTagName("category")[0].textContent}</span></h4>
                        <h3><a href="${projects[i].getElementsByTagName("link")[0].textContent}" target="_blank">${projects[i].getElementsByTagName("title")[0].textContent}</a></h3>
                        <p>${projects[i].getElementsByTagName("description")[0].textContent}</p>
                        <a href="${projects[i].getElementsByTagName("link")[0].textContent}" target="_blank" class="link"><i class="fa-solid fa-arrow-up"></i></a>
                      </div>`;

                    // نستخدم قاعدة IF بسيطة جداً لتبديل التصميم للمشاريع الزوجية
                    if (i % 2 !== 0) {
                        projectsHtml += `<div class="project_box project_box2">${textCode}${imgCode}</div>`;
                    } else {
                        projectsHtml += `<div class="project_box">${imgCode}${textCode}</div>`;
                    }
                }
                projectsContainer.innerHTML = projectsHtml;
            }
        })
        .catch(error => console.error("Error fetching XML:", error));
});

