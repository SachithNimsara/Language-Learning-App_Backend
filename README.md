# Language Learning App - Backend

A scalable backend API for a language learning application built with Node.js, Express, MongoDB, and JWT authentication.

## Features

- User authentication (Register/Login)
- Language content management
- Vocabulary by category
- Grammar lessons
- Daily lessons
- Quiz system with scoring
- Progress tracking (learned words, quiz scores, daily streak)
- Flashcard system
- RESTful API design
- Clean architecture (Controller → Service → Repository)

## Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **node-cache** - In-memory caching

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your configuration

5. Start MongoDB server

6. Run the application:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Languages
- `GET /api/languages` - Get all available languages

### Lessons
- `GET /api/lessons/:language` - Get lessons by language
- `GET /api/lessons/:id` - Get lesson by ID

### Vocabulary
- `GET /api/vocabulary/:category` - Get vocabulary by category
- `GET /api/vocabulary/language/:language` - Get vocabulary by language

### Quiz
- `GET /api/quiz/:language` - Get quiz questions
- `POST /api/quiz/submit` - Submit quiz answers

### User Progress
- `GET /api/user/progress` - Get user progress
- `POST /api/user/progress/update` - Update user progress

## Architecture

```
src/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── services/        # Business logic
├── repositories/    # Data access layer
├── models/          # Database models
├── middleware/      # Custom middleware
├── routes/          # API routes
├── utils/           # Utility functions
├── validators/      # Input validation
└── index.js         # Entry point
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT
- `JWT_EXPIRE` - JWT expiration time
- `NODE_ENV` - Environment (development/production)
- `CACHE_TTL` - Cache time-to-live in seconds

## License

ISC
