const express = require('express');
const bodyParser = require('body-parser');
const coursesRouter = require('./routes/courses');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('/courses', coursesRouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});