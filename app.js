const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

let students = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Add student
app.post("/add", (req, res) => {
  const { name, course } = req.body;

  if (name && course) {
    students.push({ name, course });
  }

  res.redirect("/students");
});

// Show students
app.get("/students", (req, res) => {
  let html = `
    <html>
    <head>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <h1>Students List</h1>
      <ul>
  `;

  students.forEach(s => {
    html += `<li>${s.name} - ${s.course}</li>`;
  });

  html += `
      </ul>
      <a href="/">Go Back</a>
    </body>
    </html>
  `;

  res.send(html);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
