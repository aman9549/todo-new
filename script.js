

function addTask(){

    let input = document.getElementById("taskinput");
    let task = input.value;

    if(task){

        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        tasks.push(task);

        localStorage.setItem("tasks", JSON.stringify(tasks));
    
        loadTask();

        input.value = ""
        
    }


}

function loadTask(){
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let list = document.getElementById("tasklist");

    list.innerHTML = "";
tasks.forEach((task , index)=>{

    list.innerHTML += `<li><span>${task}</span><i onclick="deleteTask(${index})" class="fa-solid fa-trash"></i></li>`

});

};


function deleteTask(index){

    let tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(index , 1)

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTask()
}