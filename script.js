/* =========================
   LOADING SCREEN
========================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");


    setTimeout(() => {

        loader.style.opacity = "0";


        setTimeout(() => {

            loader.style.display = "none";

        },700);


    },2000);


});







/* =========================
   FLOATING HEARTS
========================= */


const heartsContainer = document.querySelector(".hearts-container");


function createHeart(){


    const heart = document.createElement("div");


    heart.classList.add("heart");


    heart.innerHTML = "♡";


    heart.style.left =
    Math.random() * 100 + "%";


    heart.style.animationDuration =
    (5 + Math.random()*5) + "s";


    heart.style.fontSize =
    (20 + Math.random()*30) + "px";


    heartsContainer.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },8000);


}



setInterval(createHeart,500);








/* =========================
   LOVE TIMER
   START:
   DECEMBER 20, 2025
========================= */


const startDate =
new Date("December 20, 2025 00:00:00");



function updateTimer(){


    const now = new Date();


    const difference =
    now - startDate;



    if(difference < 0){
        return;
    }



    const totalSeconds =
    Math.floor(difference / 1000);



    const days =
    Math.floor(
        totalSeconds / (24*60*60)
    );



    const hours =
    Math.floor(
        (totalSeconds % (24*60*60))
        /(60*60)
    );



    const minutes =
    Math.floor(
        (totalSeconds % (60*60))
        /60
    );



    const seconds =
    totalSeconds % 60;




    document.getElementById("days").innerHTML =
    days;



    document.getElementById("hours").innerHTML =
    hours;



    document.getElementById("minutes").innerHTML =
    minutes;



    document.getElementById("seconds").innerHTML =
    seconds;



}



setInterval(updateTimer,1000);

updateTimer();









/* =========================
   TYPEWRITER LETTER
========================= */


const letter =
document.getElementById("typing-text");


if(letter){


    const originalText =
    letter.innerHTML;


    letter.innerHTML="";


    let letterIndex=0;



    function typeWriter(){


        if(letterIndex < originalText.length){


            letter.innerHTML +=
            originalText.charAt(letterIndex);



            letterIndex++;


            setTimeout(typeWriter,35);


        }


    }



    setTimeout(typeWriter,2500);


}









/* =========================
   IMAGE POPUP
========================= */


const galleryImages =
document.querySelectorAll(".gallery-img");



galleryImages.forEach(image=>{


    image.addEventListener("click",()=>{


        const popup =
        document.createElement("div");


        popup.classList.add("image-popup");



        const bigImage =
        document.createElement("img");



        bigImage.src =
        image.src;



        popup.appendChild(bigImage);



        document.body.appendChild(popup);



        popup.addEventListener("click",()=>{

            popup.remove();

        });



    });



});









/* =========================
   SURPRISE BUTTON
========================= */


const surprise =
document.getElementById("surpriseBtn");



if(surprise){


surprise.addEventListener("click",()=>{


    createConfetti();


});



}









/* =========================
   CONFETTI EFFECT
========================= */


function createConfetti(){


    const colors=[

        "#ff5c8d",
        "#ffb3c6",
        "#ffffff",
        "#ffc8dd",
        "#ff85a2"

    ];



    for(let i=0;i<150;i++){


        const piece =
        document.createElement("div");



        piece.style.position="fixed";


        piece.style.width="10px";

        piece.style.height="10px";


        piece.style.background =
        colors[
        Math.floor(
        Math.random()*colors.length)
        ];



        piece.style.left =
        Math.random()*100+"vw";


        piece.style.top="-20px";


        piece.style.borderRadius="50%";


        piece.style.zIndex="9999";



        document.body.appendChild(piece);




        const animation =
        piece.animate(


        [

        {
            transform:
            "translateY(0) rotate(0)"
        },


        {
            transform:
            "translateY(100vh) rotate(720deg)"
        }


        ],


        {


        duration:
        2000 + Math.random()*3000,


        easing:"ease-out"


        });



        animation.onfinish=()=>{

            piece.remove();

        };


    }



    setTimeout(()=>{


        alert(
`
❤️ Happy 7th Monthsary ❤️

Thank you for staying with me
through the distance.

I may not be beside you yet,
but my heart chooses you
every single day.

I love you. 🌹
`
        );


    },500);



}
/* =========================
   SHOOTING STAR EFFECT
   ELEGANT MODE
========================= */


function createShootingStar(){


    const star = document.createElement("div");


    star.classList.add("shooting-star");



    // random na posisyon sa taas

    star.style.top =
    Math.random() * 40 + "%";



    star.style.left =
    (70 + Math.random() * 40) + "%";



    // random na laki

    const size =
    100 + Math.random() * 100;


    star.style.width =
    size + "px";



    document.body.appendChild(star);




    // alisin pagkatapos ng animation


    setTimeout(()=>{


        star.remove();


    },3000);


}





// lalabas kada 8 seconds

setInterval(createShootingStar,8000);
/* =========================
   SCROLL REVEAL CHAPTERS
========================= */


const chapters = document.querySelectorAll(".glass-card");



const revealChapter = () => {


    chapters.forEach(card => {


        const cardTop =

        card.getBoundingClientRect().top;



        const windowHeight =

        window.innerHeight;



        if(cardTop < windowHeight - 100){


            card.classList.add("show");


        }


    });


};



window.addEventListener(

"scroll",

revealChapter

);



revealChapter();
/* =========================
   SECRET LOVE GATE
========================= */


const secret = "122025";


function unlockLove(){

    const password = document
    .getElementById("secretPassword")
    .value
    .trim();


    if(password === secret){

        document
        .getElementById("loveGate")
        .classList.add("hide");


    }

    else{

        document
        .getElementById("wrongPassword")
        .innerHTML =
        "mali, nakalimutan mo agad? 💔🥺💔";

    }

}
