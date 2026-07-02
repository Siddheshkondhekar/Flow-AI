

document.addEventListener("DOMContentLoaded", () => {

    /*SELECT ELEMENTS */

    const body = document.body;

    const themeButton = document.querySelector(".theme-toggle");

    const menuToggle = document.getElementById("menuToggle");

    const navbar = document.getElementById("navbar");


/*LOAD SAVED THEME*/

const savedTheme = localStorage.getItem("flow-theme");

if (savedTheme === "light") {

    body.classList.add("light-mode");

    if (themeButton) {

        themeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';

    }

} else {

    body.classList.remove("light-mode");

    if (themeButton) {

        themeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

}


/* THEME TOGGLE */

window.toggleTheme = function () {

    body.classList.toggle("light-mode");

    const isLight = body.classList.contains("light-mode");

    if (isLight) {

        localStorage.setItem("flow-theme", "light");

        if (themeButton) {

            themeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';

        }

    } else {

        localStorage.setItem("flow-theme", "dark");

        if (themeButton) {

            themeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';

        }

    }

};
    


    /* MOBILE MENU */

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", () => {

            navbar.classList.toggle("active");

            body.classList.toggle("menu-open");

            if (navbar.classList.contains("active")) {

                menuToggle.innerHTML = "✕";

            } else {

                menuToggle.innerHTML = "☰";

            }

        });

    }


    /* PAGE LOAD ANIMATION */

    body.style.opacity = "0";

    body.style.transform = "translateY(15px)";

    setTimeout(() => {

        body.style.transition =
            "opacity .6s ease, transform .6s ease";

        body.style.opacity = "1";

        body.style.transform = "translateY(0)";

    }, 100);


    


/*  STICKY HEADER */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* SCROLL REVEAL */

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    const windowHeight = window.innerHeight;

    reveals.forEach((section) => {

        const top = section.getBoundingClientRect().top;

        if (top < windowHeight - 120) {

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();


/* OUTSIDE CLICK CLOSE MENU */

document.addEventListener("click", (e) => {

    if (!navbar || !menuToggle) return;

    const clickedInsideNav = navbar.contains(e.target);
    const clickedMenuButton = menuToggle.contains(e.target);

    if (
        navbar.classList.contains("active") &&
        !clickedInsideNav &&
        !clickedMenuButton
    ) {

        navbar.classList.remove("active");

        body.classList.remove("menu-open");

        menuToggle.innerHTML = "☰";

    }

});


/* ESC KEY CLOSE MENU */
 
document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        if (!navbar || !menuToggle) return;

        navbar.classList.remove("active");

        body.classList.remove("menu-open");

        menuToggle.innerHTML = "☰";

    }

});




const progressBar = document.getElementById("progressBar");
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    /*  Progress Bar*/

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    if (progressBar) {

        progressBar.style.width = progress + "%";

    }


    /* Scroll To Top Button */

    if (scrollTop > 300) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});


/* Scroll To Top */

if (scrollTopBtn) {

    scrollTopBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


const rippleButtons = document.querySelectorAll(

".btn-start, .btn-primary, .btn-secondary, .btn-banner-start, .btn-banner-contact, .theme-toggle"

);

rippleButtons.forEach((button)=>{

    button.addEventListener("click",(e)=>{

        const ripple=document.createElement("span");

        ripple.classList.add("ripple");

        const size=Math.max(

            button.clientWidth,

            button.clientHeight

        );

        ripple.style.width=size+"px";

        ripple.style.height=size+"px";

        const rect=button.getBoundingClientRect();

        ripple.style.left=

        e.clientX-rect.left-size/2+"px";

        ripple.style.top=

        e.clientY-rect.top-size/2+"px";

        button.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});



const heroSection = document.querySelector(".hero-section");

function toggleThemeIcon() {

    if (!themeButton || !heroSection) return;

    const heroRect = heroSection.getBoundingClientRect();

    if (heroRect.bottom <= 0) {

        themeButton.style.display = "none";

    } else {

        themeButton.style.display = "flex";

    }

}

window.addEventListener("scroll", toggleThemeIcon);

toggleThemeIcon();

});