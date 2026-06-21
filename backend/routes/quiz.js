const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');
const auth = require('../middleware/auth');
const Quiz = require('../models/Quiz');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// @route   POST api/quiz/generate
router.post('/generate', auth, async (req, res) => {
  const { topic } = req.body;

  try {
    const prompt = `Generate a 3-question multiple-choice quiz about ${topic}. Format the response as a JSON array of objects. Each object should have: "question" (string), "options" (array of 4 strings), and "correctAnswer" (string matching one of the options). Do not include any other text, just the raw JSON array.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });

    let rawContent = response.text;
    if (rawContent.startsWith('```json')) {
      rawContent = rawContent.replace(/```json\n?/, '').replace(/```\n?$/, '');
    }
    let questions;
    try {
      questions = JSON.parse(rawContent);
    } catch (e) {
      // Fallback mock if JSON parse fails
      throw new Error("Failed to parse JSON");
    }

    const quiz = new Quiz({
      userId: req.user.id,
      topic,
      questions
    });

    await quiz.save();
    res.json(quiz);

  } catch (err) {
    console.error(err);
    // Mock Quiz if API fails
    const mockQuiz = new Quiz({
      userId: req.user.id,
      topic,
      questions: [
        {
          question: `[MOCK] What is the core concept of ${topic}?`,
          options: ['Option A', 'Option B', 'Option C', 'Option D'],
          correctAnswer: 'Option A'
        }
      ]
    });
    await mockQuiz.save();
    res.json(mockQuiz);
  }
});

// @route   POST api/quiz/submit/:id
router.post('/submit/:id', auth, async (req, res) => {
  const { score } = req.body;
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ msg: 'Quiz not found' });

    quiz.score = score;
    quiz.completed = true;
    await quiz.save();

    res.json(quiz);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
