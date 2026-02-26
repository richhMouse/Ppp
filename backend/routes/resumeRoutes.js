const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ATSEngine = require('../services/atsEngine');

const ALLOWED_ROLES = [
  'Product Manager',
  'Project Manager',
  'Business Analyst',
  'Operations Manager',
  'HR Manager',
  'Software Engineer',
  'Full Stack Developer',
  'Data Scientist',
  'Data Analyst',
  'DevOps Engineer',
  'Cloud Engineer',
];

const uploadDir = '/tmp/resume-uploads/';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/png',
      'text/plain',
      'text/markdown',
    ];
    const allowedExts = ['.pdf', '.docx', '.jpg', '.jpeg', '.png', '.txt', '.md'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedMimes.includes(file.mimetype) || allowedExts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file type. Allowed: PDF, DOCX, JPEG, PNG, TXT, MD'));
    }
  },
});

async function extractTextFromFile(file) {
  const ext = path.extname(file.originalname).toLowerCase();
  const filePath = file.path;

  try {
    if (ext === '.txt' || ext === '.md') {
      return fs.readFileSync(filePath, 'utf-8');
    }

    if (ext === '.pdf') {
      const { PDFParse } = require('pdf-parse');
      const dataBuffer = fs.readFileSync(filePath);
      const parser = new PDFParse({ data: dataBuffer });
      const result = await parser.getText();
      return result.text;
    }

    if (ext === '.docx') {
      const mammoth = require('mammoth');
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value;
    }

    if (ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
      const Tesseract = require('tesseract.js');
      const { data: { text } } = await Tesseract.recognize(filePath, 'eng');
      return text;
    }

    throw new Error('Unsupported file type');
  } finally {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}

// @route   POST /api/resume/analyze
router.post('/analyze', (req, res, next) => {
  upload.single('resume_file')(req, res, (err) => {
    if (err) {
      console.error('Multer error:', err);
      return res.status(400).json({ message: err.message || 'File upload failed.' });
    }
    next();
  });
}, async (req, res) => {
  try {
    let resumeText = req.body.resume_text || '';
    const targetRole = req.body.target_role;

    if (req.file) {
      try {
        resumeText = await extractTextFromFile(req.file);
      } catch (parseErr) {
        console.error('File parsing error:', parseErr);
        return res.status(400).json({ message: 'Failed to extract text from file. Please try a different format or paste text directly.' });
      }
    }

    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({ message: 'resume_text is required and cannot be empty.' });
    }

    if (!targetRole || !ALLOWED_ROLES.includes(targetRole)) {
      return res.status(400).json({
        message: `Invalid target_role. Must be one of: ${ALLOWED_ROLES.join(', ')}`,
      });
    }

    const engine = new ATSEngine();
    const result = engine.evaluate(resumeText, targetRole);

    res.json(result);
  } catch (error) {
    console.error('Resume analysis error:', error);
    res.status(500).json({ message: 'An error occurred during resume analysis.' });
  }
});

module.exports = router;
