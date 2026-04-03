fetch("/projects")
.then(res => res.json())
.then(data => {
    const container = document.getElementById("projects");

    data.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <img src="${p.img}" width="100%">
                <h3>${p.title}</h3>
                <p>${p.type}</p>
                <small>${p.user}</small>
            </div>
        `;
    });
});