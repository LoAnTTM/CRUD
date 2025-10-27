const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'faqs.json');

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to read FAQs from file
async function readFAQs() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading FAQs:', error);
    return [];
  }
}

// Helper function to write FAQs to file
async function writeFAQs(faqs) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(faqs, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing FAQs:', error);
    return false;
  }
}

// Helper function to validate FAQ data
function validateFAQ(faq) {
  const errors = [];
  
  if (!faq.question || typeof faq.question !== 'string' || faq.question.trim().length === 0) {
    errors.push('Question is required and must be a non-empty string');
  }
  
  if (!faq.answer || typeof faq.answer !== 'string' || faq.answer.trim().length === 0) {
    errors.push('Answer is required and must be a non-empty string');
  }
  
  if (faq.category && typeof faq.category !== 'string') {
    errors.push('Category must be a string');
  }
  
  return errors;
}

// Routes

// GET /api/faqs - Get all FAQs
app.get('/api/faqs', async (req, res) => {
  try {
    const faqs = await readFAQs();
    res.status(200).json({
      success: true,
      data: faqs,
      count: faqs.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// GET /api/faqs/:id - Get a specific FAQ by ID
app.get('/api/faqs/:id', async (req, res) => {
  try {
    const faqs = await readFAQs();
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid ID format. ID must be a number.'
      });
    }
    
    const faq = faqs.find(f => f.id === id);
    
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: 'FAQ not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: faq
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// POST /api/faqs - Create a new FAQ
app.post('/api/faqs', async (req, res) => {
  try {
    const faqs = await readFAQs();
    const validationErrors = validateFAQ(req.body);
    
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    // Generate new ID
    const newId = faqs.length > 0 ? Math.max(...faqs.map(f => f.id)) + 1 : 1;
    
    const newFAQ = {
      id: newId,
      question: req.body.question.trim(),
      answer: req.body.answer.trim(),
      category: req.body.category ? req.body.category.trim() : 'General',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    faqs.push(newFAQ);
    const writeSuccess = await writeFAQs(faqs);
    
    if (!writeSuccess) {
      return res.status(500).json({
        success: false,
        message: 'Failed to save FAQ'
      });
    }
    
    res.status(201).json({
      success: true,
      message: 'FAQ created successfully',
      data: newFAQ
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// PUT /api/faqs/:id - Update an existing FAQ
app.put('/api/faqs/:id', async (req, res) => {
  try {
    const faqs = await readFAQs();
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid ID format. ID must be a number.'
      });
    }
    
    const faqIndex = faqs.findIndex(f => f.id === id);
    
    if (faqIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'FAQ not found'
      });
    }
    
    const validationErrors = validateFAQ(req.body);
    
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    // Update FAQ
    faqs[faqIndex] = {
      ...faqs[faqIndex],
      question: req.body.question.trim(),
      answer: req.body.answer.trim(),
      category: req.body.category ? req.body.category.trim() : faqs[faqIndex].category,
      updatedAt: new Date().toISOString()
    };
    
    const writeSuccess = await writeFAQs(faqs);
    
    if (!writeSuccess) {
      return res.status(500).json({
        success: false,
        message: 'Failed to update FAQ'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'FAQ updated successfully',
      data: faqs[faqIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// DELETE /api/faqs/:id - Delete an FAQ
app.delete('/api/faqs/:id', async (req, res) => {
  try {
    const faqs = await readFAQs();
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid ID format. ID must be a number.'
      });
    }
    
    const faqIndex = faqs.findIndex(f => f.id === id);
    
    if (faqIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'FAQ not found'
      });
    }
    
    const deletedFAQ = faqs.splice(faqIndex, 1)[0];
    const writeSuccess = await writeFAQs(faqs);
    
    if (!writeSuccess) {
      return res.status(500).json({
        success: false,
        message: 'Failed to delete FAQ'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'FAQ deleted successfully',
      data: deletedFAQ
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: error.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api/`);
  console.log('Available endpoints:');
  console.log('  GET    /api/faqs        - Get all FAQs');
  console.log('  GET    /api/faqs/:id    - Get FAQ by ID');
  console.log('  POST   /api/faqs        - Create new FAQ');
  console.log('  PUT    /api/faqs/:id    - Update FAQ');
  console.log('  DELETE /api/faqs/:id    - Delete FAQ');
  console.log('  GET    /api/health      - Health check');
});

module.exports = app;
