const URL = "http://localhost:8080";

window.onload=function(){

loadHistory();

}

//==============================

function loadHistory(){

fetch(URL+"/user/history")

.then(res=>res.json())

.then(data=>{

let rows="";

if(data.length==0){

rows=`
<tr>

<td colspan="7" class="text-center">

No Task History

</td>

</tr>
`;

}

else{

data.forEach(task=>{

rows+=`

<tr>

<td>${task.id}</td>

<td>${task.title}</td>

<td>${task.description}</td>

<td>${task.priority}</td>

<td>${task.assignedDate}</td>

<td>${task.dueDate}</td>

<td>${task.status}</td>

</tr>

`;

});

}

document.getElementById("historyTable").innerHTML=rows;

});

}

//==============================

function dashboard(){

window.location.href="user.html";

}

//==============================

function logout(){

fetch(URL+"/api/logout")

.then(res=>res.text())

.then(data=>{

alert(data);

window.location.href="login.html";

});

}