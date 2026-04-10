const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const coursesFilePath = path.join(__dirname, '../courses.json');

// Helper function to read courses from JSON file
const readCourses = () => {
    const data = fs.readFileSync(coursesFilePath);
    return JSON.parse(data);
};

// Helper function to write courses to JSON file
const writeCourses = (courses) => {
    fs.writeFileSync(coursesFilePath, JSON.stringify(courses, null, 2));
};

// GET /courses
router.get('/', (req, res) => {
    const courses = readCourses();
    res.json(courses);
});

// GET /courses/:id
router.get('/:id', (req, res) => {
    const courses = readCourses();
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if (!course) return res.status(404).send('Course not found');
    res.json(course);
});

// POST /courses
router.post('/', (req, res) => {
    const courses = readCourses();
    const newCourse = {
        id: courses.length + 1,
        name: req.body.name,
        description: req.body.description,
        targetCompletionDate: req.body.targetCompletionDate,
        status: req.body.status,
    };
    courses.push(newCourse);
    writeCourses(courses);
    res.status(201).json(newCourse);
});

// PUT /courses/:id
router.put('/:id', (req, res) => {
    const courses = readCourses();
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if (!course) return res.status(404).send('Course not found');

    course.name = req.body.name;
    course.description = req.body.description;
    course.targetCompletionDate = req.body.targetCompletionDate;
    course.status = req.body.status;

    writeCourses(courses);
    res.json(course);
});

// DELETE /courses/:id
router.delete('/:id', (req, res) => {
    let courses = readCourses();
    const courseIndex = courses.findIndex(c => c.id === parseInt(req.params.id));
    if (courseIndex === -1) return res.status(404).send('Course not found');

    const deletedCourse = courses.splice(courseIndex, 1);
    writeCourses(courses);
    res.json(deletedCourse);
});

module.exports = router;