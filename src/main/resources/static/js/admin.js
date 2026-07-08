const BASE_URL = "http://localhost:8080";

// ===============================
// Page Load
// ===============================

window.onload = function () {

    loadDashboard();

    loadUsers();

    loadTasks();

};

// ===============================
// Refresh
// ===============================

function refreshData() {

    loadDashboard();

    loadUsers();

    loadTasks();

}

// ===============================
// Dashboard
// ===============================

function loadDashboard() {

    fetch(BASE_URL + "/admin/users", {
        credentials: "include"
    })
    .then(res => res.json())
    .then(users => {

        document.getElementById("totalUsers").innerHTML = users.length;
		
    });

    fetch(BASE_URL + "/admin/tasks", {
        credentials: "include"
    })
    .then(res => res.json())
    .then(tasks => {
		document.getElementById("totalTasks").innerHTML = tasks.length;
        let pending = 0;
        let submitted = 0;
        let approved = 0;
		let rejected = 0;

        tasks.forEach(task => {

            if(task.status=="PENDING")
                pending++;

            if(task.status=="SUBMITTED")
                submitted++;

            if(task.status=="APPROVED")
                approved++;

			if(task.status=="REJECTED")
                rejected++;

        });

        document.getElementById("pendingTasks").innerHTML = pending;
        document.getElementById("submittedTasks").innerHTML = submitted;
        document.getElementById("approvedTasks").innerHTML = approved;
		document.getElementById("rejectedTasks").innerHTML = rejected;
    });

}

// ===============================
// Load Users
// ===============================

function loadUsers(){

    fetch(BASE_URL+"/admin/users",{

        credentials:"include"

    })

    .then(res=>res.json())

    .then(users=>{

        let table="";

		let options = `
		<option value="">Select User</option>
		<option value="0">All Users</option>
		`;

        users.forEach(user=>{

            table+=`

            <tr>

                <td>${user.id}</td>

                <td>${user.name}</td>

                <td>${user.email}</td>

                <td>${user.role}</td>

            </tr>

            `;

            options+=`

            <option value="${user.id}">

                ${user.name}

            </option>

            `;

        });

        document.getElementById("userTable").innerHTML=table;

        document.getElementById("userId").innerHTML=options;

    });

}

// ===============================
// Assign Task
// ===============================

function assignTask() {

    let userId = document.getElementById("userId").value;

    if (userId == "") {
        alert("Please Select User");
        return;
    }

    let task = {

        title: document.getElementById("title").value,

        description: document.getElementById("description").value,

        priority: document.getElementById("priority").value,

        assignedDate: document.getElementById("assignedDate").value,

        dueDate: document.getElementById("dueDate").value,

        status: "PENDING"

    };

    fetch(BASE_URL + "/admin/assignTask/" + userId, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        credentials: "include",

        body: JSON.stringify(task)

    })

    .then(response => response.text())

    .then(message => {

        console.log(message);

        window.alert(message);     

        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
        document.getElementById("assignedDate").value = "";
        document.getElementById("dueDate").value = "";
        document.getElementById("priority").value = "HIGH";
        document.getElementById("userId").value = "";

        refreshData();

    })

    .catch(error => {

        console.error(error);

        window.alert(error);

    });

}   

// =========================================
// Load Tasks
// =========================================

function loadTasks() {

    fetch(BASE_URL + "/admin/tasks", {

        credentials: "include"

    })

    .then(res => res.json())

    .then(tasks => {

        let rows = "";

        tasks.forEach(task => {

            let badge = "";

            switch(task.status){

                case "PENDING":
                    badge = "warning";
                    break;

                case "SUBMITTED":
                    badge = "primary";
                    break;

                case "APPROVED":
                    badge = "success";
                    break;

                case "REJECTED":
                    badge = "danger";
                    break;

                default:
                    badge = "secondary";

            }

            rows += `

            <tr>

                <td>${task.id}</td>

                <td>${task.user.name}</td>

                <td>${task.title}</td>

                <td>${task.priority}</td>

                <td>

                    <span class="badge bg-${badge}">
                        ${task.status}
                    </span>

                </td>

                <td>${task.assignedDate}</td>

                <td>${task.dueDate}</td>

                <td>

                ${
                    task.pdfFile ?

                    `<button
                        class="btn btn-info btn-sm"
                        onclick="viewPdf('${task.pdfFile}')">

                        View

                    </button>`

                    :

                    `<span class="text-danger">

                    Not Uploaded

                    </span>`

                }

                </td>

                <td>

                    <button
                    class="btn btn-success btn-sm"
                    onclick="approveTask(${task.id})">

                    Approve

                    </button>

                    <button
                    class="btn btn-warning btn-sm"
                    onclick="rejectTask(${task.id})">

                    Reject

                    </button>

                    <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteTask(${task.id})">

                    Delete

                    </button>

                </td>

            </tr>

            `;

        });

        document.getElementById("taskTable").innerHTML = rows;

    });

}



function viewPdf(fileName){

    document.getElementById("pdfFrame").src =
        BASE_URL + "/uploads/" + fileName;

    let modal = new bootstrap.Modal(
        document.getElementById("pdfModal")
    );

    modal.show();

}


function downloadPdf(fileName){

    window.open(

        BASE_URL + "/uploads/" + fileName,

        "_blank"

    );

}


// =========================================
// Approve Task
// =========================================

function approveTask(taskId){

    fetch(BASE_URL+"/admin/approve/"+taskId,{

        method:"PUT",

        credentials:"include"

    })

    .then(res=>res.text())

    .then(data=>{

        alert(data);

        refreshData();

    });

}


// =========================================
// Reject Task
// =========================================

function rejectTask(taskId){

    fetch(BASE_URL+"/admin/reject/"+taskId,{

        method:"PUT",

        credentials:"include"

    })

    .then(res=>res.text())

    .then(data=>{

        alert(data);

        refreshData();

    });

}


// =========================================
// Delete Task
// =========================================

function deleteTask(taskId){

    if(!confirm("Delete this task?")){

        return;

    }

    fetch(BASE_URL+"/admin/deleteTask/"+taskId,{

        method:"DELETE",

        credentials:"include"

    })

    .then(res=>res.text())

    .then(data=>{

        alert(data);

        refreshData();

    });

}


// =========================================
// Logout
// =========================================

function logout(){

    fetch(BASE_URL+"/api/logout",{

        credentials:"include"

    })

    .then(res=>res.text())

    .then(data=>{

        alert(data);

        window.location.href="login.html";

    });

}