// Sample seed data script
// Run this to populate your database with initial data

require('dotenv').config();
const mongoose = require('mongoose');
const Language = require('./src/models/Language');
const Flashcard = require('./src/models/Flashcard');
const Lesson = require('./src/models/Lesson');
const Quiz = require('./src/models/Quiz');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await Language.deleteMany({});
    await Flashcard.deleteMany({});
    await Lesson.deleteMany({});
    await Quiz.deleteMany({});

    // Create Languages
    const spanish = await Language.create({
      name: 'Spanish',
      code: 'ES',
      description: 'Learn Spanish - One of the most spoken languages in the world',
      isActive: true
    });

    const french = await Language.create({
      name: 'French',
      code: 'FR',
      description: 'Learn French - The language of love',
      isActive: true
    });

    console.log('Languages created');

    // Create Flashcards for Spanish
    const flashcard1 = await Flashcard.create({
      word: 'Hola',
      translation: 'Hello',
      pronunciation: {
        text: 'OH-lah'
      },
      example: 'Hola, ¿cómo estás?',
      exampleTranslation: 'Hello, how are you?',
      difficultyLevel: 'easy',
      language: spanish._id,
      category: 'greetings',
      partOfSpeech: 'interjection'
    });

    const flashcard2 = await Flashcard.create({
      word: 'Gracias',
      translation: 'Thank you',
      pronunciation: {
        text: 'GRAH-see-ahs'
      },
      example: 'Muchas gracias',
      exampleTranslation: 'Thank you very much',
      difficultyLevel: 'easy',
      language: spanish._id,
      category: 'common phrases',
      partOfSpeech: 'interjection'
    });

    const flashcard3 = await Flashcard.create({
      word: 'Por favor',
      translation: 'Please',
      pronunciation: {
        text: 'por fah-VOR'
      },
      example: 'Un café, por favor',
      exampleTranslation: 'A coffee, please',
      difficultyLevel: 'easy',
      language: spanish._id,
      category: 'common phrases',
      partOfSpeech: 'interjection'
    });

    console.log('Flashcards created');

    // Create Lesson
    const lesson1 = await Lesson.create({
      title: 'Basic Spanish Greetings',
      description: 'Learn essential Spanish greetings and introductions',
      language: spanish._id,
      type: 'vocabulary',
      level: 'beginner',
      order: 1,
      content: {
        sections: [
          {
            title: 'Introduction',
            text: 'Greetings are essential in any language. Let\'s learn the most common Spanish greetings.',
            examples: ['Hola - Hello', 'Buenos días - Good morning', 'Buenas tardes - Good afternoon'],
            notes: 'Practice these daily for best results'
          },
          {
            title: 'Formal vs Informal',
            text: 'Spanish has formal (usted) and informal (tú) ways of addressing people.',
            examples: ['¿Cómo estás? (informal)', '¿Cómo está usted? (formal)'],
            notes: 'Use formal greetings with strangers and elders'
          }
        ]
      },
      vocabulary: [flashcard1._id],
      isDaily: true,
      duration: 15
    });

    console.log('Lessons created');

    // Create Quiz
    const quiz1 = await Quiz.create({
      title: 'Spanish Greetings Quiz',
      language: spanish._id,
      level: 'beginner',
      category: 'greetings',
      questions: [
        {
          question: 'What is "Hello" in Spanish?',
          options: ['Hola', 'Adiós', 'Gracias', 'Por favor'],
          correctAnswer: 0,
          explanation: 'Hola means Hello in Spanish',
          points: 1
        },
        {
          question: 'How do you say "Thank you" in Spanish?',
          options: ['De nada', 'Por favor', 'Gracias', 'Lo siento'],
          correctAnswer: 2,
          explanation: 'Gracias means Thank you',
          points: 1
        },
        {
          question: 'What does "Por favor" mean?',
          options: ['Hello', 'Goodbye', 'Please', 'Thank you'],
          correctAnswer: 2,
          explanation: 'Por favor means Please',
          points: 1
        },
        {
          question: 'Which is a formal greeting?',
          options: ['¿Qué tal?', '¿Cómo estás?', '¿Cómo está usted?', 'Hola'],
          correctAnswer: 2,
          explanation: '¿Cómo está usted? is the formal way to ask "How are you?"',
          points: 1
        }
      ],
      totalPoints: 4,
      timeLimit: 120
    });

    console.log('Quizzes created');

    // Update language counts
    await Language.findByIdAndUpdate(spanish._id, {
      totalLessons: 1,
      totalVocabulary: 3
    });

    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedData());
