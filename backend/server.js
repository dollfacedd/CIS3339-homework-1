
require('dotenv').config({
    path: require('path').join(__dirname, '.env')
});

const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

const app = express();

app.use(cors());
app.use(express.json());

// Search for a student
app.post('/api/find-student', async (req, res) => {
    try {
        const { name } = req.body;

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                error: 'Student name is required'
            });
        }

        const student = await Student.findOne({
            name: name.trim()
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        res.json(student);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

// Add a student
app.post('/api/add-student', async (req, res) => {
    try {
        const { name, id, phone, zip } = req.body;

        const student = await Student.create({
            name,
            id,
            phone,
            zip
        });

        res.status(201).json({
            message: 'Student added successfully',
            student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                error: 'Student ID already exists'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                error: 'All student fields are required and must be valid'
            });
        }

        console.error(error);

        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

// Delete a student by unique ID
app.post('/api/delete-student', async (req, res) => {
    try {
        const { id } = req.body;

        if (typeof id !== 'string' || !id.trim()) {
            return res.status(400).json({
                error: 'Student ID is required'
            });
        }

        const student = await Student.findOneAndDelete({
            id: id.trim()
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        await Enrollment.deleteMany({
            student: student._id
        });

        res.json({
            message: 'Student deleted successfully',
            student
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

// List all students
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find();

        res.json(students);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Unable to retrieve students'
        });
    }
});


// List all courses
app.get('/api/courses', async (req, res) => {
    try {
        const courses = await Course.find().sort({ id: 1 });

        res.json(courses);

    } catch (error) {
        res.status(500).json({
            error: 'Unable to retrieve courses'
        });
    }
});

// Add a course
app.post('/api/add-course', async (req, res) => {
    try {
        const { id, name } = req.body;

        const course = await Course.create({
            id,
            name
        });

        res.status(201).json({
            message: 'Course added successfully',
            course
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                error: 'Course ID already exists'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                error: 'Course ID and name are required'
            });
        }

        res.status(500).json({
            error: 'Unable to add course'
        });
    }
});

// Delete a course
app.post('/api/delete-course', async (req, res) => {
    try {
        const { id } = req.body;

        if (typeof id !== 'string' || !id.trim()) {
            return res.status(400).json({
                error: 'Course ID is required'
            });
        }

        const course = await Course.findOneAndDelete({
            id: id.trim()
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        await Enrollment.deleteMany({
            course: course._id
        });

        res.json({
            message: 'Course deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            error: 'Unable to delete course'
        });
    }
});


// Enroll a student in a course
app.post('/api/add-enrollment', async (req, res) => {
    try {
        const { studentId, courseId } = req.body;

        if (
            typeof studentId !== 'string' ||
            typeof courseId !== 'string' ||
            !studentId.trim() ||
            !courseId.trim()
        ) {
            return res.status(400).json({
                error: 'Student and course are required'
            });
        }

        const student = await Student.findOne({
            id: studentId.trim()
        });

        const course = await Course.findOne({
            id: courseId.trim()
        });

        if (!student || !course) {
            return res.status(404).json({
                error: 'Student or course does not exist'
            });
        }

        const enrollment = await Enrollment.create({
            student: student._id,
            course: course._id
        });

        res.status(201).json({
            message: 'Enrollment created successfully',
            enrollment
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                error: 'Student is already enrolled in this course'
            });
        }

        console.error(error);

        res.status(500).json({
            error: 'Unable to create enrollment'
        });
    }
});

// Retrieve students enrolled in a course
app.get('/api/enrollments/:courseId', async (req, res) => {
    try {
        const course = await Course.findOne({
            id: req.params.courseId
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        const enrollments = await Enrollment.find({
            course: course._id
        }).populate('student');

        const students = enrollments
            .map(enrollment => enrollment.student)
            .filter(Boolean);

        res.json(students);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Unable to retrieve enrollments'
        });
    }
});

// Return JSON for unknown API endpoints
app.use('/api', (req, res) => {
    res.status(404).json({
        error: 'API endpoint not found'
    });
});

// Serve the Vue production build
const frontendPath = path.join(
    __dirname,
    '../frontend/dist'
);

app.use(express.static(frontendPath));

// Support Vue Router when refreshing pages
app.use((req, res, next) => {
    if (req.method === 'GET' && req.accepts('html')) {
        return res.sendFile(
            path.join(frontendPath, 'index.html')
        );
    }

    next();
});

// Connect to MongoDB and start Express
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('Connected to MongoDB');

        await Student.init();
        await Course.init();
        await Enrollment.init();

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(
                `Server is running on http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error('Startup failed:', error.message);
        process.exit(1);
    }
}

startServer();

