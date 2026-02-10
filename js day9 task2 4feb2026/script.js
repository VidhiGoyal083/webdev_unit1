//c reate a new element and set its content 
const newParagraph = document.createElement("p");
newParagraph.textContent = "This is a new dynamically created paragraph.";
console.log(newParagraph);

//append the new element to the container 
const container = document.getElementById("container");
container.appendChild(newParagraph);

//remove 
//remove first line
document.querySelector("#container p").remove();



//image create dynamically
//document.createElement("img");
const image = document.createElement("img");

image.setAttribute("src", "https://unsplash.com/photos/woman-with-dslr-camera-e616t35Vbeg");
image.setAttribute("alt", "Woman with DSLR Camera");

const gallery = document.getElementById("gallery");
gallery.appendChild(image);


let date = new Date();
console.log(date);
//date mentioned 
setInterval(function(){
let date = new Date();
console.log(date);

let hour = date.getHours();
let minutes = date.getMinutes();
let seconds = date.getSeconds();

let clock = document.getElementById("digi-clock");

clock.textContent=`${hour} : ${minutes} : ${seconds}`;
},1000);