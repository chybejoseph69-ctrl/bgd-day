const gift = document.getElementById("gift");
const birthdayScreen = document.getElementById("birthdayScreen");
const music = document.getElementById("birthdayMusic");
const name = document.getElementById("name");
const birthdayTitle = document.getElementById("birthdayTitle");
const message = document.getElementById("message");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const letterMessage = document.getElementById("letterMessage");
const letterSection = document.getElementById("letterSection");
const gallerySection = document.getElementById("gallerySection");
// const photoCards = document.querySelectorAll(".photo-card");
const cakeSection = document.getElementById("cakeSection");
const cake = document.getElementById("cake");
const finalSection = document.getElementById("finalSection");
const musicB = document.getElementById("birthday");
const sound = document.getElementById("cheering");
const fire = document.getElementById("fireworks");
let currentIndex = 0;
const totalSlides = document.querySelectorAll(".carousel .list .item").length;


gift.addEventListener("click", () => {

    gift.classList.add("shake");

        setTimeout(() => {
        gift.classList.add("open-gift");
    }, 300);

    musicB.play();
    music.play();

    confetti({
        particleCount: 180,
        spread: 120,
        origin: {
            y: 0.6
        }
    });

    setTimeout(()=>{

        const container = document.querySelector(".container");

        container.style.opacity = "0";

        setTimeout(() => {

            container.style.display = "none";

            birthdayScreen.style.display = "block";

            birthdayScreen.style.opacity = "1";

            startBalloons();

            startFireworks();

        }, 500);

        typeText(name,"Sister Rita ❤️",180);

        setTimeout(()=>{

            typeText(birthdayTitle,"🎉 HAPPY BIRTHDAY 🎉",90);

        },1800);

        setTimeout(()=>{

            typeText(
                message,
                "May God continue to bless your life with happiness, peace, love and endless joy.",
                35,

                () => {

                    setTimeout(() => {

                        letterSection.classList.add("show-letter");

                    },1000);
                }
            );

        },4500);

    },600);

});

function typeText(element, text, speed, callback){
    let i = 0;
    element.innerHTML = "";

    const interval = setInterval(() => {
        element.innerHTML += text.charAt(i);
        i++;

        if(i >= text.length){
            clearInterval(interval);
            if(callback){
                callback();
            }

        }

    }, speed);

}

function createBalloon(){

    const balloon = document.createElement("img");

    balloon.classList.add("balloon");

    const balloonImages = [
        "images/balloons/balloon-1.png",
        "images/balloons/balloon-2.png",
        "images/balloons/balloon-3.png",
        "images/balloons/balloon-4.png",
        "images/balloons/balloon-5.png",
        "images/balloons/balloon-6.png",
        "images/balloons/balloon-7.png",
    ];

    balloon.src = balloonImages[
        Math.floor(Math.random()*balloonImages.length)
    ];

    balloon.style.left = Math.random()*100 + "%";

    balloon.style.width = (60 + Math.random() * 40) + "px";

    balloon.style.animationDuration =
        (5 + Math.random()*5) + "s";

    document
        .getElementById("balloons")
        .appendChild(balloon);

    setTimeout(()=>{

        balloon.remove();

    },10000);

}

function startBalloons(){

    setInterval(createBalloon,500);
}

function startFireworks(){

    setInterval(() => {

        confetti({

            particleCount: 80,

            spread: 100,

            origin:{

                x: Math.random(),

                y: Math.random() * 0.4
            }

        });

    },2500);

}

envelope.addEventListener("click", () => {

    letter.classList.add("show");

    typeText(

        letterMessage,

        "Happy Birthday to the best sister anyone could ever ask for. On this special day, I want you to know how much you mean to me. Your kindness, strength, and caring heart inspire everyone around you, and I'm truly grateful to have you as my sister. May this new year of your life bring you countless reasons to smile, endless opportunities to grow, and beautiful memories you'll always treasure. As you celebrate today, I pray that God continues to bless, protect, and guide you in everything you do. May He grant you good health, peace, wisdom, and success in every step you take. Happy Birthday once again, Rita. May your life always be filled with love, laughter, and God's abundant grace. I love you so much. ❤️ — With love, your little brother, Joseph 💙",

        35,

        () => {

            setTimeout(() => {

                gallerySection.classList.add("show-gallery");

                gallerySection.scrollIntoView({
                    behavior:"smooth",
                    block:"start"
                });

                setTimeout(() => {

                    cakeSection.classList.add("show-cake");

                },1500);

            },5000);

        }

    );

});

// const cards = document.querySelectorAll(".photo-card");
// function revealCards(){

//     cards.forEach(card=>{

//         const top = card.getBoundingClientRect().top;

//         if(top < window.innerHeight - 100){

//             card.classList.add("show");

//         }

//     });

// }

// window.addEventListener("scroll", revealCards);

// function showPhotosOneByOne(){
//     photoCards.forEach((card,index)=>{
//         setTimeout(()=>{

//             card.classList.add("show-photo");

//             // If this is the last photo...
//             if(index === photoCards.length - 1){

//                 setTimeout(()=>{

//                     cakeSection.classList.add("show-cake");

//                 },3000);

//             }

//         },index * 2000);

//     });

// }

function showFinalMessage(){

    finalSection.classList.add("show-final");
}

cake.addEventListener("click",()=>{

    confetti({

        particleCount:250,

        spread:180,

        origin:{y:.6}

    });

    fire.play();
    sound.play();

    let fireworksStarted = false;

        function startFireworks(){

            if(fireworksStarted) return;

            fireworksStarted = true;

            setInterval(() => {

                confetti({

                    particleCount:80,

                    spread:100,

                    origin:{
                        x:Math.random(),
                        y:Math.random()*0.4
                    }

                });

            },2500);

        }

    showFinalMessage();

});

let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');
let carouselDom = document.querySelector('.carousel');
let listItemDom = document.querySelector('.carousel .list');
let thumbnailDom = document.querySelector('.carousel .thumbnail');

let isSliding = false;

nextDom.onclick = function () {

    if(isSliding) return;

    isSliding = true;

    showSlider("next");

}

prevDom.onclick = function () {

    if(isSliding) return;

    isSliding = true;

    showSlider("prev");

}
let timeRunning = 900;
let timeAutoNext = 5000;
let runTimeOut;
let  runAutoRun = setTimeout(()=>{
        nextDom.click();
    }, timeAutoNext);


function showSlider(type){
    let itemSlider = document.querySelectorAll('.carousel .list .item');
    let itemThumbnail = document.querySelectorAll('.carousel .thumbnail .item');

    if (type === 'next'){
        listItemDom.appendChild(itemSlider[0]);
        thumbnailDom.appendChild(itemThumbnail[0]);
        carouselDom.classList.add('next');
    } else{
        let positionlastitem = itemSlider.length - 1;
        listItemDom.prepend(itemSlider[positionlastitem]);
        thumbnailDom.prepend(itemThumbnail[positionlastitem]);
        carouselDom.classList.add('prev');
    }

    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {

    carouselDom.classList.remove("next");
    carouselDom.classList.remove("prev");

    isSliding = false;

}, timeRunning);

    clearTimeout(runAutoRun);
    runAutoRun = setTimeout(()=>{
        nextDom.click();
    }, timeAutoNext);
   
}