// ======================================
// Razorpay Clone JavaScript
// ======================================


// ---------- TESTIMONIAL SLIDER ----------

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index){

    slides.forEach(function(slide){

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}

function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

setInterval(nextSlide,3000);



// ---------- FAQ ACCORDION ----------

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item){

    const question = item.querySelector(".faq-question");

    question.addEventListener("click",function(){

        item.classList.toggle("active");

    });

});



// ---------- BUTTON CLICK MESSAGE ----------

const buttons = document.querySelectorAll("button");

buttons.forEach(function(btn){

    btn.addEventListener("click",function(){

        console.log(btn.innerText + " button clicked");

    });

});



// ---------- SMOOTH APPEAR EFFECT ----------

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0px)";

        }

    });

});

sections.forEach(function(section){

    section.style.opacity = "0";

    section.style.transform = "translateY(50px)";

    section.style.transition = "all 0.8s ease";

    observer.observe(section);

});



// ---------- NAVBAR SHADOW ON SCROLL ----------

window.addEventListener("scroll",function(){

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";

    }

    else{

        header.style.boxShadow = "0 2px 15px rgba(0,0,0,0.08)";

    }

});