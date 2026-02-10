//task 1
const task1 = document.getElementById("profile");
task1.style.backgroundColor = "lightblue";
task1.style.padding="15px";
task1.style.textAlign="center";

//task 2
//odd and evn no of different colors
const task2 = document.getElementsByClassName("important-text");
console.log(task2);
for(let i=0; i<task2.length; i++){
    task2[i].style.color = "pink";
    task2[i].style.fontWeight = "bold";
    task2[i].style.fontSize = "30px";
}
//console.log(task2.length)
console.log(para.length);
 for(let i=0;i<para.length;i++){
    if(i%2==0){
        para[i].style.color="green";
    }
    else{
        para[i].style.color="pink";
    }

 }

//task 3
const content = document.getElementById("content");
const task3 = document.querySelectorAll("#content p");
task3[0].style.background="lightgrey";
for(let i=0; i<task3.length; i++){
    task3[i].style.background="lightgrey";
    task3[i].style.padding="10px";
    task3[i].style.borderRadius="5px";
}
