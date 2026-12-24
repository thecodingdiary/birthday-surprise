const flap=document.querySelector(".flap");
const letter=document.querySelector(".letter"); 
flap.addEventListener("click", function(){
    flap.classList.add("open");
    letter.classList.add("slide");
})