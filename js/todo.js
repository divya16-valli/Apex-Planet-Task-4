const taskInput=document.getElementById("taskInput");

const addBtn=document.getElementById("addBtn");

const taskList=document.getElementById("taskList");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

displayTasks();

addBtn.addEventListener("click",addTask);

function addTask(){

const task=taskInput.value.trim();

if(task===""){

alert("Please enter a task");

return;

}

tasks.push(task);

localStorage.setItem("tasks",JSON.stringify(tasks));

taskInput.value="";

displayTasks();

}

function displayTasks(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");

li.innerHTML=`

<span>${task}</span>

<div>

<button onclick="completeTask(${index})">

<i class="fas fa-check"></i>

</button>

<button onclick="deleteTask(${index})">

<i class="fas fa-trash"></i>

</button>

</div>

`;

taskList.appendChild(li);

});

}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

}

function completeTask(index){

const items=document.querySelectorAll("#taskList li span");

items[index].style.textDecoration="line-through";

items[index].style.color="green";

}