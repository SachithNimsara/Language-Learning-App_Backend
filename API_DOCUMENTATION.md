# Language Learning App - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require a JWT token. Include it in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get User Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

#### Update Language Preferences
```http
PUT /api/auth/language-preferences
Authorization: Bearer <token>
Content-Type: application/json

{
  "languagePreferences": [
    {
      "language": "language_id",
      "level": "beginner"
    }
  ]
}
```

---

### Languages

#### Get All Languages
```http
GET /api/languages
```

#### Get Language by ID
```http
GET /api/languages/:id
```

#### Create Language (Admin)
```http
POST /api/languages
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Spanish",
  "code": "ES",
  "description": "Learn Spanish",
  "flagUrl": "https://example.com/flag.png"
}
```

---

### Vocabulary

#### Get Vocabulary by Category
```http
GET /api/vocabulary/category/:category
```

#### Get Vocabulary by Language
```http
GET /api/vocabulary/language/:language
```

#### Get Categories by Language
```http
GET /api/vocabulary/language/:language/categories
```

#### Create Vocabulary (Admin)
```http
POST /api/vocabulary
Authorization: Bearer <token>
Content-Type: application/json

{
  "word": "Hola",
  "translation": "Hello",
  "pronunciation": {
    "text": "OH-lah",
    "audioUrl": "https://example.com/audio.mp3"
  },
  "example": "Hola, ¿cómo estás?",
  "exampleTranslation": "Hello, how are you?",
  "difficultyLevel": "easy",
  "language": "language_id",
  "category": "greetings",
  "partOfSpeech": "interjection"
}
```

---

### Lessons

#### Get Lessons by Language
```http
GET /api/lessons/language/:language
```

#### Get Lesson by ID
```http
GET /api/lessons/:id
```

#### Get Daily Lessons
```http
GET /api/lessons/daily
```

#### Create Lesson (Admin)
```http
POST /api/lessons
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Basic Greetings",
  "description": "Learn basic Spanish greetings",
  "language": "language_id",
  "type": "vocabulary",
  "level": "beginner",
  "content": {
    "sections": [
      {
        "title": "Introduction",
        "text": "Let's learn basic greetings...",
        "examples": ["Hola", "Buenos días"],
        "notes": "Practice daily"
      }
    ]
  }
}
```

---

### Quiz

#### Get Quizzes by Language
```http
GET /api/quiz/language/:language
```

#### Get Quiz by ID
```http
GET /api/quiz/:id
```

#### Submit Quiz
```http
POST /api/quiz/submit
Authorization: Bearer <token>
Content-Type: application/json

{
  "quizId": "quiz_id",
  "answers": [0, 2, 1, 3],
  "timeTaken": 120
}
```

#### Create Quiz (Admin)
```http
POST /api/quiz
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Spanish Basics Quiz",
  "language": "language_id",
  "level": "beginner",
  "questions": [
    {
      "question": "What is 'Hello' in Spanish?",
      "options": ["Hola", "Adiós", "Gracias", "Por favor"],
      "correctAnswer": 0,
      "explanation": "Hola means Hello",
      "points": 1
    }
  ]
}
```

---

### Progress

#### Get User Progress
```http
GET /api/user/progress?language=language_id
Authorization: Bearer <token>
```

#### Update Progress
```http
POST /api/user/progress/update
Authorization: Bearer <token>
Content-Type: application/json

{
  "language": "language_id",
  "statistics": {
    "studyTimeMinutes": 30
  }
}
```

#### Add Learned Word
```http
POST /api/user/progress/word/learned
Authorization: Bearer <token>
Content-Type: application/json

{
  "language": "language_id",
  "flashcardId": "flashcard_id"
}
```

#### Update Word Mastery
```http
POST /api/user/progress/word/mastery
Authorization: Bearer <token>
Content-Type: application/json

{
  "language": "language_id",
  "flashcardId": "flashcard_id",
  "masteryLevel": 3
}
```

#### Mark Lesson Complete
```http
POST /api/user/progress/lesson/complete
Authorization: Bearer <token>
Content-Type: application/json

{
  "language": "language_id",
  "lessonId": "lesson_id",
  "score": 85
}
```

#### Get Statistics
```http
GET /api/user/progress/statistics/:language
Authorization: Bearer <token>
```

---

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

---

## Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Validation error or bad request
- `401 Unauthorized` - Authentication required or token invalid
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error
