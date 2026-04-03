const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/admin", express.static("admin"));

let users = [];
let projects = [];

// 👑 ADMIN
const ADMIN = {
    username: "admin",
    password: "MKproject,locked"
};

// 🔥 AUTO ADD 500+ PROJECTS
for(let i = 1; i <= 500; i++){
    projects.push({
        title: "Modern Plan " + i,
        type: i % 2 === 0 ? "2D" : "3D",
        img: "https://via.placeholder.com/300?text=Plan+" + i,
        user: "MK_Architecture"
    });
}

// SIGNUP
app.post("/signup", (req, res) => {
    users.push(req.body);
    res.json({ message: "User Created ✅" });
});

// LOGIN
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if(username === ADMIN.username && password === ADMIN.password){
        return res.json({ role: "admin" });
    }

    const user = users.find(u => u.username === username && u.password === password);

    if(user){
        return res.json({ role: "user", username });
    }

    res.json({ role: null });
});

// USER UPLOAD
app.post("/upload-project", (req, res) => {
    projects.push(req.body);
    res.json({ message: "Uploaded" });
});

// GET PROJECTS
app.get("/projects", (req, res) => {
    res.json(projects);
});

// DELETE PROJECT (ADMIN)
app.post("/delete-project", (req, res) => {
    projects.splice(req.body.index, 1);
    res.json({ message: "Deleted" });
});

app.listen(3000, () => {
    console.log("🔥 Running on http://localhost:3000");
});