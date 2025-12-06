const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();

// Ensure uploads folder exists
const UPLOADS_FOLDER = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_FOLDER)) {
    fs.mkdirSync(UPLOADS_FOLDER);
}

// Multer storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOADS_FOLDER);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, unique + ext);
    }
});
const upload = multer({ storage });

// Middleware
app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:5000', 'http://127.0.0.1:5501'] // adjust to your frontend origin
}));
app.use(express.json()); // parse JSON
app.use('/uploads', express.static(UPLOADS_FOLDER)); // serve uploaded files

// Routes
app.get('/', (req, res) => {
    res.send('Backend is working!');
});

app.get('/message', (req, res) => {
    res.json({ message: 'Hello from server!' });
});

// JSON POST
app.post('/message', (req, res) => {
    const { name, message } = req.body;
    console.log('Received:', name, message);
    res.json({ message: 'Thank you for your data!' });
});

// File upload
app.post('/uploads', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }
    console.log('Uploaded File:', req.file);
    res.json({
        message: 'File uploaded successfully',
        file: req.file,
        fileUrl: `http://localhost:3000/uploads/${req.file.filename}`
    });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
