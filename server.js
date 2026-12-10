const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());

const filePath = path.join(__dirname, "users.json");

// Read users from JSON file
function readUsers() {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

// Write users to JSON file
function writeUsers(users) {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
}

// 1. Add a new user
app.post("/user", (req, res) => {
    const users = readUsers();

    const { name, age, email } = req.body;

    if (!name || age === undefined || !email) {
        return res.status(400).json({ message: "All fields are required." });
    }

    for (const id in users) {
        if (users[id].email.toLowerCase() === email.toLowerCase()) {
            return res.status(400).json({ message: "Email already exists." });
        }
    }

    let newId = 1;

    for (const id in users) {
        if (Number(id) >= newId) {
            newId = Number(id) + 1;
        }
    }

    users[newId] = {
        id: newId,
        name,
        age,
        email
    };

    writeUsers(users);

    res.status(201).json({
        message: "User added successfully."
    });
});

// 2. Update an existing user
app.patch("/user/:id", (req, res) => {
    const users = readUsers();

    const id = req.params.id;

    if (!users[id]) {
        return res.status(404).json({ message: "User ID not found." });
    }

    const { name, age, email } = req.body;

    if (name !== undefined) users[id].name = name;
    if (age !== undefined) users[id].age = age;
    if (email !== undefined) users[id].email = email;

    writeUsers(users);

    res.json({
        message: "User updated successfully."
    });
});

// 3. Delete a user
function deleteUser(req, res) {
    const users = readUsers();

    const id = req.params.id || req.body.id;

    if (!id || !users[id]) {
        return res.status(404).json({ message: "User ID not found." });
    }

    delete users[id];

    writeUsers(users);

    res.json({
        message: "User deleted successfully."
    });
}

app.delete("/user/:id", deleteUser);
app.delete("/user", deleteUser);

// 4. Get user by name
app.get("/user/getByName", (req, res) => {
    const users = readUsers();

    const name = req.query.name;

    for (const id in users) {
        if (users[id].name.toLowerCase() === String(name || "").toLowerCase()) {
            return res.json(users[id]);
        }
    }

    res.status(404).json({
        message: "User name not found."
    });
});

// 5. Get all users
app.get("/user", (req, res) => {
    const users = readUsers();

    res.json(Object.values(users));
});

// 6. Filter users by minimum age
app.get("/user/filter", (req, res) => {
    const users = readUsers();

    const minAge = Number(req.query.minAge);

    if (req.query.minAge === undefined || !Number.isFinite(minAge)) {
        return res.status(400).json({
            message: "Please provide a valid minimum age."
        });
    }

    const filteredUsers = {};

    for (const id in users) {
        if (Number(users[id].age) >= minAge) {
            filteredUsers[id] = users[id];
        }
    }

    const result = Object.values(filteredUsers);

    if (result.length === 0) {
        return res.status(404).json({
            message: "No user found."
        });
    }

    res.json(result);
});

// 7. Get user by ID
app.get("/user/:id", (req, res) => {
    const users = readUsers();

    const id = req.params.id;

    if (!users[id]) {
        return res.status(404).json({
            message: "User not found."
        });
    }

    res.json(users[id]);
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});