const express = require('express');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));


// API для select

// Список медсестер
app.get('/api/nurses', async (req, res) => {
    const [rows] = await db.execute("SELECT name FROM nurse");
    res.json(rows);
});

// Список відділень
app.get('/api/departments', async (req, res) => {
    const [rows] = await db.execute("SELECT DISTINCT department FROM nurse");
    res.json(rows);
});

// Список змін
app.get('/api/shifts', async (req, res) => {
    const [rows] = await db.execute("SELECT DISTINCT shift FROM nurse");
    res.json(rows);
});

// TASK 1
app.get('/task1', async (req, res) => {
    const { surname } = req.query;

    const [rows] = await db.execute(
        `SELECT ward.name AS WardName 
         FROM ward 
         JOIN nurse_ward ON ward.id_ward = nurse_ward.fid_ward 
         JOIN nurse ON nurse_ward.fid_nurse = nurse.id_nurse 
         WHERE nurse.name = ?`,
        [surname]
    );

    let html = "<ol>";
    rows.forEach(r => html += `<li>${r.WardName}</li>`);
    html += "</ol>";

    res.send(html);
});

// TASK 2
app.get('/task2', async (req, res) => {
    const { department } = req.query;

    const [rows] = await db.execute(
        `SELECT name AS Surname, shift AS Shift 
         FROM nurse 
         WHERE department = ?`,
        [department]
    );

    let html = `<table border="1"><tr><th>Surname</th><th>Shift</th></tr>`;
    rows.forEach(r => {
        html += `<tr><td>${r.Surname}</td><td>${r.Shift}</td></tr>`;
    });
    html += "</table>";

    res.send(html);
});

// TASK 3
app.get('/task3', async (req, res) => {
    const { shift } = req.query;

    const [rows] = await db.execute(
        `SELECT nurse.name AS Surname, ward.name AS WardName 
         FROM nurse 
         JOIN nurse_ward ON nurse.id_nurse = nurse_ward.fid_nurse 
         JOIN ward ON nurse_ward.fid_ward = ward.id_ward 
         WHERE nurse.shift = ?`,
        [shift]
    );

    let html = `<table border="1"><tr><th>Surname</th><th>Ward</th></tr>`;
    rows.forEach(r => {
        html += `<tr><td>${r.Surname}</td><td>${r.WardName}</td></tr>`;
    });
    html += "</table>";

    res.send(html);
});


app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});