# FAQ CRUD API

A simple REST API for managing FAQs (Frequently Asked Questions) built with Node.js and Express.

## Features

- **Create** new FAQs
- **Read** all FAQs or specific FAQ by ID
- **Update** existing FAQs
- **Delete** FAQs
- Basic validation for request data
- JSON file-based data storage
- CORS enabled for cross-origin requests

## Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

## Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd CRUD
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000` by default.

## API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check endpoint |
| GET | `/api/faqs` | Get all FAQs |
| GET | `/api/faqs/:id` | Get FAQ by ID |
| POST | `/api/faqs` | Create new FAQ |
| PUT | `/api/faqs/:id` | Update FAQ by ID |
| DELETE | `/api/faqs/:id` | Delete FAQ by ID |

### Request/Response Examples

#### 1. Get All FAQs
```bash
GET /api/faqs
```

Response:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "question": "What is Node.js?",
      "answer": "Node.js is a JavaScript runtime...",
      "category": "General",
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z"
    }
  ],
  "count": 1
}
```

#### 2. Create New FAQ
```bash
POST /api/faqs
Content-Type: application/json

{
  "question": "What is Express.js?",
  "answer": "Express.js is a web framework for Node.js",
  "category": "Framework"
}
```

Response:
```json
{
  "success": true,
  "message": "FAQ created successfully",
  "data": {
    "id": 6,
    "question": "What is Express.js?",
    "answer": "Express.js is a web framework for Node.js",
    "category": "Framework",
    "createdAt": "2024-01-15T12:00:00Z",
    "updatedAt": "2024-01-15T12:00:00Z"
  }
}
```

#### 3. Update FAQ
```bash
PUT /api/faqs/1
Content-Type: application/json

{
  "question": "What is Node.js? (Updated)",
  "answer": "Updated answer here",
  "category": "JavaScript"
}
```

#### 4. Delete FAQ
```bash
DELETE /api/faqs/1
```

Response:
```json
{
  "success": true,
  "message": "FAQ deleted successfully",
  "data": {
    "id": 1,
    "question": "What is Node.js?",
    "answer": "Node.js is a JavaScript runtime...",
    "category": "General",
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  }
}
```

## Validation Rules

- **question**: Required, must be a non-empty string
- **answer**: Required, must be a non-empty string
- **category**: Optional, must be a string (defaults to "General")

## Error Responses

### 400 Bad Request (Validation Error)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Question is required and must be a non-empty string"
  ]
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "FAQ not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Error details here"
}
```

## Postman Collection

A Postman collection file (`FAQ_CRUD_API.postman_collection.json`) is included with this project. To use it:

1. Open Postman
2. Click "Import" button
3. Select the `FAQ_CRUD_API.postman_collection.json` file
4. Set the `base_url` variable to `http://localhost:3000`
5. Run the requests to test the API

The collection includes:
- Health check endpoint
- All CRUD operations
- Error scenarios (404, validation errors)
- Sample request bodies

## Data Storage

The API uses a JSON file (`faqs.json`) for data storage. The file is automatically created with sample data when you first run the server.

## Status Codes

- `200` - Success (GET, PUT, DELETE)
- `201` - Created (POST)
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## Testing the API

You can test the API using:

1. **Postman** (recommended) - Import the provided collection
2. **curl** commands:
   ```bash
   # Get all FAQs
   curl http://localhost:3000/api/faqs
   
   # Create new FAQ
   curl -X POST http://localhost:3000/api/faqs \
     -H "Content-Type: application/json" \
     -d '{"question":"Test question","answer":"Test answer"}'
   ```

3. **Browser** - Visit `http://localhost:3000/api/faqs` to see all FAQs

## Project Structure

```
CRUD/
├── package.json              # Project dependencies and scripts
├── server.js                 # Main Express server file
├── faqs.json                 # Data storage file
├── FAQ_CRUD_API.postman_collection.json  # Postman collection
└── README.md                 # This file
```
