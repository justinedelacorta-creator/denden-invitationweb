// Hide loading screen
window.onload = function () {

    setTimeout(function () {
        document.getElementById("loader").style.display = "none";
    }, 3000);

    // Play music
    const music = document.getElementById("music");

    music.play().catch(function(err) {
        console.log("Autoplay blocked:", err);
    });

    const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");

musicBtn.addEventListener("click", function () {

    if (music.paused) {
        music.play();

        musicIcon.classList.remove("fa-volume-xmark");
        musicIcon.classList.add("fa-music");

    } else {
        music.pause();

        musicIcon.classList.remove("fa-music");
        musicIcon.classList.add("fa-volume-xmark");
    }

});

     // =========================
    // CONFETTI
    // =========================

    var duration = 5000;
    var end = Date.now() + duration;

    (function frame() {

        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });

        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }

    })();

};

// =========================
// COUNTDOWN
// =========================

const birthday = new Date("September 22, 2026 1:00:00").getTime();

const countdown = setInterval(function(){

    const now = new Date().getTime();

    const distance = birthday - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    if(distance < 0){

        clearInterval(countdown);

        document.getElementById("countdown").innerHTML =
        "<h1>🎉 Happy Birthday! 🎂</h1>";

    }

},1000);

function openRSVP(){
    document.getElementById("rsvpModal").style.display="flex";
}

function closeRSVP(){
    document.getElementById("rsvpModal").style.display="none";
}

window.onclick=function(e){
    if(e.target==document.getElementById("rsvpModal")){
        closeRSVP();
    }
}
function openVideo(){

    const modal = document.getElementById("videoModal");
    const video = document.getElementById("inviteVideo");

    modal.style.display = "flex";
    video.play();

}

function closeVideo(){

    const modal = document.getElementById("videoModal");
    const video = document.getElementById("inviteVideo");

    modal.style.display = "none";
    video.pause();
    video.currentTime = 0;

}

// ESC key para isara ang video
document.addEventListener("keydown", function(event){

    if(event.key === "Escape"){
        closeVideo();
    }

});

// Isara kapag pinindot ang madilim na background
window.addEventListener("click", function(event){

    const modal = document.getElementById("videoModal");

    if(event.target === modal){
        closeVideo();
    }

});
// profile image slide show
const profileImages = [
    "images/zyden1.jpg",
    "images/denden1.jpg",
    "images/denden3.jpg",
    "images/denden4.jpg"
];

let profileIndex = 0;

setInterval(function () {

    profileIndex++;

    if (profileIndex >= profileImages.length) {
        profileIndex = 0;
    }

    document.getElementById("profileSlideshow").src =
        profileImages[profileIndex];

}, 3000);

// about image slide show
const aboutImages = [
    "images/swim.jpg",
    "images/swim3.jpg",
    "images/swim2.jpg",
    "images/swim1.jpg"
];

let aboutIndex = 3;

setInterval(function () {

    aboutIndex++;

    if (aboutIndex >= aboutImages.length) {
        aboutIndex = 0;
    }

    document.getElementById("aboutSlideshow").src =
        aboutImages[aboutIndex];

}, 3000);