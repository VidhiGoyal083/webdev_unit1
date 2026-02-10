//q1 answer 
function handleClick(){
    document.getElementById("btn").textContent="clicked"
}


//q2 answer 
function handleClick(){
   const heading = document.getElementById("heading");
   heading.style.color = "tomato";
   heading.innerText = "this is new heading";
}

//<----------OR---------------->//
function handleClick(){
    const heading=document.querySelector("h1");
    heading.style.color="tomato";
    heading.innerText="this is new heading";
}


//q3 answer

function handleClick(){
    const spanEle=document.createElement("span");
    spanEle.textContent = "This is span element";

    const image = document.createElement("img");
    image.setAttribute("src", "https://www.w3schools.com/w3images/lights.jpg");

    image.setAttribute("alt", "lights");

    document.getElementById("content").append(spanEle);
    document.getElementById("content").append(image);

}


//-------------OR------------------//


//additional way to add event listener to the button(to make less function)//

document.getElementById("btn").addEventListener("click",()=>{
    const spanEle=document.createElement("span");
    spanEle.textContent = "This is span element";

    const image = document.createElement("img");
    image.setAttribute("src", "https://www.w3schools.com/w3images/lights.jpg");

    image.setAttribute("alt", "lights");

    document.getElementById("content").append(spanEle);
    document.getElementById("content").append(image);

})

