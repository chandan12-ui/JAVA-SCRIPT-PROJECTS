let input =document.querySelector(".add");
let addbtn=document.querySelector(".addbtn");

   

addbtn.addEventListener("click",()=>{
     let task=document.createElement("div");
     task.classList.add("task");
     
     task.innerHTML=`
       <input type="checkbox">
       <p>${input.value}</p>
       <button class="delete">DELETE</button>
     `
    document.querySelector(".tasks").appendChild(task);
    console.log(input.value);
    input.value="";
  
   let deletebtn=task.querySelector(".delete");
  deletebtn.addEventListener("click",()=>{
       task.remove();
  });
});

let deletebtn=document.querySelectorAll(".delete");
  deletebtn.forEach(element => {
    element.addEventListener("click",()=>{
        element.parentElement.remove();
    })
  });







