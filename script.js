const book = document.getElementById("book");
const openButton = document.getElementById("openBook");
const particleContainer = document.getElementById("particles");

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let opened = false;

/* ============================
   ABERTURA DO LIVRO
============================ */

function openInvitation(){

    if(opened) return;

    opened = true;

    book.classList.add("open");

    openButton.textContent = "Convite Aberto";
    openButton.disabled = true;

    if(!prefersReducedMotion){

        setTimeout(sparkle, 900);

    }

}

openButton.addEventListener("click", openInvitation);

/* ============================
   ESTRELAS / POEIRA PRATA
============================ */

function createStars(){

    const total = window.innerWidth < 600 ? 45 : 80;

    for(let i = 0; i < total; i++){

        const star = document.createElement("div");

        star.className = "star" + (Math.random() > 0.6 ? " gold" : "");

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        star.style.animationDuration =
            (6 + Math.random()*8) + "s";

        star.style.animationDelay =
            Math.random()*6 + "s";

        star.style.opacity =
            (0.2 + Math.random()*0.8);

        star.style.transform =
            `scale(${0.5 + Math.random()*1.5})`;

        particleContainer.appendChild(star);

    }

}

createStars();

if(!prefersReducedMotion){

    setInterval(()=>{

        const stars = document.querySelectorAll(".star");

        stars.forEach(star=>{

            star.style.opacity =
                0.2 + Math.random()*0.8;

        });

    },1200);

}

/* ============================
   TILT 3D DO LIVRO FECHADO
============================ */

if(!prefersReducedMotion){

    document.addEventListener("mousemove",(e)=>{

        if(window.innerWidth < 900) return;

        if(book.classList.contains("open")) return;

        const x =
            (e.clientX / window.innerWidth - 0.5) * 8;

        const y =
            (e.clientY / window.innerHeight - 0.5) * 6;

        book.style.transform =
            `rotateY(${x}deg) rotateX(${-y}deg)`;

    });

    document.addEventListener("mouseleave",()=>{

        if(book.classList.contains("open")) return;

        book.style.transform = "rotateY(0deg) rotateX(0deg)";

    });

}

/* ============================
   BRILHO AO ABRIR
============================ */

function sparkle(){

    if(!book.classList.contains("open")) return;

    for(let i=0;i<8;i++){

        const spark = document.createElement("div");

        spark.className = "star gold";

        spark.style.left =
            45 + Math.random()*10 + "%";

        spark.style.top =
            40 + Math.random()*20 + "%";

        spark.style.width = "5px";
        spark.style.height = "5px";

        spark.style.opacity = "1";

        particleContainer.appendChild(spark);

        spark.animate(

            [

                {

                    transform:"translate(0,0) scale(1)",

                    opacity:1

                },

                {

                    transform:

                    `translate(${(Math.random()-0.5)*220}px,
                               ${(Math.random()-0.5)*220}px)
                     scale(0)`,

                    opacity:0

                }

            ],

            {

                duration:1600,

                easing:"ease-out"

            }

        );

        setTimeout(()=>{

            spark.remove();

        },1600);

    }

}

/* ============================
   CONTAGEM REGRESSIVA
============================ */

const targetDate = new Date("2026-09-19T19:00:00-03:00").getTime();

const elDays  = document.getElementById("cd-days");
const elHours = document.getElementById("cd-hours");
const elMin   = document.getElementById("cd-min");
const elSec   = document.getElementById("cd-sec");

function updateCountdown(){

    const diff = targetDate - Date.now();

    if(diff <= 0){

        elDays.textContent  = "00";
        elHours.textContent = "00";
        elMin.textContent   = "00";
        elSec.textContent   = "00";

        return;

    }

    const days  = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff / (1000*60*60)) % 24);
    const min   = Math.floor((diff / (1000*60)) % 60);
    const sec   = Math.floor((diff / 1000) % 60);

    elDays.textContent  = String(days).padStart(2,"0");
    elHours.textContent = String(hours).padStart(2,"0");
    elMin.textContent   = String(min).padStart(2,"0");
    elSec.textContent   = String(sec).padStart(2,"0");

}

updateCountdown();
setInterval(updateCountdown, 1000);