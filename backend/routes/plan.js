const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');
const auth = require('../middleware/auth');
const StudyPlan = require('../models/StudyPlan');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// @route   POST api/plan/generate
router.post('/generate', auth, async (req, res) => {
  const { examDate, subjects } = req.body;

  try {
    const prompt = `Create a personalized study plan for an exam on ${examDate} covering the following subjects: ${subjects.join(', ')}. Break it down week by week. Provide the result as plain text formatting.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });

    const planText = response.text;

    const studyPlan = new StudyPlan({
      userId: req.user.id,
      examDate,
      subjects,
      plan: planText
    });

    await studyPlan.save();
    res.json(studyPlan);

  } catch (err) {
    console.error(err);
    const mockPlan = new StudyPlan({
      userId: req.user.id,
      examDate,
      subjects,
      plan: `[MOCK PLAN] \nWeek 1: Focus on ${subjects[0] || 'basics'}.\nWeek 2: Practice and review.`
    });
    await mockPlan.save();
    res.json(mockPlan);
  }
});

// @route   GET api/plan
router.get('/', auth, async (req, res) => {
  try {
    const plans = await StudyPlan.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(plans);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
