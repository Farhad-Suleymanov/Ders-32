let ol = document.querySelector("ol");
ol.style.listStyleType = "none";
ol.style.width = "400px";
let olList = ol.children;
for (let i = 0; i<olList.length; i++){
    if (i%2==1){
        olList[i].style.backgroundColor = "lightblue";
    }
}

function addStudent(name){
   let li = document.createElement("li");
   li.textContent = name;
   ol.append(li);
   olList = ol.children;
    for (let i = 0; i<olList.length; i++){
        if (i%2==1){
            olList[i].style.backgroundColor = "lightblue";
        }
    }
}

/////////////////////////

let li2 = document.querySelectorAll(".primary");
li2.forEach((a) => {
    a.style.color = "teal";
    
});
let heading = document.querySelector("h1");
heading.textContent = "Series";