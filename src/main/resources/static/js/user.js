const BASE_URL = "http://localhost:8080";

// Page Load

window.onload = function () {

    loadDashboard();

    loadTodayTasks();

};

// Welcome Message

function loadDashboard() {

    fetch(BASE_URL + "/user/dashboard", {
        credentials: "include"
    })
    .then(response => response.text())
    .then(data => {

        document.getElementById("welcome").innerHTML = data;

    });

}

// Today's Tasks

function loadTodayTasks() {

    fetch(BASE_URL + "/user/todayTask", {
        credentials: "include"
    })

    .then(response => response.json())

    .then(tasks => {

        let table = "";

        let options = '<option value="">Select Task</option>';

        if(tasks.length==0){

            table = `
                <tr>
                    <td colspan="9" class="text-center">
                        No Task Assigned Today
                    </td>
                </tr>
            `;

        }

        tasks.forEach(task=>{

            let badge="secondary";

            if(task.status=="PENDING")
                badge="warning";

            else if(task.status=="SUBMITTED")
                badge="primary";

            else if(task.status=="APPROVED")
                badge="success";

            else if(task.status=="REJECTED")
                badge="danger";

            table +=`

            <tr>

                <td>${task.id}</td>

                <td>${task.title}</td>

                <td>${task.description}</td>

                <td>${task.priority}</td>

                <td>${task.assignedDate}</td>

                <td>${task.dueDate}</td>

                <td>

                    <span class="badge bg-${badge}">
                        ${task.status}
                    </span>

                </td>

                <td>

                    ${task.pdfFile==null?

                    "<span class='text-danger'>Not Uploaded</span>"

                    :

                    "<span class='text-success'>Uploaded</span>"}

                </td>

                <td>

                    ${
                    task.status=="PENDING"

                    ?

                    `<button
                        class="btn btn-success btn-sm"
                        onclick="selectTask(${task.id})">

                        Submit

                    </button>`

                    :

                    "-"

                    }

                </td>

            </tr>

            `;

            if(task.status=="PENDING"){

                options +=`
                <option value="${task.id}">
                    ${task.title}
                </option>
                `;

            }

        });

        document.getElementById("taskTable").innerHTML=table;

        document.getElementById("taskId").innerHTML=options;

    });

}

// Select Task

function selectTask(id){

    document.getElementById("taskId").value=id;

    window.scrollTo({
        top:document.body.scrollHeight,
        behavior:"smooth"
    });

}

// Upload PDF

function submitTask(){

    let taskId=document.getElementById("taskId").value;

    let file=document.getElementById("pdfFile").files[0];

    if(taskId==""){

        alert("Select Task");

        return;

    }

    if(file==null){

        alert("Choose PDF");

        return;

    }

    let formData=new FormData();

    formData.append("file",file);

    fetch(BASE_URL+"/user/submitTask/"+taskId,{

        method:"POST",

        body:formData,

        credentials:"include"

    })

    .then(response=>response.text())

    .then(data=>{

        alert(data);

        document.getElementById("pdfFile").value="";

        document.getElementById("taskId").value="";

        loadTodayTasks();

    });

}

// History

function historyPage(){

    window.location.href="history.html";

}

// Logout

function logout(){

    fetch(BASE_URL+"/api/logout",{

        credentials:"include"

    })

    .then(response=>response.text())

    .then(data=>{

        alert(data);

        window.location.href="login.html";

    });

}