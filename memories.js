const photos=document.querySelectorAll(".photo");
console.log(photos.length);
const screenWidth = window.innerWidth;
const screenHeight = window.innerHeight;
console.log(screenWidth);
console.log(screenHeight);
console.log(Math.random());
for(let i = 0; i<photos.length; i++){
    const photo = photos[i];
    console.log("PHOTO ELEMENT:",photo.outerHTML);
    photo.style.setProperty("--start",(i * 2) + "s")
    if(i<7){
    const randomleft = Math.random() * (screenWidth - photo.offsetWidth);
    const randomht = Math.random() * (screenHeight - photo.offsetHeight);
    photo.style.left = randomleft + "px";
    photo.style.top = randomht + "px";
    }else{
        const clusterleft = screenWidth * 0.30;
        const clustertop = screenHeight * 0.15;
        const randomleft = (Math.random() * 200)+ clusterleft;
        const randomtop = (Math.random() * 150) + clustertop;
        photo.style.left = randomleft + "px";
        photo.style.top = randomtop + "px";
    }
}
const lastPhoto=photos[photos.length - 1];
const nextButton= document.querySelector(".button2");
lastPhoto.addEventListener("animationend",function(event) {
    if (event.animationName === "disappear") {
        nextButton.style.display = "block";
    }
});