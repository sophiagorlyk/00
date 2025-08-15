const button=
    document.createElement("button");
    button.textContent= "For you";
    button.className= "button1";
 
const img=
    document.createElement("img");
    img.src="for_you.jpg";
    img.alt="For you";
    img.style.display= "none";
      
button.addEventListener("click", ()=>{
        window.open("for_you.jpg"); });


document.body.appendChild(button);
document.body.appendChild(img);

