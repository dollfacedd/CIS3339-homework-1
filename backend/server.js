
require('dotenv').config({
    path: require('path').join(__dirname, '.env')
});

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Student = require('./models/Student');

const app = express();

app.use(cors());
app.use(express.json());

// Search for a student
app.post('/find-student', async (req, res) => {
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
app.post('/add-student', async (req, res) => {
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
app.post('/delete-student', async (req, res) => {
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
app.get('/students', async (req, res) => {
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

// Connect to MongoDB and start Express
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('Connected to MongoDB');

        await Student.init();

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

