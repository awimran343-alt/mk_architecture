if(localStorage.getItem("admin")!=="true"){
    location="/login.html";
}

fetch("/projects")
.then(res=>res.json())
.then(data=>{
    const list=document.getElementById("list");

    data.forEach((p,i)=>{
        list.innerHTML+=`
        <div>
            ${p.title}
            <button onclick="del(${i})">Delete</button>
        </div>`;
    });
});

function del(i){
    fetch("/delete-project",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({index:i})
    }).then(()=>location.reload());
}