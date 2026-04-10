const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.json());

const dataFile = path.join(__dirname, "courses.json");

console.log("CodeCraftHub API is starting...");
console.log("Data will be stored in:", dataFile);
console.log("API available at: http://localhost:5000");

function readCourses() {
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([]));
  }

  const data = fs.readFileSync(dataFile);
  return JSON.parse(data);
}

function writeCourses(courses) {
  fs.writeFileSync(dataFile, JSON.stringify(courses, null, 2));
}

app.get("/", (req, res) => {
  res.send("Welcome to CodeCraftHub API");
});

app.post("/api/courses", (req, res) => {
  const courses = readCourses();

  const newCourse = {
    id: courses.length + 1,
    name: req.body.name,
    description: req.body.description,
    target_date: req.body.target_date,
    status: req.body.status
  };

  courses.push(newCourse);
  writeCourses(courses);

  res.status(201).json(newCourse);
});

app.get("/api/courses", (req, res) => {
  const courses = readCourses();
  res.json(courses);
});

app.get("/api/courses/:id", (req, res) => {
  const courses = readCourses();
  const id = parseInt(req.params.id);

  const course = courses.find(c => c.id === id);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  res.json(course);
});

app.put("/api/courses/:id", (req, res) => {
  const courses = readCourses();
  const id = parseInt(req.params.id);

  const course = courses.find(c => c.id === id);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  if (req.body.name) course.name = req.body.name;
  if (req.body.description) course.description = req.body.description;
  if (req.body.target_date) course.target_date = req.body.target_date;
  if (req.body.status) course.status = req.body.status;

  writeCourses(courses);

  res.json(course);
});

app.delete("/api/courses/:id", (req, res) => {
  let courses = readCourses();
  const id = parseInt(req.params.id);

  const newCourses = courses.filter(c => c.id !== id);

  if (courses.length === newCourses.length) {
    return res.status(404).json({ message: "Course not found" });
  }

  writeCourses(newCourses);

  res.json({
    message: "Course deleted successfully"
  });
});

app.get("/api/courses/stats", (req, res) => {
  const courses = readCourses();

  const stats = {
    total: courses.length,
    notStarted: courses.filter(c => c.status === "Not Started").length,
    inProgress: courses.filter(c => c.status === "In Progress").length,
    completed: courses.filter(c => c.status === "Completed").length
  };

  res.json(stats);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});