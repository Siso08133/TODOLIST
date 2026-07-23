function addTask(){

    let input=document.getElementById("task");
    let task=input.value.trim();

    if(task===""){
        alert("Please enter a task.");
        return;
    }

    let li=document.createElement("li");

    li.innerHTML=`
        <span>${task}</span>

        <div class="actions">

            <button class="complete" onclick="completeTask(this)">
                ✓
            </button>

            <button class="delete" onclick="deleteTask(this)">
                ✕
            </button>

        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value="";
}

function completeTask(button){

    let li=button.parentElement.parentElement;

    li.classList.toggle("completed");

}

function deleteTask(button){

    let li=button.parentElement.parentElement;

    li.remove();

}

document.getElementById("task").addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addTask();

    }

});
